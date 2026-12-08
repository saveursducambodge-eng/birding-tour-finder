import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { googleBusiness, googleReviews, type GoogleReview } from "@/data/googleReviews";
import { supabase } from "@/integrations/supabase/client";

const GoogleLogo = ({ className = "h-7 w-7" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} role="img" aria-label="Google">
    <path fill="hsl(var(--google-blue))" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
    <path fill="hsl(var(--google-green))" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
    <path fill="hsl(var(--google-yellow))" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.46 8.25 0 10.17 0 12s.46 3.75 1.29 5.38l3.98-3.09z" />
    <path fill="hsl(var(--google-red))" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
  </svg>
);

const StarRating = ({ rating, label }: { rating: number; label: string }) => (
  <div className="flex items-center gap-0.5" role="img" aria-label={label}>
    {Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        aria-hidden="true"
        className={`h-4 w-4 fill-current ${index < Math.round(rating) ? "text-nature-gold" : "text-sage-light"}`}
      />
    ))}
  </div>
);

const reviewDate = (publishTime: string) => new Intl.DateTimeFormat("en", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
}).format(new Date(publishTime));

const isGoogleReview = (value: unknown): value is GoogleReview => {
  if (!value || typeof value !== "object") return false;
  const review = value as Record<string, unknown>;

  return typeof review.id === "string"
    && typeof review.authorName === "string"
    && typeof review.text === "string"
    && typeof review.publishTime === "string"
    && Number.isFinite(Date.parse(review.publishTime))
    && typeof review.rating === "number"
    && review.rating >= 1
    && review.rating <= 5
    && (review.authorUrl === undefined || typeof review.authorUrl === "string")
    && (review.profilePhotoUrl === undefined || typeof review.profilePhotoUrl === "string");
};

const ReviewerAvatar = ({ review }: { review: GoogleReview }) => {
  const [photoFailed, setPhotoFailed] = useState(false);
  const initial = review.authorName.trim().charAt(0).toUpperCase() || "G";

  return (
    <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border border-sage-light bg-nature-sage-pale">
      {review.profilePhotoUrl && !photoFailed ? (
        <img
          src={review.profilePhotoUrl}
          alt=""
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setPhotoFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <span aria-hidden="true" className="flex h-full w-full items-center justify-center text-lg font-semibold text-primary">
          {initial}
        </span>
      )}
    </div>
  );
};

