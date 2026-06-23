"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface BrandGroup {
  brand: string;
  images: string[];
}

const brands: BrandGroup[] = [
  {
    brand: "TSUBO",
    images: Array.from({ length: 16 }, (_, i) => `/images/brands/tsubo/${String(i + 1).padStart(2, "0")}.png`),
  },
  {
    brand: "RICH STEPS",
    images: Array.from({ length: 14 }, (_, i) => `/images/brands/rich/${String(i + 1).padStart(2, "0")}.png`),
  },
  {
    brand: "KBXNG",
    images: Array.from({ length: 13 }, (_, i) => `/images/brands/kbxng/${String(i + 1).padStart(2, "0")}.png`),
  },
  {
    brand: "XTEP",
    images: Array.from({ length: 4 }, (_, i) => `/images/brands/xtep/${String(i + 1).padStart(2, "0")}.png`),
  },
  {
    brand: "ERKE",
    images: Array.from({ length: 5 }, (_, i) => `/images/brands/erke/${String(i + 1).padStart(2, "0")}.png`),
  },
  {
    brand: "PERSONAL PROJECT",
    images: Array.from({ length: 3 }, (_, i) => `/images/brands/testing/${String(i + 1).padStart(2, "0")}.png`),
  },
];

// Deterministic pseudo-random rotation per index
function getRotation(index: number): number {
  const seed = ((index * 7 + 3) % 13) - 6; // range roughly -6 to 6
  return seed;
}

function getOffsetY(index: number): number {
  const seed = ((index * 11 + 5) % 9) - 4; // range roughly -4 to 4
  return seed * 2;
}

export default function BrandPolaroidWall() {
  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      {brands.map((group, gi) => (
        <motion.div
          key={group.brand}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: gi * 0.1 }}
          className="mb-20 last:mb-0"
        >
          {/* Brand label */}
          <h3 className="text-xs uppercase tracking-[0.25em] text-muted mb-8 border-b border-border pb-3">
            {group.brand}
          </h3>

          {/* Polaroid / sticky-note grid */}
          <div className="flex flex-wrap gap-6 justify-start">
            {group.images.map((src, i) => {
              const rotation = getRotation(gi * 20 + i);
              const offsetY = getOffsetY(gi * 20 + i);

              return (
                <motion.div
                  key={src}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.04 }}
                  whileHover={{
                    scale: 1.08,
                    rotate: 0,
                    zIndex: 50,
                    transition: { duration: 0.2 },
                  }}
                  className="relative flex-shrink-0"
                  style={{
                    transform: `rotate(${rotation}deg) translateY(${offsetY}px)`,
                  }}
                >
                  {/* Card */}
                  <div className="bg-white p-2 pb-3 shadow-md hover:shadow-xl transition-shadow duration-200 w-[140px] md:w-[170px]">
                    <div className="relative aspect-square overflow-hidden bg-neutral-50">
                      <Image
                        src={src}
                        alt={`${group.brand} design ${i + 1}`}
                        fill
                        className="object-contain"
                        sizes="170px"
                      />
                    </div>
                    {/* Tape effect - small decorative strip */}
                    <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-10 h-3 bg-amber-100/60 rounded-sm" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      ))}
    </section>
  );
}
