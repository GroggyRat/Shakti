import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

type ArchImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** CSS object-position, e.g. "55% center" */
  position?: string;
  priority?: boolean;
  sizes?: string;
};

type Props = {
  /** A photo to show in the arch, or pass children (SVG, 3D canvas). */
  image?: ArchImage;
  children?: ReactNode;
  /** Border opacity, 0 to 1. The stepped row fades from 1 to 0.4. */
  borderOpacity?: number;
  /** Inner background, used behind SVG or 3D content. */
  fill?: boolean;
  className?: string;
  innerClassName?: string;
  style?: CSSProperties;
  /** Rise up from the base when scrolled into view. Default on. */
  reveal?: boolean;
  /** Stagger for the reveal, in ms. */
  revealDelay?: number;
};

/**
 * The signature arch: 1px gold border, 8px padding,
 * radius 999px 999px 4px 4px. The content inside uses
 * 999px 999px 2px 2px and object-fit: cover.
 * The storefront photo never goes in one of these.
 */
export function ArchFrame({
  image,
  children,
  borderOpacity = 1,
  fill = false,
  className = "",
  innerClassName = "",
  style: styleProp,
  reveal = true,
  revealDelay = 0,
}: Props) {
  const style: CSSProperties = {
    ...styleProp,
    ...(revealDelay > 0 && { "--delay": `${revealDelay}ms` }),
    ...(borderOpacity < 1 && {
      borderColor: `color-mix(in srgb, var(--color-gold) ${Math.round(
        borderOpacity * 100,
      )}%, transparent)`,
    }),
  };

  return (
    <div
      data-reveal={reveal ? "arch" : undefined}
      className={`rounded-[999px_999px_4px_4px] border border-gold p-1.5 md:p-2 ${className}`}
      style={style}
    >
      <div
        className={`relative h-full w-full overflow-hidden rounded-[999px_999px_2px_2px] ${
          fill ? "bg-arch" : ""
        } ${innerClassName}`}
      >
        {image ? (
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            priority={image.priority}
            sizes={image.sizes ?? "(min-width: 768px) 40vw, 90vw"}
            className="h-full w-full object-cover"
            style={{ objectPosition: image.position ?? "center" }}
          />
        ) : (
          children
        )}
      </div>
    </div>
  );
}
