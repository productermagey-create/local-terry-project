"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { ImageGroup } from "@/data/projects";

interface PolaroidGalleryProps {
  images: string[];
  imageGroups?: ImageGroup[];
  title: string;
}

function getRotation(index: number): number {
  return ((index * 7 + 3) % 7) - 3;
}

function getOffsetY(index: number): number {
  return (((index * 11 + 5) % 5) - 2) * 2;
}

function PolaroidCard({
  src,
  index,
  title,
  onClick,
}: {
  src: string;
  index: number;
  title: string;
  onClick: () => void;
}) {
  const rotation = getRotation(index);
  const offsetY = getOffsetY(index);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: (index % 10) * 0.04 }}
      whileHover={{
        scale: 1.05,
        rotate: 0,
        zIndex: 50,
        transition: { duration: 0.2 },
      }}
      className="relative flex-shrink-0 cursor-pointer"
      style={{
        transform: `rotate(${rotation}deg) translateY(${offsetY}px)`,
      }}
      onClick={onClick}
    >
      <div className="bg-white p-2 pb-3 shadow-md hover:shadow-xl transition-shadow duration-200 w-[150px] md:w-[180px]">
        <div className="relative aspect-square overflow-hidden bg-neutral-50">
          <Image
            src={src}
            alt={`${title} - ${index + 1}`}
            fill
            className="object-contain"
            sizes="170px"
          />
        </div>
        <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-10 h-3 bg-amber-100/60 rounded-sm" />
      </div>
    </motion.div>
  );
}

