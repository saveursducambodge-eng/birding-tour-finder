import { Helmet } from "react-helmet-async";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Navigation from "@/components/Navigation";
import NotFound from "@/pages/NotFound";
import TourDetailsPopup from "@/components/TourDetailsPopup";
import { tours } from "@/data/tours";

const relatedTourSlugs: Record<string, string[]> = {
  "half-day-pearaing-birding": ["pearaing-kompong-phluk", "half-day-phnom-kroam-birding"],
  "pearaing-kompong-phluk": ["half-day-pearaing-birding", "prek-toal-floating-village"],
  "half-day-phnom-kroam-birding": ["half-day-pearaing-birding", "half-day-sarus-crane"],
  "half-day-bengal-florican": ["bengal-florican-kampong-khleang", "bengal-florican-angkor-wat"],
  "bengal-florican-kampong-khleang": ["half-day-bengal-florican", "prek-toal-floating-village"],
  "half-day-sarus-crane": ["full-day-ang-trapaeng-thmor", "half-day-bengal-florican"],
  "bengal-florican-angkor-wat": ["half-day-bengal-florican", "angkor-wat-birding-temples"],
  "prek-toal-floating-village": ["pearaing-kompong-phluk", "bengal-florican-kampong-khleang"],
  "koh-ker-beng-mealea-birding": ["three-day-be-treed-birding", "angkor-wat-birding-temples"],
  "full-day-ang-trapaeng-thmor": ["half-day-sarus-crane", "half-day-bengal-florican"],
  "angkor-wat-birding-temples": ["bengal-florican-angkor-wat", "koh-ker-beng-mealea-birding"],
  "three-day-be-treed-birding": ["koh-ker-beng-mealea-birding", "bengal-florican-angkor-wat"],
};

const TourDetailPage = () => {
  const { slug } = useParams();
  const tour = tours.find((item) => item.slug === slug && !item.isInformational);

  if (!tour) return <NotFound />;

  const canonical = `https://pearaing.com/tours/${tour.slug}`;
  const relatedTours = (relatedTourSlugs[tour.slug] ?? [])
    .map((relatedSlug) => tours.find((item) => item.slug === relatedSlug))
    .filter((item) => item !== undefined);
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TouristTrip",
        "@id": `${canonical}#tour`,
        name: tour.title,
        description: tour.seoDescription,
        url: canonical,
        image: tour.image ? new URL(tour.image, "https://pearaing.com").toString() : undefined,
        provider: { "@id": "https://pearaing.com/#organization" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Birding Tours", item: "https://pearaing.com/tours" },
          { "@type": "ListItem", position: 2, name: tour.title, item: canonical },
        ],
      },
    ],
  };

  return (
    <>
      <Helmet>
        <title>{tour.seoTitle}</title>
        <meta name="description" content={tour.seoDescription} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={tour.seoTitle} />
        <meta property="og:description" content={tour.seoDescription} />
        <meta property="og:url" content={canonical} />
        <meta property="og:type" content="website" />
        <meta name="twitter:title" content={tour.seoTitle} />
        <meta name="twitter:description" content={tour.seoDescription} />
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Helmet>
      <div className="min-h-screen bg-gradient-to-br from-sage-light to-nature-earth/20">
        <Navigation />
        <div className="pt-24">
          <nav aria-label="Breadcrumb" className="mx-auto mb-5 flex max-w-6xl items-center gap-2 px-4 text-sm text-muted-foreground sm:px-8">
            <Link to="/tours" className="inline-flex items-center gap-2 text-nature-forest hover:underline">
              <ArrowLeft className="h-4 w-4" />
              Birding Tours
            </Link>
            <span aria-hidden="true">/</span>
            <span className="line-clamp-1">{tour.title}</span>
          </nav>
          <TourDetailsPopup tour={tour} isOpen onClose={() => undefined} mode="page" />
          {relatedTours.length > 0 && (
            <section aria-labelledby="related-tours" className="mx-auto max-w-6xl px-4 pb-16 sm:px-8">
              <h2 id="related-tours" className="mb-4 font-serif text-nature-forest">Related birding tours</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {relatedTours.map((relatedTour) => (
                  <Link
                    key={relatedTour.slug}
                    to={`/tours/${relatedTour.slug}`}
                    className="flex items-center justify-between gap-4 rounded-lg border border-sage-light bg-card p-4 text-nature-forest transition-colors hover:border-nature-sage"
                  >
                    <span>{relatedTour.title}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </>
  );
};

export default TourDetailPage;
