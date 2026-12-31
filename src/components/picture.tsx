import Image from "next/image";
import { pictures } from "@/lib/site-content";
import { Emblem } from "./brand";

type PictureProps = {
  name: keyof typeof pictures;
  sizes: string;
  /** Frame shape taken from the emblem: full arch, or one leaning shoulder. */
  shape?: "arch" | "left" | "right" | "plain";
  className?: string;
  position?: string;
  parallax?: number;
  priority?: boolean;
  decorative?: boolean;
};

export function Picture({ name, sizes, shape = "plain", className = "", position, parallax = 4, priority = false, decorative = false }: PictureProps) {
  const picture = pictures[name];
  return (
    <div className={`frame frame-${shape} ${className}`}>
      <div className="frame-reveal" data-arch={priority ? undefined : ""}>
        <Image src={picture.src} width={picture.width} height={picture.height} alt={decorative ? "" : picture.alt} sizes={sizes} preload={priority}
          data-parallax={parallax || undefined} style={position ? { objectPosition: position } : undefined} />
      </div>
    </div>
  );
}

/** Clearly reserved space for a photograph the Trust has still to supply. Swap for <Picture>. */
export function PhotoSlot({ label, shape = "plain", className = "" }: { label: string; shape?: "arch" | "left" | "right" | "plain"; className?: string }) {
  return (
    <div className={`frame frame-${shape} slot ${className}`}>
      <Emblem />
      <p>{label}</p>
    </div>
  );
}
