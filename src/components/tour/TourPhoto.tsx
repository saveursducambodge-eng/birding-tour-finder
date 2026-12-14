import { useState, type ImgHTMLAttributes } from "react";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

type TourPhotoProps = ImgHTMLAttributes<HTMLImageElement> & {
  alt: string;
  variant?: "natural" | "card" | "detail";
  fullScreen?: boolean;
  credit?: string;
};

const TourPhoto = ({
  alt,
  className,
  variant = "natural",
  fullScreen = false,
  credit,
  loading = "lazy",
  decoding = "async",
  ...props
}: TourPhotoProps) => {
  const [viewerOpen, setViewerOpen] = useState(false);
  const image = (
    <img
      alt={alt}
      loading={loading}
      decoding={decoding}
      {...props}
      className={cn(
        variant === "card" ? "block object-cover object-center" : "block object-contain",
        variant === "natural" && "h-auto w-full",
        variant === "card" && "h-full w-full",
        variant === "detail" && "mx-auto h-auto max-h-[250px] w-auto max-w-full sm:max-h-[350px] lg:max-h-[400px]",
        className,
      )}
    />
  );

  if (!fullScreen) return image;

  return (
    <Dialog open={viewerOpen} onOpenChange={setViewerOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label={`View full screen: ${alt}`}
          className="flex w-full cursor-zoom-in justify-center rounded-[inherit] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          {image}
        </button>
      </DialogTrigger>
      <DialogContent className="z-[100] flex h-[100dvh] w-screen max-w-none items-center justify-center border-0 bg-black/95 p-4 shadow-none sm:rounded-none [&>button]:text-white">
        <DialogTitle className="sr-only">{alt}</DialogTitle>
        <img
          src={props.src}
          alt={alt}
          className="max-h-full max-w-full object-contain"
          decoding="async"
        />
        {credit && (
          <span className="absolute bottom-4 right-4 rounded bg-background/90 px-2 py-1 text-xs text-foreground">
            {credit}
          </span>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default TourPhoto;
