"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const HERO_IMAGES = [
  { src: "/images/hero-thali.png", alt: "Fresh Indian thali with rice, dal, curries and roti" },
  { src: "/images/hero-thali-banana.png", alt: "Indian meal on banana leaf with chicken curry, roti and rice" },
  { src: "/images/hero-dosa-chutney.png", alt: "South Indian dosa with chutneys" },
  { src: "/images/hero-thali-full.png", alt: "Complete vegetarian thali with dal, paneer, rice and sides" },
  { src: "/images/hero-canteen.png", alt: "Burger, fries and mango drink" },
];

const ROTATE_INTERVAL_MS = 4500;

export default function HeroFoodSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % HERO_IMAGES.length);
    }, ROTATE_INTERVAL_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative h-[340px] w-[260px] md:h-[440px] md:w-[340px] lg:h-[520px] lg:w-[400px]">
      <div className="relative h-full w-full overflow-visible">
        <div className="absolute inset-[11%] overflow-hidden">
          {HERO_IMAGES.map((img, i) => (
            <div
              key={img.src}
              className="transition-opacity duration-1000 ease-in-out"
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                width: "100%",
                height: "100%",
                opacity: i === index ? 1 : 0,
              }}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-contain"
                sizes="(max-width: 768px) 230px, 360px"
                priority={i === 0}
              />
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-0 z-10">
          <Image
            src="/images/tiffin-frame.png"
            alt=""
            fill
            className="object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.15)]"
            sizes="(max-width: 768px) 260px, 400px"
            aria-hidden
          />
        </div>
      </div>
    </div>
  );
}
