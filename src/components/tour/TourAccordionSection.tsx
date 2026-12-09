import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Minus, Plus } from "lucide-react";

interface TourAccordionSectionProps {
  title: string;
  children: ReactNode;
}

/**
 * Collapsible section used on every tour detail page.
 * Content always stays in the page (readable by search engines); while closed it is
 * hidden from keyboard and screen readers with `inert`.
 */
const TourAccordionSection = ({ title, children }: TourAccordionSectionProps) => {
  const [open, setOpen] = useState(false);
  const id = useId();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;
    if (open) el.removeAttribute("inert");
    else el.setAttribute("inert", "");
  }, [open]);

  return (
    <section className="rounded-lg border border-border bg-card">
      <h3 className="m-0">
        <button
          type="button"
          id={`${id}-trigger`}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between gap-3 rounded-lg px-4 py-3 text-left text-lg font-semibold text-primary transition-colors hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span>{title}</span>
          {open ? (
            <Minus className="h-5 w-5 shrink-0 text-nature-forest" aria-hidden="true" />
          ) : (
            <Plus className="h-5 w-5 shrink-0 text-nature-forest" aria-hidden="true" />
          )}
        </button>
      </h3>
      <div
        ref={panelRef}
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-trigger`}
        className={`grid transition-[grid-template-rows] duration-300 ease-in-out motion-reduce:transition-none ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="overflow-hidden">
          <div className="px-4 pb-4 pt-1">{children}</div>
        </div>
      </div>
    </section>
  );
};

export default TourAccordionSection;
