import type { ImgHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type TourPhotoProps = ImgHTMLAttributes<HTMLImageElement> & {
  alt: string;
};

const TourPhoto = ({ alt, className, ...props }: TourPhotoProps) => (
  <img
    alt={alt}
    {...props}
    className={cn("block h-auto w-full object-contain", className)}
  />
);

export default TourPhoto;
