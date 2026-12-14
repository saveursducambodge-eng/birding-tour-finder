import { useState, useEffect, useCallback, useRef } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Clock, Users, MapPin, ArrowRight, ChevronLeft, ChevronRight, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";
import TourPhoto from "@/components/tour/TourPhoto";
import { tours } from "@/data/tours";
import birdTourHeroAsset from "@/assets/tours-hero-vultures.jpg.asset.json";
import paintedStorksHeroAsset from "@/assets/tours-hero-painted-storks.jpg.asset.json";
import heroPaintedStorksFlightAsset from "@/assets/hero-painted-storks-flight.jpg.asset.json";
import heroPondHeronLiliesAsset from "@/assets/hero-pond-heron-lilies.jpg.asset.json";
import heroGlossyIbisesAsset from "@/assets/hero-glossy-ibises.jpg.asset.json";

const birdTourHero = birdTourHeroAsset.url;
const paintedStorksHero = paintedStorksHeroAsset.url;
// Import bird images from gallery
const TourImageSlider = ({ images, alt }: { images: string[]; alt: string }) => {
  const [current, setCurrent] = useState(0);

  const next = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrent((c) => (c + 1) % images.length);
  }, [images.length]);

  const prev = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrent((c) => (c - 1 + images.length) % images.length);
  }, [images.length]);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((c) => (c + 1) % images.length), 4000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className="relative aspect-[3/2] overflow-hidden bg-stone-100 group/slider">
      <TourPhoto
        key={images[current]}
        src={images[current]}
        alt={`${alt} ${current + 1}`}
        variant="card"
        className="transition-opacity duration-500"
      />
      <button onClick={prev} aria-label="Previous photo" className="absolute left-1 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white rounded-full p-1 opacity-0 group-hover/slider:opacity-100 transition-opacity z-10">
        <ChevronLeft className="w-4 h-4" />
      </button>
      <button onClick={next} aria-label="Next photo" className="absolute right-1 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white rounded-full p-1 opacity-0 group-hover/slider:opacity-100 transition-opacity z-10">
        <ChevronRight className="w-4 h-4" />
      </button>
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
        {images.map((_, i) => (
          <button key={i} aria-label={`Show photo ${i + 1}`} onClick={(e) => { e.stopPropagation(); setCurrent(i); }} className={`w-2 h-2 rounded-full transition-colors ${i === current ? 'bg-white' : 'bg-white/50'}`} />
        ))}
      </div>
    </div>
  );
};