const ReviewCard = ({ review }: { review: GoogleReview }) => {
  const [expanded, setExpanded] = useState(false);
  const isLongReview = review.text.length > 180 || review.text.split("\n").length > 3;

  return (
    <Card className="h-full rounded-xl border-border bg-surface shadow-card transition-shadow duration-300 hover:shadow-float">
      <CardContent className="flex h-full flex-col p-5">
        <div className="mb-4 flex items-center gap-3">
          <ReviewerAvatar review={review} />
          <div className="min-w-0">
            {review.authorUrl ? (
              <a
                href={review.authorUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block truncate font-semibold text-primary hover:underline"
              >
                {review.authorName}
              </a>
            ) : (
              <p className="truncate font-semibold text-primary">{review.authorName}</p>
            )}
            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
              <StarRating rating={review.rating} label={`${review.rating} out of 5 stars`} />
              <time dateTime={review.publishTime} className="text-sm text-muted-foreground">
                {reviewDate(review.publishTime)}
              </time>
            </div>
          </div>
        </div>

        <div className="flex flex-1 flex-col items-start">
          <p className={`whitespace-pre-line text-base font-normal leading-relaxed text-foreground ${expanded ? "" : "line-clamp-4"}`}>
            {review.text}
          </p>
          {isLongReview && (
            <Button
              type="button"
              variant="link"
              aria-expanded={expanded}
              onClick={() => setExpanded((current) => !current)}
              className="mt-2 h-auto min-h-11 px-0 text-primary hover:text-nature-forest-light"
            >
              {expanded ? "Read Less" : "Read More"}
            </Button>
          )}
        </div>

        <a
          href={googleBusiness.reviewsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 self-start text-sm font-medium text-primary hover:underline"
          aria-label={`Read ${review.authorName}'s review on Google`}
        >
          <GoogleLogo className="h-4 w-4" />
          Google review
          <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
        </a>
      </CardContent>
    </Card>
  );
};

const GoogleReviews = () => {
  const [business, setBusiness] = useState(googleBusiness);
  const [reviews, setReviews] = useState<GoogleReview[]>(googleReviews);
  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoForward, setCanGoForward] = useState(googleReviews.length > 1);
  const carouselRef = useRef<HTMLDivElement>(null);

  const sortedReviews = useMemo(
    () => [...reviews].sort((a, b) => Date.parse(b.publishTime) - Date.parse(a.publishTime)),
    [reviews],
  );

  useEffect(() => {
    let active = true;

    const loadLatestSnapshot = async () => {
      const { data, error } = await supabase
        .from("google_business_review_snapshots")
        .select("place_id, business_name, rating, review_count, reviews, reviews_url, write_review_url, synced_at")
        .eq("place_id", googleBusiness.placeId)
        .maybeSingle();

      if (!active) return;
      if (error) {
        console.warn("Using the last verified Google review snapshot", error.message);
        return;
      }
      if (!data) return;

      const rawReviews: unknown[] = Array.isArray(data.reviews) ? data.reviews : [];
      const snapshotReviews = rawReviews.filter(isGoogleReview);
      if (snapshotReviews.length > 0) setReviews(snapshotReviews);

      const rating = Number(data.rating);
      if (
        Number.isFinite(rating)
        && rating >= 0
        && rating <= 5
        && Number.isInteger(data.review_count)
        && data.review_count >= 0
      ) {
        setBusiness({
          name: data.business_name,
          placeId: data.place_id,
          rating,
          reviewCount: data.review_count,
          verifiedAt: data.synced_at,
          reviewsUrl: data.reviews_url,
          readAllReviewsUrl: googleBusiness.readAllReviewsUrl,
          writeReviewUrl: data.write_review_url,
        });
      }
    };

    void loadLatestSnapshot();
    return () => { active = false; };
  }, []);

  const updateNavigation = useCallback(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    const maxScroll = Math.max(0, carousel.scrollWidth - carousel.clientWidth);
    setCanGoBack(carousel.scrollLeft > 4);
    setCanGoForward(carousel.scrollLeft < maxScroll - 4);
  }, []);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    carousel.scrollTo({ left: 0 });
    const frame = window.requestAnimationFrame(updateNavigation);
    window.addEventListener("resize", updateNavigation);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", updateNavigation);
    };
  }, [sortedReviews, updateNavigation]);

  const browseReviews = (direction: -1 | 1) => {
    const carousel = carouselRef.current;
    const firstCard = carousel?.querySelector<HTMLElement>("[data-review-card]");
    if (!carousel || !firstCard) return;
    const gap = Number.parseFloat(window.getComputedStyle(carousel).columnGap) || 0;
    carousel.scrollBy({
      left: direction * (firstCard.getBoundingClientRect().width + gap),
      behavior: "smooth",
    });
  };

  if (sortedReviews.length === 0) return null;

  return (
    <section aria-labelledby="google-reviews-heading" className="bg-surface px-4 py-12 lg:py-16">
      <div className="container mx-auto">
        <div className="mx-auto mb-6 max-w-3xl text-center">
          <div className="mb-3 flex items-center justify-center gap-2 text-primary">
            <GoogleLogo />
            <span className="font-medium">Google Reviews</span>
          </div>
          <h2 id="google-reviews-heading" className="mb-3 font-serif font-semibold text-primary">
            What Our Guests Say
          </h2>
          <p className="text-muted-foreground">Read what our guests have to say about their birding experiences with us.</p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <span className="text-xl font-semibold text-primary">{business.rating.toFixed(1)}</span>
            <StarRating rating={business.rating} label={`Google rating: ${business.rating} out of 5`} />
            <a
              href={business.reviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary hover:underline"
            >
              {business.reviewCount} Google reviews
            </a>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            Google rating checked {reviewDate(business.verifiedAt)}
          </p>
        </div>

        <div className="mb-4 flex justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Previous reviews"
            aria-controls="google-reviews-carousel"
            disabled={!canGoBack}
            onClick={() => browseReviews(-1)}
            className="h-10 w-10 rounded-full border-primary text-primary hover:bg-nature-sage-pale hover:text-primary disabled:opacity-40"
          >
            <ChevronLeft aria-hidden="true" />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Next reviews"
            aria-controls="google-reviews-carousel"
            disabled={!canGoForward}
            onClick={() => browseReviews(1)}
            className="h-10 w-10 rounded-full border-primary text-primary hover:bg-nature-sage-pale hover:text-primary disabled:opacity-40"
          >
            <ChevronRight aria-hidden="true" />
          </Button>
        </div>

        <div
          id="google-reviews-carousel"
          ref={carouselRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="Google guest reviews"
          onScroll={updateNavigation}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {sortedReviews.map((review, index) => (
            <div
              key={review.id}
              data-review-card
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${sortedReviews.length}`}
              className="min-w-0 flex-[0_0_100%] snap-start md:flex-[0_0_calc(50%_-_0.625rem)] lg:flex-[0_0_calc(33.333333%_-_0.833333rem)]"
            >
              <ReviewCard review={review} />
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild variant="nature" size="lg" className="rounded-md">
            <a href={googleBusiness.readAllReviewsUrl} target="_blank" rel="noopener noreferrer">
              Read All Reviews <ExternalLink aria-hidden="true" />
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className="rounded-md border-primary text-primary hover:bg-nature-sage-pale hover:text-primary">
            <a href={business.writeReviewUrl} target="_blank" rel="noopener noreferrer">
              Write a Review <ExternalLink aria-hidden="true" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default GoogleReviews;