/* Vertical scroll modal for PM-style groups */
function ScrollModal({
  group,
  onClose,
}: {
  group: ImageGroup;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 40 }}
        transition={{ duration: 0.3 }}
        className="relative bg-white w-full max-w-[1280px] max-h-[92vh] overflow-y-auto rounded-sm shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-border px-6 py-4 flex items-center justify-between">
          <h3 className="text-xs uppercase tracking-[0.25em] text-muted font-medium">
            {group.label}
          </h3>
          <button
            onClick={onClose}
            className="text-muted hover:text-foreground text-xl leading-none"
            aria-label="Close"
          >
            &times;
          </button>
        </div>
        {/* Vertical image list */}
        <div className="space-y-0">
          {group.images.map((src, i) => (
            <div key={src} className="relative w-full">
              <Image
                src={src}
                alt={`${group.label} - ${i + 1}`}
                width={1200}
                height={675}
                className="w-full h-auto"
                sizes="(max-width: 768px) 100vw, 1200px"
              />
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function PolaroidGallery({
  images,
  imageGroups,
  title,
}: PolaroidGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [scrollModalGroup, setScrollModalGroup] = useState<ImageGroup | null>(null);

  // Images present in the flat list but not in any group → render as overview polaroids
  const groupedSet = new Set((imageGroups ?? []).flatMap((g) => g.images));
  const overviewImages = imageGroups
    ? images.filter((src) => !groupedSet.has(src))
    : [];

  // Flatten all images for lightbox navigation: overview first, then grouped
  const allImages = imageGroups
    ? [...overviewImages, ...imageGroups.flatMap((g) => g.images)]
    : images;

  // Calculate the flat index offset for each group (after overview)
  let flatOffset = overviewImages.length;

  // Threshold: groups with more than this many images get cover+scroll treatment
  const COVER_THRESHOLD = 1;

  return (
    <>
      {imageGroups ? (
        // Grouped layout
        (() => {
          const elements: React.ReactNode[] = [];
          if (overviewImages.length > 0) {
            elements.push(
              <div key="overview" className="flex flex-wrap gap-6 justify-start">
                {overviewImages.map((src, j) => (
                  <PolaroidCard
                    key={src}
                    src={src}
                    index={j}
                    title={title}
                    onClick={() => setSelectedIndex(j)}
                  />
                ))}
              </div>
            );
          }
          let i = 0;
          while (i < imageGroups.length) {
            // Check for consecutive single-image groups → side-by-side magazine layout
            if (imageGroups[i].images.length === 1) {
              const pairStart = i;
              const paired: { group: typeof imageGroups[0]; offset: number }[] = [];
              while (i < imageGroups.length && imageGroups[i].images.length === 1) {
                paired.push({ group: imageGroups[i], offset: flatOffset });
                flatOffset += 1;
                i++;
              }
              elements.push(
                <div key={`pair-${pairStart}`} className={pairStart > 0 ? "mt-16" : ""}>
                  <div className="grid grid-cols-2 gap-4">
                    {paired.map(({ group, offset }) => (
                      <div
                        key={group.label}
                        className="relative cursor-pointer group"
                        onClick={() => setScrollModalGroup(group)}
                      >
                        <div className="relative aspect-[16/9] overflow-hidden bg-surface">
                          <Image
                            src={group.images[0]}
                            alt={group.label}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                            sizes={paired.length === 2 ? "50vw" : "33vw"}
                          />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-300 flex items-center justify-center">
                            <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-xs uppercase tracking-wider font-medium">
                              View Project
                            </span>
                          </div>
                        </div>
                        <p className="mt-3 text-xs uppercase tracking-[0.2em] text-muted font-medium">
                          {group.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            }
            // Large groups → cover image + click to open scroll modal
            else if (imageGroups[i].images.length > COVER_THRESHOLD) {
              const gi = i;
              const group = imageGroups[gi];
              const groupOffset = flatOffset;
              flatOffset += group.images.length;
              elements.push(
                <div key={group.label} className={gi > 0 ? "mt-16" : ""}>
                  <h3 className="text-xs uppercase tracking-[0.25em] text-muted mb-8 border-b border-border pb-3">
                    {group.label}
                  </h3>
                  <div
                    className="relative cursor-pointer group"
                    onClick={() => setScrollModalGroup(group)}
                  >
                    <div className="relative aspect-[16/9] overflow-hidden bg-black">
                      <Image
                        src={group.images[0]}
                        alt={group.label}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="100vw"
                      />
                      {/* Overlay hint */}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                        <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm uppercase tracking-wider font-medium">
                          View All ({group.images.length})
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
              i++;
            }
            // Normal groups → polaroid cards
            else {
              const gi = i;
              const group = imageGroups[gi];
              const groupOffset = flatOffset;
              flatOffset += group.images.length;
              elements.push(
                <div key={group.label} className={gi > 0 ? "mt-16" : ""}>
                  <h3 className="text-xs uppercase tracking-[0.25em] text-muted mb-8 border-b border-border pb-3">
                    {group.label}
                  </h3>
                  {group.images.length > 0 ? (
                    <div className="flex flex-wrap gap-6 justify-start">
                      {group.images.map((src, j) => (
                        <PolaroidCard
                          key={src}
                          src={src}
                          index={gi * 20 + j}
                          title={title}
                          onClick={() => setSelectedIndex(groupOffset + j)}
                        />
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted italic py-8">Coming soon...</p>
                  )}
                </div>
              );
              i++;
            }
          }
          return elements;
        })()
      ) : (
        // Flat layout
        <div className="flex flex-wrap gap-6 justify-start">
          {images.map((src, i) => (
            <PolaroidCard
              key={src}
              src={src}
              index={i}
              title={title}
              onClick={() => setSelectedIndex(i)}
            />
          ))}
        </div>
      )}

      {/* Single image Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
            onClick={() => setSelectedIndex(null)}
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="relative bg-white p-4 pb-6 shadow-2xl max-w-2xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-square overflow-hidden bg-neutral-50">
                <Image
                  src={allImages[selectedIndex]}
                  alt={`${title} - ${selectedIndex + 1}`}
                  fill
                  className="object-contain"
                  sizes="100vw"
                />
              </div>
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-16 h-4 bg-amber-100/60 rounded-sm" />
              <button
                onClick={() => setSelectedIndex(null)}
                className="absolute -top-10 right-0 text-white/70 hover:text-white text-2xl"
                aria-label="Close"
              >
                &times;
              </button>
              {selectedIndex > 0 && (
                <button
                  onClick={() => setSelectedIndex(selectedIndex - 1)}
                  className="absolute left-[-50px] top-1/2 -translate-y-1/2 text-white/70 hover:text-white text-4xl"
                  aria-label="Previous"
                >
                  &lsaquo;
                </button>
              )}
              {selectedIndex < allImages.length - 1 && (
                <button
                  onClick={() => setSelectedIndex(selectedIndex + 1)}
                  className="absolute right-[-50px] top-1/2 -translate-y-1/2 text-white/70 hover:text-white text-4xl"
                  aria-label="Next"
                >
                  &rsaquo;
                </button>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Vertical scroll modal for PM groups */}
      <AnimatePresence>
        {scrollModalGroup && (
          <ScrollModal
            group={scrollModalGroup}
            onClose={() => setScrollModalGroup(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
