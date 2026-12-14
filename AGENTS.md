# Project rules
- Keep featured tour content and enquiry URL helpers in `src/lib/featured-tour-details.ts`; one shared source preserves displayed prices and selected-tour handoff.
- Accept enquiry tour query parameters only when listed among available tours; this prevents arbitrary URLs from creating tour options.
- Serve Google reviews from the cached database snapshot with bundled verified data as fallback; only the authenticated scheduled Edge Function may call Places and replace the snapshot, avoiding public Google proxy traffic.
- Render only tour itinerary and bird-species sections with `src/components/tour/TourAccordionSection.tsx`; content stays in the DOM (inert when closed) so it remains indexable and the look stays consistent.
- Render tour card and detail photos with `src/components/tour/TourPhoto.tsx`; card frames are 3:2 with object-cover thumbnails and optional per-tour `imagePosition`, detail photos keep intrinsic proportions within responsive height limits, and full-screen mode preserves keyboard focus.
- Keep bookable birding tour records in `src/data/tours.ts`; stable slugs, unique SEO metadata, and image alt text feed both cards and `/tours/:slug`, and every new public tour slug must also be added to the static `public/sitemap.xml`.
- Reuse `src/components/TourDetailsPopup.tsx` in page and dialog modes so standalone tour pages and quick views retain identical content, accordions, prices, and booking behavior.
