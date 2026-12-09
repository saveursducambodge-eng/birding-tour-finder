import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import guidesHero from "@/assets/hero-slide-guides.jpg";
import Navigation from "@/components/Navigation";
import samnangGuidePortrait from "@/assets/samnang-guide-portrait.jpg";
import sekiGuidePortrait from "@/assets/seki-guide-portrait.jpg";
import ladongGuidePortrait from "@/assets/ladong-guide-portrait.jpg";
import guideAtScope from "@/assets/contact-birding-guide.jpg";
import storksFlock from "@/assets/pearaing-painted-storks-flock.jpg.asset.json";
import heronLilies from "@/assets/kampong-phluk-heron-lilies.jpg.asset.json";
import prekToalPhoto from "@/assets/prek-toal-painted-storks.jpg";
import sarusCranes from "@/assets/att-day1-sarus-cranes.jpg";
interface Guide {
  name: string;
  surname: string;
  role: string;
  image: string;
  description: string[];
}
const guides: Guide[] = [{
  name: "Sok Samnang",
  surname: "Samnang",
  role: "Guide",
  image: samnangGuidePortrait,
  description: [`Hello friends! My name is Sok Samnang, an officially certified English-speaking tour guide by the Cambodian Ministry of Tourism.

I have over 20 years of experience as a Temple and Khmer History Guide, along with 10 years of experience as a Bird Guide.

Today, I work as a freelance guide in Cambodia, offering visitors the opportunity to discover Cambodia’s beautiful temples, rich culture, history, and amazing birdlife. I look forward to welcoming you to Cambodia and sharing my knowledge, experience, and passion for this wonderful country with you!`, "\n", "Cambodia is home to some of the world's rarest birds, including the Giant Ibis, White-shouldered Ibis, Bengal Florican, and Greater Adjutant. All of them are under pressure from habitat loss and climate change. When you bird with us, part of what you pay goes to the local people and sites that protect them.", "I'd be glad to show you these birds and the places they live."]
}, {
  name: "So Seki",
  surname: "Seki",
  role: "Guide",
  image: sekiGuidePortrait,
  description: ["Hello, my name is So Seki. I'm an English-speaking bird guide with more than 12 years of experience, including 4 years guiding for tour companies and research groups. Today I work as a freelance guide in Cambodia.", "I organize tours all over Cambodia, mostly birding trips, and I try to make each one support local conservation and show guests a little of our culture too.", "Many of the birds I guide for, such as the Giant Ibis, White-shouldered Ibis, Bengal Florican, and Greater Adjutant, are endangered because of habitat loss and climate change. Visiting birders help show local communities that these birds are worth more alive and protected.", "I look forward to birding with you."]
}, {
  name: "Phanith Phut",
  surname: "Phut",
  role: "Guide",
  image: ladongGuidePortrait,
  description: ["Hello, my name is Phanith Phut. I'm an English-speaking bird guide with more than 8 years of experience. I spent four of those years guiding for tour companies and research groups, and I now work as a freelance guide in Cambodia.", "I plan and lead birding tours across Cambodia, from the Tonle Sap wetlands to the northern forests. Several of the birds we look for, including the Giant Ibis, White-shouldered Ibis, Bengal Florican, and Greater Adjutant, are endangered because of habitat loss and climate change.", "Your visit helps the communities and rangers who protect these birds and their habitat.", "I hope to see you out in the field soon."]

}];
const gallery: { src: string; alt: string; caption?: string }[] = [
  { src: guidesHero, alt: "Our three guides looking up through binoculars", caption: "Our guides out birding" },
  { src: storksFlock.url, alt: "Painted Storks in flight over a wetland", caption: "Painted Storks, Pearaing Biodiversity Conservation Center" },
  { src: heronLilies.url, alt: "Pond heron among pink water lilies", caption: "Pond heron, Kampong Phluk" },
  { src: prekToalPhoto, alt: "A colony of Painted Storks", caption: "Painted Storks" },
  { src: sarusCranes, alt: "Sarus Cranes in open grassland", caption: "Sarus Cranes" },
];

