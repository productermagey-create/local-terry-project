"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects, getProjectsByCategory } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";
import FilterTabs from "@/components/FilterTabs";

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const filtered = getProjectsByCategory(activeCategory);

  return (
    <section className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Portfolio</h1>
        <p className="text-muted text-lg mb-12 max-w-2xl">
          A curated selection of footwear design projects spanning running
          performance, casual lifestyle, and product planning.
        </p>

        <FilterTabs
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
      </motion.div>

      {/* Mixed grid layout */}
      <div className="mt-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {filtered.map((project, i) => {
              // First project gets large card (full width)
              // Rest alternate between medium and small
              const isFirst = i === 0;
              const size = isFirst ? "large" : "small";
              const colSpan = isFirst ? "md:col-span-3" : "";

              return (
                <div key={project.slug} className={colSpan}>
                  <ProjectCard project={project} size={size} index={i} />
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
