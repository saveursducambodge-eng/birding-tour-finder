import { Phone, Mail, MapPin, Send, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import partnerLogo from "@/assets/partner-logo.jpg";
import betreedLogo from "@/assets/betreed-adventures-logo.png.asset.json";
import facebookLogo from "@/assets/social/facebook.png.asset.json";
import youtubeLogo from "@/assets/social/youtube.webp.asset.json";
import tripadvisorLogo from "@/assets/social/tripadvisor.png.asset.json";
import getyourguideLogo from "@/assets/social/getyourguide.png.asset.json";
import viatorLogo from "@/assets/social/viator.png.asset.json";

const TRIPADVISOR = "https://www.tripadvisor.com/Attraction_Review-g297390-d12290404-Reviews-Pearaing_Biodiversity_Conservation_Center-Siem_Reap_Siem_Reap_Province.html";

const socials = [
  { href: "https://www.facebook.com/pearaingbirdingtrails", label: "Facebook", img: facebookLogo.url },
  { href: "https://www.youtube.com/@Tmatboeybirdingtours", label: "YouTube", img: youtubeLogo.url },
  { href: "https://t.me/giantibistours", label: "Telegram" },
  { href: TRIPADVISOR, label: "TripAdvisor", img: tripadvisorLogo.url },
  { href: "https://www.getyourguide.com", label: "GetYourGuide", img: getyourguideLogo.url },
  { href: "https://www.viator.com", label: "Viator", img: viatorLogo.url },
];

type FooterLink = { label: string; to?: string; href?: string };
const explore: FooterLink[] = [
  { label: "Birding Tours", to: "/tours" },
  { label: "About Our Guides", to: "/about" },
  { label: "Cambodia Birding Sites", to: "/itineraries" },
  { label: "Cambodia Bird Checklist", to: "/gallery" },
  { label: "Conservation Projects", to: "/conservation" },
  { label: "Join Group Tours", to: "/tours" },
  { label: "Read Testimonials", href: TRIPADVISOR },
  { label: "FAQ", to: "/contact" },
  { label: "Young Bird Club", to: "/tours/young-bird-club" },
  { label: "Explore Membership", to: "/tours/young-bird-club" },
  { label: "Donate Us", href: "mailto:pearaingbirdingtrails@gmail.com?subject=Donation%20to%20Pearaing%20Birding%20Trails" },
  { label: "Contact", to: "/contact" },
];

const partners = [
  { name: "BeTreed Adventures", logo: betreedLogo.url, fit: "object-contain p-1 bg-white" },
  { name: "Pearaing Biodiversity Conservation Center", logo: partnerLogo, fit: "object-cover" },
];

const MAP_QUERY = encodeURIComponent("Pearaing Biodiversity Conservation Center, Siem Reap, Cambodia");
const MAP_EMBED_URL = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3883.5936372688047!2d103.86814179999999!3d13.2507995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31101f2a82dd4df7%3A0x8c1799e85bc24311!2sPearaing%20Biodiversity%20Conservation%20Center!5e0!3m2!1sen!2skh!4v1796708335495!5m2!1sen!2skh";

const linkCls = "text-white/90 hover:text-white hover:underline underline-offset-4 transition-colors";
const headCls = "font-serif text-lg sm:text-xl font-semibold text-white mb-4";

const FooterItem = ({ item }: { item: FooterLink }) =>
  item.to ? (
    <Link to={item.to} className={linkCls}>{item.label}</Link>
  ) : (
    <a href={item.href} className={linkCls} {...(item.href?.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{item.label}</a>
  );

const Footer = () => {
  return (
    <footer className="bg-nature-footer text-white mt-16">
      <div className="container mx-auto max-w-[1440px] px-4 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[1fr_1.3fr_1.1fr_1fr_280px] gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="/lovable-uploads/1f44ea21-da34-4708-b702-7faa33818cdb.jpg" alt="Pearaing Birding Trails logo" className="h-10 w-10 rounded-full" />
              <span className="font-serif text-lg sm:text-xl font-semibold">Pearaing Birding Trails</span>
            </div>
            <p className="text-[15px] leading-relaxed text-white/90 mb-5">
              We're a local team of bird guides based in Siem Reap. We've been showing visitors Cambodia's birds for over 10 years, and we know where to find them.
            </p>
            <div className="flex flex-wrap gap-3">
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="hover:opacity-80 transition-opacity">
                  {s.img ? <img src={s.img} alt={s.label} className="w-6 h-6 rounded" /> : <Send className="w-6 h-6" />}
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className={headCls}>Explore</h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-[15px]">
              {explore.map((item) => <li key={item.label}><FooterItem item={item} /></li>)}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className={headCls}>Contact Us</h3>
            <ul className="space-y-3 text-[15px]">
              <li className="flex gap-3"><MapPin className="w-4 h-4 mt-1 shrink-0" /><span>Chriev Commune, Siem Reap, Cambodia</span></li>
              <li className="flex gap-3"><Phone className="w-4 h-4 mt-1 shrink-0" /><a href="tel:+85585303050" className={linkCls}>+855 (0) 85303050</a></li>
              <li className="flex gap-3"><Mail className="w-4 h-4 mt-1 shrink-0" /><a href="mailto:pearaingbirdingtrails@gmail.com" className={`${linkCls} break-all`}>pearaingbirdingtrails@gmail.com</a></li>
              <li className="flex gap-3"><Clock className="w-4 h-4 mt-1 shrink-0" /><span>8:30 AM – 5:00 PM (GMT +7)<br />Monday to Friday</span></li>
            </ul>
          </div>

          {/* Partners */}
          <div>
            <h3 className={headCls}>Our Partners</h3>
            <ul className="space-y-4">
              {partners.map((p) => (
                <li key={p.name} className="flex items-center gap-3">
                  <img src={p.logo} alt={`${p.name} logo`} className={`w-[70px] h-[70px] rounded-full border-2 border-white/30 shrink-0 ${p.fit}`} />
                  <span className="text-[15px] text-white/90">{p.name}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Map */}
          <div>
            <h3 className={headCls}>Find Us on Google Maps</h3>
            <iframe
              title="Pearaing Biodiversity Conservation Center on Google Maps"
              src={MAP_EMBED_URL}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full max-w-[280px] h-[180px] rounded-[10px] border-0"
            />
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${MAP_QUERY}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 rounded-md bg-white px-4 py-2 text-sm font-semibold text-nature-footer hover:bg-white/90 transition-colors"
            >
              <MapPin className="w-4 h-4" /> Get Directions
            </a>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-white/80">
          <p>© {new Date().getFullYear()} Pearaing Birding Trails. All rights reserved.</p>
          <div className="flex gap-5">
            <Link to="/contact" className={linkCls}>Privacy Policy</Link>
            <Link to="/contact" className={linkCls}>Terms &amp; Conditions</Link>
          </div>
          <p>Made with ❤️ by <a href="https://webalp.ch" target="_blank" rel="noopener noreferrer" className={linkCls}>webalp</a></p>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