const GuideCard = ({ guide }: { guide: Guide }) => (
  <Card className="group h-full flex flex-col overflow-hidden rounded-xl bg-card shadow-sm hover:shadow-xl transition-all duration-300 border-sage-light hover:border-nature-sage">
    <div className="aspect-[4/3] max-h-[280px] overflow-hidden">
      <img src={guide.image} alt={`${guide.name}, Birding Guide at Pearaing Birding Trails`} loading="lazy" decoding="async" className="w-full h-full object-cover object-[center_30%] group-hover:scale-105 transition-transform duration-500" />
    </div>
    <CardContent className="p-6 flex flex-col flex-1">
      <h3 className="font-serif text-2xl text-primary font-semibold">{guide.name}</h3>
      <span className="text-xs uppercase tracking-[0.25em] text-nature-forest font-bold mt-1 mb-5">Birding Guide</span>
      <Dialog>
        <DialogTrigger asChild>
          <Button type="button" variant="nature" className="mt-auto w-full">Read Biography</Button>
        </DialogTrigger>
        <DialogContent className="w-screen max-w-none h-[100dvh] max-h-none rounded-none sm:rounded-none overflow-y-auto p-6 sm:p-12">
          <div className="w-full max-w-3xl mx-auto space-y-4">
          <div className="relative aspect-[16/10] max-h-[320px] overflow-hidden rounded-xl border border-sage-light shadow-sm">
            <img src={guide.image} alt={`${guide.name}, Birding Guide`} loading="lazy" decoding="async" className="w-full h-full object-cover object-[center_30%]" />
          </div>
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl text-primary">{guide.name}</DialogTitle>
            <DialogDescription>Birding Guide</DialogDescription>
          </DialogHeader>
          <div className="space-y-2 text-sm leading-relaxed text-foreground/80">
            {guide.description.filter((paragraph) => paragraph.trim()).map((paragraph, i) => (
              <p key={i} className="whitespace-pre-line">{paragraph}</p>
            ))}
          </div>
          <div className="pt-2">
            <Link to="/tours#birding-tours" className="inline-flex">
              <Button type="button" variant="nature">
                View Birding Tours
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          </div>
        </DialogContent>
      </Dialog>
    </CardContent>
  </Card>
);

const AboutPage = () => {
  return <>
      <Helmet>
        <title>About Our Guides | Pearaing Birding Trails Cambodia</title>
        <meta name="description" content="Meet our certified bird and temple guides with over a decade of experience. Officially registered with the Cambodian Ministry of Tourism." />
        <link rel="canonical" href="https://pearaing.com/about" />
        <meta property="og:title" content="Meet Our Cambodian Bird & Temple Guides | Pearaing" />
        <meta property="og:description" content="Our certified guides have over a decade of birding and temple guiding experience, registered with the Cambodian Ministry of Tourism." />
        <meta property="og:url" content="https://pearaing.com/about" />
        <meta property="og:type" content="profile" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Navigation />
        <main className="pt-24 pb-24 px-6 lg:px-12">
          <div className="max-w-5xl mx-auto space-y-20">
            {/* Introduction */}
            <section className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <span className="block text-xs uppercase tracking-[0.3em] text-nature-forest font-bold mb-3">About Us</span>
                <h1 className="font-serif text-4xl sm:text-5xl text-primary font-semibold mb-5">Hello, we're your local bird guides</h1>
                <div className="space-y-4 text-foreground/80 leading-relaxed">
                  <p>We're Cambodians who grew up around these wetlands, forests and temples, and we love sharing them. Pearaing Birding Trails is a small, local team, and every trip is led by one of the guides below.</p>
                  <p>Whether you've never held binoculars or you're chasing your next lifer, we'll help you find the birds and enjoy the morning.</p>
                </div>
              </div>
              <img src={guideAtScope} alt="One of our guides watching birds through a spotting scope by a wetland" className="w-full h-64 md:h-80 object-cover rounded-lg shadow-nature" />
            </section>

            {/* Guides */}
            <section>
              <h2 className="font-serif text-3xl sm:text-4xl text-primary font-semibold mb-6">Meet the guides</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {guides.map((guide) => <GuideCard key={guide.name} guide={guide} />)}
              </div>
            </section>

            {/* A morning in the field */}
            <section>
              <h2 className="font-serif text-3xl sm:text-4xl text-primary font-semibold mb-6">A morning in the field</h2>
              <p className="text-foreground/80 leading-relaxed mb-6">We usually head out early, when the air is cool and the birds are most active. We walk slowly, stop often, and set up the scope whenever something worth a closer look turns up.</p>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="rounded-lg border border-nature-forest/15 p-6">
                  <h3 className="font-serif text-xl text-primary font-semibold mb-2">If you're new to birding</h3>
                  <p className="text-sm leading-relaxed text-foreground/80">No experience needed. We'll show you how to use binoculars, point out what to look and listen for, and go at whatever pace suits you. Questions are always welcome.</p>
                </div>
                <div className="rounded-lg border border-nature-forest/15 p-6">
                  <h3 className="font-serif text-xl text-primary font-semibold mb-2">If you're an experienced birder</h3>
                  <p className="text-sm leading-relaxed text-foreground/80">Tell us your target species before you come. We'll plan the route around them and spend the time where your chances are best.</p>
                </div>
              </div>
            </section>

            {/* Gallery */}
            <section>
              <h2 className="font-serif text-3xl sm:text-4xl text-primary font-semibold mb-6">From our days outside</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {gallery.map((photo) => (
                  <figure key={photo.alt}>
                    <img src={photo.src} alt={photo.alt} loading="lazy" className="w-full h-36 md:h-44 object-cover rounded-lg" />
                    {photo.caption && <figcaption className="mt-2 text-xs text-foreground/70">{photo.caption}</figcaption>}
                  </figure>
                ))}
              </div>
            </section>

            {/* CTA */}
            <div className="pt-8 border-t border-nature-forest/15 flex justify-center">
              <Link to="/contact#tour-enquiry">
                <Button size="lg" variant="nature" className="uppercase tracking-widest text-xs px-10">Plan a Birding Trip</Button>
              </Link>
            </div>
          </div>
        </main>
      </div></>;
};
export default AboutPage;
