"use client";
import { useEffect, useState } from "react";

export default function PhoneSlider({ images }: { images: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((n) => (n + 1) % images.length), 6000);
    return () => clearInterval(id);
  }, [images.length]);
  return (
    <div className="phone" aria-hidden="true">
      {images.map((src, n) => (
        <img key={src} src={src} width={305} height={600} alt=""
          loading={n === 0 ? "eager" : "lazy"} decoding="async"
          className={n === i ? "on" : ""} />
      ))}
    </div>
  );
}
