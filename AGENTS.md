# Project rules
- Keep featured tour content and enquiry URL helpers in `src/lib/featured-tour-details.ts`; one shared source preserves displayed prices and selected-tour handoff.
- Accept enquiry tour query parameters only when listed among available tours; this prevents arbitrary URLs from creating tour options.
- Serve Google reviews from the cached database snapshot with bundled verified data as fallback; only the authenticated scheduled Edge Function may call Places and replace the snapshot, avoiding public Google proxy traffic.
- Render only tour itinerary and bird-species sections with `src/components/tour/TourAccordionSection.tsx`; content stays in the DOM (inert when closed) so it remains indexable and the look stays consistent.
- Render tour card and detail photos with `src/components/tour/TourPhoto.tsx`; responsive intrinsic height and `object-contain` keep the whole image visible without fixed-height or aspect-ratio cropping.
