import Image, { StaticImageData } from "next/image";

interface IllustrationProps {
  src: string | StaticImageData;
  alt: string;
  width?: number;
  height?: number;
}

export default function Illustration({
  src,
  alt,
  width = 320,
  height = 320,
}: IllustrationProps) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      priority
      style={{
        maxWidth: "100%",
        height: "auto",
      }}
    />
  );
}