const ToursPage = () => {
  const [heroSlide, setHeroSlide] = useState(0);
  const heroImages = [
    birdTourHero,
    paintedStorksHero,
    heroPaintedStorksFlightAsset.url,
    heroPondHeronLiliesAsset.url,
    heroGlossyIbisesAsset.url,
  ];
  const featuredPearaing = tours.find((tour) => tour.id === 1);
  const toursSectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const timer = setInterval(() => setHeroSlide((s) => (s + 1) % heroImages.length), 6000);
    return () => clearInterval(timer);
  }, [heroImages.length]);
  useEffect(() => {
    if (window.location.hash !== "#birding-tours") return;
    const timer = setTimeout(() => toursSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 200);
    return () => clearTimeout(timer);
  }, []);
  const filteredTours = tours.filter((tour) => !tour.isInformational);
  return <>
      <Helmet>
        <title>Cambodia Birding Tours | Pearaing Birding Trails</title>
        <meta name="description" content="Explore Cambodia birding tours from Siem Reap with local guides. Choose half-day, full-day and multi-day trips to Pearaing, Prek Toal and Bengal Florican grasslands." />
        <link rel="canonical" href="https://pearaing.com/tours" />
        <meta property="og:title" content="Cambodia Birding Tours | Pearaing Birding Trails" />
        <meta property="og:description" content="Explore Cambodia birding tours from Siem Reap with local guides. Choose half-day, full-day and multi-day trips to Pearaing, Prek Toal and Bengal Florican grasslands." />
        <meta property="og:url" content="https://pearaing.com/tours" />
        <meta property="og:type" content="website" />
      </Helmet>
      <div className="min-h-screen bg-gradient-to-br from-sage-light to-nature-earth/20">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[520px] mt-16 flex items-center overflow-hidden group">
        {heroImages.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={`Bird watching tours in Cambodia ${i + 1}`}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${i === heroSlide ? 'opacity-100' : 'opacity-0'}`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-nature-forest/80 via-nature-forest/40 to-transparent" />
        <button
          onClick={() => setHeroSlide((s) => (s - 1 + heroImages.length) % heroImages.length)}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-nature-forest/40 hover:bg-nature-forest/60 text-primary-foreground rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity z-20"
          aria-label="Previous hero image"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={() => setHeroSlide((s) => (s + 1) % heroImages.length)}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-nature-forest/40 hover:bg-nature-forest/60 text-primary-foreground rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity z-20"
          aria-label="Next hero image"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
        <div className="relative z-10 container mx-auto px-4 sm:px-8">
          <div className="max-w-2xl text-primary-foreground">
            <h1 className="font-serif font-bold leading-[1.05] mb-4 animate-fade-in">
              <span className="block text-5xl sm:text-6xl lg:text-7xl text-nature-gold">Cambodia Birding Tours</span>
              <span className="block text-5xl sm:text-6xl lg:text-7xl text-nature-gold">Explore 16 Birding Hotspots</span>
            </h1>
            <p className="text-xl sm:text-2xl font-medium leading-snug">
              Explore Cambodia’s birdlife with our experienced local bird guides. We offer half-day, full-day, and multi-day birding tours to 16 different birdwatching sites across the country. Whether you are new to birdwatching or looking for rare and special species, we can help you find the right trip for your interests and travel plans.
            </p>
          </div>
        </div>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex gap-2">
          {heroImages.map((_, i) => (
            <button
              key={i}
              onClick={() => setHeroSlide(i)}
              aria-label={`Go to hero image ${i + 1}`}
              className={`h-[3px] rounded-full transition-all ${i === heroSlide ? 'w-10 bg-nature-gold' : 'w-6 bg-primary-foreground/50'}`}
            />
          ))}
        </div>
      </section>

      {/* Introduction */}
      <section className="py-8 sm:py-10 lg:py-12 px-4 max-w-6xl mx-auto">
        <div className="text-center mb-8 sm:mb-10 lg:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-nature-forest mb-4 sm:mb-6">
            Cambodia Birding Adventures
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-gray-700 leading-relaxed max-w-4xl mx-auto">
            Cambodia has more than 600 kinds of birds, and some of them live almost nowhere else. We'll take you to the best places to find them, from the big wetlands of Tonle Sap to the dry forests of the Northern Plains. You'll see some very rare birds, and your trip helps the people protecting them.
          </p>
        </div>

        {featuredPearaing && (
          <Card className="max-w-4xl mx-auto overflow-hidden border-sage-light hover:border-nature-sage transition-all duration-300 hover:shadow-xl">
            <div className="grid md:grid-cols-2">
              <div className="relative aspect-[3/2] self-start overflow-hidden bg-nature-sage-pale">
                <TourPhoto
                  src={featuredPearaing.image}
                  alt="Painted storks and other waterbirds at the Pearaing Biodiversity Conservation Center"
                  variant="card"
                  loading="eager"
                />
                <span className="absolute top-3 left-3 z-20 bg-nature-gold text-nature-forest text-xs font-semibold tracking-wider px-3 py-1.5 rounded shadow-md pointer-events-none">
                  FEATURED TOUR
                </span>
              </div>
              <CardContent className="p-6 flex flex-col justify-center">
                <h3 className="font-serif text-2xl text-nature-forest mb-2">
                  Half Day Birding at Pearaing Biodiversity Conservation Center
                </h3>
                <p className="text-gray-600 mb-4">
                  Our home site, about 20 minutes from Siem Reap at the edge of Tonle Sap.
                  In a few easy hours you can find Painted Stork, Milky Stork, Lesser
                  Adjutant, Spot-billed Pelican and 70+ other wetland birds, with morning
                  or afternoon departures.
                </p>
                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>{featuredPearaing.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Users className="w-4 h-4" />
                    <span>{featuredPearaing.groupSize}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-nature-forest">
                    {featuredPearaing.price}
                  </div>
                  <Button
                    asChild
                    className="bg-nature-forest hover:bg-nature-sage text-white border border-nature-forest hover:border-nature-sage shadow-md"
                  >
                    <Link to={`/tours/${featuredPearaing.slug}`}>
                      Know more
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </div>
          </Card>
        )}
      </section>

      {/* Tours Grid */}
      <section id="birding-tours" ref={toursSectionRef} className="py-6 sm:py-8 lg:py-10 px-4 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {filteredTours.map((tour) => {
            const d = (tour.duration || "").toLowerCase();
            let durationLabel = "";
            const nightMatch = d.match(/(\d+)\s*day/);
            if (nightMatch) {
              const n = parseInt(nightMatch[1], 10);
              durationLabel = `${n} ${n === 1 ? "DAY" : "DAYS"}`;
            } else if (d.includes("half")) {
              durationLabel = "HALF DAY";
            } else if (d.includes("full")) {
              durationLabel = "1 DAY";
            }
            return (
            <Card key={tour.id} className="group flex h-full flex-col hover:shadow-xl transition-all duration-300 border-sage-light hover:border-nature-sage overflow-hidden">
              <div className="relative">
                {tour.images && tour.images.length > 1 ? (
                  <TourImageSlider images={tour.images} alt={tour.imageAlt ?? tour.title} />
                ) : tour.image ? (
                  <div className="relative aspect-[3/2] overflow-hidden bg-stone-100">
                    <TourPhoto src={tour.image} alt={tour.imageAlt ?? tour.title} variant="card" className="opacity-100" style={tour.imagePosition ? { objectPosition: tour.imagePosition } : undefined} />
                  </div>
                ) : null}
                {tour.imageCredit && (
                  <span className="absolute top-3 right-3 z-20 bg-background/90 text-foreground text-xs px-2 py-1 rounded">
                    {tour.imageCredit}
                  </span>
                )}
                {durationLabel && (
                  <span className="absolute bottom-3 left-3 z-20 bg-[#d9722e] text-white text-xs font-semibold tracking-wider px-3 py-1.5 rounded shadow-md pointer-events-none">
                    {durationLabel}
                  </span>
                )}
              </div>
              
              <CardContent className="flex flex-1 flex-col p-6">
                <h3 className="font-serif text-xl text-nature-forest mb-2 md:min-h-[5.25rem]">
                  {tour.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {tour.description}
                </p>
                
                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>{tour.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Users className="w-4 h-4" />
                    <span>{tour.groupSize}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span>Cambodia</span>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex flex-wrap gap-1">
                    {tour.highlights.slice(0, 3).map((highlight, index) => <Badge key={index} variant="outline" className="text-xs">
                        {highlight}
                      </Badge>)}
                    {tour.highlights.length > 3 && <Badge variant="outline" className="text-xs">
                        +{tour.highlights.length - 3} more
                      </Badge>}
                  </div>
                </div>

                <div className="mt-auto flex items-center justify-between gap-3">
                  <div className="text-2xl font-bold text-nature-forest">
                    {tour.price}
                  </div>
                  <Button asChild className="bg-nature-forest hover:bg-nature-sage text-white border border-nature-forest hover:border-nature-sage shadow-md">
                    <Link to={`/tours/${tour.slug}`}>
                      Know more
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          );})}
          <Link to="/itineraries" className="block group">
            <Card className="h-full min-h-[380px] flex flex-col items-center justify-center text-center p-8 bg-nature-sage-pale border-2 border-dashed border-nature-sage-mist hover:bg-nature-sage-pale-hover hover:border-nature-sage-mist-hover transition-all duration-300">
              <div className="w-20 h-20 mb-4 rounded-full bg-white border border-nature-sage-soft shadow-sm flex items-center justify-center text-nature-sage group-hover:scale-105 transition-transform duration-300">
                <Calendar className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-serif text-foreground mb-3">
                View Itineraries
              </h3>
              <p className="text-nature-sage mb-4">
                Have a look at our trip ideas, from 1 day up to 25 days.
              </p>
              <span className="inline-flex items-center gap-2 text-nature-sage font-semibold group-hover:gap-3 transition-all">
                View itineraries <ArrowRight className="w-4 h-4" />
              </span>
            </Card>
          </Link>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-12 sm:py-16 lg:py-20 bg-nature-sage text-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif mb-4 sm:mb-6">
            Ready to Start Your Birding Adventure?
          </h2>
          <p className="text-base sm:text-lg md:text-xl mb-6 sm:mb-8 opacity-90">
            Contact us to customize your perfect Cambodia birding experience
          </p>
          <Link to="/contact">
            <Button size="lg" variant="outline" className="border-white bg-white/10 backdrop-blur-sm text-white hover:bg-white hover:text-nature-sage">
              Get in Touch
            </Button>
          </Link>
        </div>
      </section>

    </div></>;
};
export default ToursPage;
