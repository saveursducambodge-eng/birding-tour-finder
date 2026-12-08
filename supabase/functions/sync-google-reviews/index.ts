import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors'
import { createClient } from 'npm:@supabase/supabase-js@2'
import { authenticateCronRequest } from '../_shared/cron-auth.ts'

const GATEWAY_URL = 'https://connector-gateway.lovable.dev/google_maps'
const PLACE_ID = 'ChIJ903dgiofEDEREUPCW-iZF4w'
const BUSINESS_NAME = 'Pearaing Biodiversity Conservation Center'
const REVIEWS_URL = 'https://maps.google.com/?cid=10094706313025176337'
const WRITE_REVIEW_URL = `https://search.google.com/local/writereview?placeid=${PLACE_ID}`

interface GooglePlaceReview {
  name?: string
  rating?: number
  publishTime?: string
  originalText?: { text?: string }
  text?: { text?: string }
  authorAttribution?: {
    displayName?: string
    uri?: string
    photoUri?: string
  }
}

interface GooglePlaceDetails {
  displayName?: { text?: string }
  rating?: number
  userRatingCount?: number
  reviews?: GooglePlaceReview[]
}

const jsonResponse = (body: unknown, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: { ...corsHeaders, 'Content-Type': 'application/json' },
})

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  const authFailure = authenticateCronRequest(req)
  if (authFailure) {
    return new Response(await authFailure.text(), {
      status: authFailure.status,
      headers: corsHeaders,
    })
  }

  if (req.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed' }, 405)
  }

  const lovableApiKey = Deno.env.get('LOVABLE_API_KEY')
  const googleMapsApiKey = Deno.env.get('GOOGLE_MAPS_API_KEY')
  const supabaseUrl = Deno.env.get('SUPABASE_URL')
  const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')

  if (!lovableApiKey || !googleMapsApiKey || !supabaseUrl || !supabaseServiceKey) {
    console.error('Missing required environment variables for Google review sync')
    return jsonResponse({ error: 'Server configuration error' }, 500)
  }

  const googleResponse = await fetch(`${GATEWAY_URL}/places/v1/places/${PLACE_ID}`, {
    headers: {
      Authorization: `Bearer ${lovableApiKey}`,
      'X-Connection-Api-Key': googleMapsApiKey,
      'X-Goog-FieldMask': 'displayName,rating,userRatingCount,reviews.name,reviews.originalText,reviews.text,reviews.rating,reviews.publishTime,reviews.authorAttribution',
    },
  })

  const responseBody = await googleResponse.text()
  if (!googleResponse.ok) {
    console.error(`Google Places request failed [${googleResponse.status}]: ${responseBody}`)

    if (googleResponse.status === 403) {
      let reason: string | undefined
      try {
        const errorPayload = JSON.parse(responseBody)
        reason = errorPayload?.error?.details?.find((detail: { reason?: string }) => detail.reason)?.reason
      } catch {
        // The original provider body below retains the failure details.
      }

      const keyGuidance = reason === 'API_KEY_HTTP_REFERRER_BLOCKED'
        ? 'The Google Maps server key must allow server-side requests without HTTP referrer restrictions.'
        : reason === 'API_KEY_SERVICE_BLOCKED'
          ? 'The Google Maps server key must allow Places API (New).'
          : 'Check the Google Maps connection and server-key restrictions.'

      return jsonResponse({
        error: 'Google Places request was denied',
        status: 403,
        details: responseBody,
        guidance: keyGuidance,
      }, 403)
    }

    return jsonResponse({
      error: 'Google Places request failed',
      status: googleResponse.status,
      details: responseBody,
    }, googleResponse.status)
  }

  let place: GooglePlaceDetails
  try {
    place = JSON.parse(responseBody) as GooglePlaceDetails
  } catch {
    return jsonResponse({ error: 'Google returned an unreadable response' }, 502)
  }

  if (place.displayName?.text !== BUSINESS_NAME) {
    console.error('Google Place identity mismatch; review snapshot was not changed')
    return jsonResponse({ error: 'The returned Google Business Profile does not match the confirmed Pearaing listing' }, 422)
  }

  if (
    typeof place.rating !== 'number'
    || !Number.isFinite(place.rating)
    || place.rating < 0
    || place.rating > 5
    || typeof place.userRatingCount !== 'number'
    || !Number.isInteger(place.userRatingCount)
    || place.userRatingCount < 0
  ) {
    return jsonResponse({ error: 'Google returned invalid rating data; the previous snapshot was kept' }, 502)
  }

  const reviews = (place.reviews ?? []).flatMap((review) => {
    const text = review.originalText?.text ?? review.text?.text
    const authorName = review.authorAttribution?.displayName
    const publishTime = review.publishTime

    if (
      !review.name
      || !authorName
      || !text
      || !publishTime
      || !Number.isFinite(Date.parse(publishTime))
      || typeof review.rating !== 'number'
      || !Number.isInteger(review.rating)
      || review.rating < 1
      || review.rating > 5
    ) {
      return []
    }

    return [{
      id: review.name,
      authorName,
      authorUrl: review.authorAttribution?.uri || undefined,
      profilePhotoUrl: review.authorAttribution?.photoUri || undefined,
      rating: review.rating,
      publishTime,
      text,
    }]
  })

  if (reviews.length === 0) {
    return jsonResponse({ error: 'Google returned no written reviews; the previous snapshot was kept' }, 502)
  }

  const syncedAt = new Date().toISOString()
  const supabase = createClient(supabaseUrl, supabaseServiceKey)
  const { error } = await supabase
    .from('google_business_review_snapshots')
    .upsert({
      place_id: PLACE_ID,
      business_name: BUSINESS_NAME,
      rating: place.rating,
      review_count: place.userRatingCount,
      reviews,
      reviews_url: REVIEWS_URL,
      write_review_url: WRITE_REVIEW_URL,
      synced_at: syncedAt,
    }, { onConflict: 'place_id' })

  if (error) {
    console.error('Failed to store Google review snapshot', error)
    return jsonResponse({ error: 'Could not store the Google review snapshot', details: error.message }, 500)
  }

  return jsonResponse({
    ok: true,
    syncedAt,
    rating: place.rating,
    reviewCount: place.userRatingCount,
    writtenReviewsStored: reviews.length,
  })
})
