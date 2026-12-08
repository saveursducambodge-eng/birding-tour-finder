CREATE TABLE public.google_business_review_snapshots (
  place_id TEXT PRIMARY KEY,
  business_name TEXT NOT NULL,
  rating NUMERIC(2,1) NOT NULL CHECK (rating >= 0 AND rating <= 5),
  review_count INTEGER NOT NULL CHECK (review_count >= 0),
  reviews JSONB NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(reviews) = 'array'),
  reviews_url TEXT NOT NULL,
  write_review_url TEXT NOT NULL,
  synced_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT SELECT ON public.google_business_review_snapshots TO anon, authenticated;
GRANT ALL ON public.google_business_review_snapshots TO service_role;

ALTER TABLE public.google_business_review_snapshots ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read Google review snapshots"
ON public.google_business_review_snapshots
FOR SELECT
TO anon, authenticated
USING (true);