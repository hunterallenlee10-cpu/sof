import Image from "next/image";
import type { Photo } from "@/lib/photos";

/**
 * A cover-cropped photo in a sized frame. Lazy by default, with the photo's own blur as a placeholder,
 * so a fast scroll shows a soft preview, never an empty box.
 */
export default function Pic({
  photo,
  sizes,
  className = "",
  ratio,
  alt,
  pos,
  zoom = false,
  imgClassName = "",
}: {
  photo: Photo;
  sizes: string;
  className?: string;
  ratio?: string;
  alt?: string;
  pos?: string;
  /** zoom the image on hover inside its fixed frame */
  zoom?: boolean;
  imgClassName?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[6px] bg-board ${zoom ? "zoom-frame" : ""} ${className}`}
      style={ratio ? { aspectRatio: ratio } : undefined}
    >
      <Image
        src={photo.src}
        alt={alt ?? photo.alt}
        fill
        sizes={sizes}
        placeholder="blur"
        className={`object-cover ${imgClassName}`}
        style={{ objectPosition: pos ?? photo.pos }}
      />
    </div>
  );
}
