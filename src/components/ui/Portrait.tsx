import Image from "next/image";
import { cn } from "@/lib/utils";

interface PortraitProps {
  src: "/images/portrait.webp" | "/images/standing.webp";
  alt: string;
  priority?: boolean;
  className?: string;
}

/** Cut-out photo on a backdrop drawn with the site's own colours. */
export function Portrait({ src, alt, priority, className }: PortraitProps) {
  return (
    <div className={cn("portrait", className)}>
      <span className="portrait-disc" aria-hidden />
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 1024px) 90vw, 460px"
        className="portrait-img"
      />
    </div>
  );
}
