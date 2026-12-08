import { useState } from "react";
import { ExternalLink, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { googleBusiness, googleReviews, type GoogleReview } from "@/data/googleReviews";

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
      <CardContent className="flex h-full flex-col p-6">
        <div className="mb-5 flex items-center gap-3">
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
          className="mt-5 inline-flex items-center gap-2 self-start text-sm font-medium text-primary hover:underline"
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
  if (googleReviews.length === 0) return null;

  return (
    <section aria-labelledby="google-reviews-heading" className="bg-surface px-4 py-16 lg:py-20">
      <div className="container mx-auto">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <div className="mb-4 flex items-center justify-center gap-2 text-primary">
            <GoogleLogo />
            <span className="font-medium">Google Reviews</span>
          </div>
          <h2 id="google-reviews-heading" className="mb-3 font-serif font-semibold text-primary">
            What Our Guests Say
          </h2>
          <p className="text-muted-foreground">Real experiences from visitors to Pearaing.</p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <span className="text-xl font-semibold text-primary">{googleBusiness.rating.toFixed(1)}</span>
            <StarRating rating={googleBusiness.rating} label={`Google rating: ${googleBusiness.rating} out of 5`} />
            <a
              href={googleBusiness.reviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary hover:underline"
            >
              {googleBusiness.reviewCount} Google reviews
            </a>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            Google rating checked {reviewDate(googleBusiness.verifiedAt)}
          </p>
        </div>

        <div className="grid auto-rows-fr grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[...googleReviews]
            .sort((a, b) => Date.parse(b.publishTime) - Date.parse(a.publishTime))
            .slice(0, 3)
            .map((review) => <ReviewCard key={review.id} review={review} />)}
        </div>

        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild variant="nature" size="lg" className="rounded-md">
            <a href={googleBusiness.reviewsUrl} target="_blank" rel="noopener noreferrer">
              Read All Reviews <ExternalLink aria-hidden="true" />
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className="rounded-md border-primary text-primary hover:bg-nature-sage-pale hover:text-primary">
            <a href={googleBusiness.writeReviewUrl} target="_blank" rel="noopener noreferrer">
              Write a Review <ExternalLink aria-hidden="true" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default GoogleReviews;
