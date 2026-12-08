# Project rules
- Keep featured tour content and enquiry URL helpers in `src/lib/featured-tour-details.ts`; one shared source preserves displayed prices and selected-tour handoff.
- Accept enquiry tour query parameters only when listed among available tours; this prevents arbitrary URLs from creating tour options.
- Serve Google reviews from the cached database snapshot with bundled verified data as fallback; only the authenticated scheduled Edge Function may call Places and replace the snapshot, avoiding public Google proxy traffic.