"use client";

import Image from "next/image";
import { useRef, useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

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
    brand: "PERSONAL",
    images: Array.from({ length: 3 }, (_, i) => `/images/brands/testing/${String(i + 1).padStart(2, "0")}.png`),
  },
];

// Deterministic rotation
function getRotation(index: number): number {
  return ((index * 7 + 3) % 11) - 5;
}

interface HoverInfo {
  src: string;
  brand: string;
  rect: { top: number; left: number; width: number; height: number };
}

export default function BrandScrollStrip() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | null>(null);
  const speedRef = useRef(0.5); // px per frame
  const isHovering = useRef(false);
  const [hoverInfo, setHoverInfo] = useState<HoverInfo | null>(null);

  // Auto-scroll
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const tick = () => {
      if (!isHovering.current && el) {
        el.scrollLeft += speedRef.current;
        // Loop back when reaching the end
        if (el.scrollLeft >= el.scrollWidth - el.clientWidth - 1) {
          el.scrollLeft = 0;
        }
      }
      animationRef.current = requestAnimationFrame(tick);
    };

    animationRef.current = requestAnimationFrame(tick);
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  // Mouse wheel → horizontal scroll
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      // Only hijack when mouse is over this element
      const delta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      el.scrollLeft += delta;
      e.preventDefault();
    };

    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, []);

  // Build flat list with brand separators
  const items: { type: "label"; brand: string }[] | { type: "image"; src: string; brand: string; globalIndex: number }[] = [];
  let globalIndex = 0;
  const allItems: ({ type: "label"; brand: string } | { type: "image"; src: string; brand: string; globalIndex: number })[] = [];

  for (const group of brands) {
    allItems.push({ type: "label", brand: group.brand });
    for (const src of group.images) {
      allItems.push({ type: "image", src, brand: group.brand, globalIndex });
      globalIndex++;
    }
  }

  const handleMouseEnterCard = useCallback(
    (e: React.MouseEvent<HTMLDivElement>, src: string, brand: string) => {
      const rect = e.currentTarget.getBoundingClientRect();
      setHoverInfo({
        src,
        brand,
        rect: { top: rect.top, left: rect.left, width: rect.width, height: rect.height },
      });
    },
    []
  );

  const handleMouseLeaveCard = useCallback(() => {
    setHoverInfo(null);
  }, []);

  return (
    <section className="w-full py-16">
      <div
        ref={scrollRef}
        onMouseEnter={() => (isHovering.current = true)}
        onMouseLeave={() => {
          isHovering.current = false;
          setHoverInfo(null);
        }}
        className="flex items-center gap-5 overflow-x-auto px-6 md:px-12 cursor-grab active:cursor-grabbing scrollbar-hide"
      >
        {allItems.map((item, i) => {
          if (item.type === "label") {
            return (
              <div
                key={`label-${item.brand}`}
                className="flex-shrink-0 flex items-center pr-2"
              >
                <span className="text-[10px] uppercase tracking-[0.3em] text-muted font-bold whitespace-nowrap [writing-mode:vertical-lr] rotate-180">
                  {item.brand}
                </span>
              </div>
            );
          }

          const rotation = getRotation(item.globalIndex);

          return (
            <div
              key={`${item.brand}-${item.globalIndex}`}
              className="flex-shrink-0"
              style={{ transform: `rotate(${rotation}deg)` }}
              onMouseEnter={(e) => handleMouseEnterCard(e, item.src, item.brand)}
              onMouseLeave={handleMouseLeaveCard}
            >
              <div className="bg-white p-1.5 pb-2 shadow-md hover:shadow-lg transition-shadow duration-200 w-[130px] md:w-[160px]">
                <div className="relative aspect-square overflow-hidden bg-neutral-50">
                  <Image
                    src={item.src}
                    alt={`${item.brand} design`}
                    fill
                    className="object-contain"
                    sizes="160px"
                  />
                </div>
                {/* Tape */}
                <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-8 h-2.5 bg-amber-100/60 rounded-sm" />
              </div>
            </div>
          );
        })}

        {/* Spacer at end for smooth looping feel */}
        <div className="flex-shrink-0 w-[100px]" />
      </div>

      {/* Floating enlarged preview — fixed position, never clipped */}
      <AnimatePresence>
        {hoverInfo && (
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.2 }}
            className="fixed z-[100] pointer-events-none"
            style={{
              top: hoverInfo.rect.top + hoverInfo.rect.height / 2 - 220,
              left: Math.min(
                Math.max(hoverInfo.rect.left + hoverInfo.rect.width / 2 - 220, 16),
                typeof window !== "undefined" ? window.innerWidth - 456 : 500
              ),
            }}
          >
            <div className="bg-white p-3 shadow-2xl rounded-sm w-[440px]">
              <div className="relative aspect-square overflow-hidden bg-neutral-50">
                <Image
                  src={hoverInfo.src}
                  alt={`${hoverInfo.brand} design enlarged`}
                  fill
                  className="object-contain"
                  sizes="440px"
                />
              </div>
              <p className="mt-2 text-xs uppercase tracking-wider text-muted text-center">
                {hoverInfo.brand}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
