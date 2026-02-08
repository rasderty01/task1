"use client";

import Image from "next/image";
import { useState } from "react";

const PLACEHOLDER = "https://placehold.co/400x200";

export function PostImage({ src, alt }: { src: string; alt: string }) {
  const [imgSrc, setImgSrc] = useState(src);

  return (
    <Image
      src={imgSrc}
      alt={alt}
      width={400}
      height={200}
      onError={() => setImgSrc(PLACEHOLDER)}
      className="w-full h-48 object-cover rounded-t-xl"
    />
  );
}
