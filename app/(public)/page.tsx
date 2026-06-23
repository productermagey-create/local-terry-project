"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { getFeaturedProjects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";
import BrandScrollStrip from "@/components/BrandScrollStrip";
import Link from "next/link";

export default function Home() {
  const featured = getFeaturedProjects();

  return (
    <>
      {/* Hero with background image */}
      <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
        {/* Background image */}
        <Image
          src="/images/hero/home.png"
          alt="Terry Yang running"
          fill
          className="object-cover"
          priority
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/50" />

        {/* Content */}
        <div className="relative z-10 px-6 md:px-12 max-w-7xl mx-auto w-full pt-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <p className="text-xs uppercase tracking-wider text-white/60">
              Senior Footwear Designer
            </p>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight text-white">
              Terry
              <br />
              Yang
            </h1>
            <p className="max-w-lg text-lg text-white/70 leading-relaxed">
              8+ years crafting running shoes and lifestyle footwear for brands
              like Rich Steps, TSUBO, KBXNG, XTEP, and ERKE. From concept
              sketches to mass production.
            </p>
            <div className="flex gap-4 pt-4">
              <Link
                href="/portfolio"
                className="text-sm uppercase tracking-wider border-b-2 border-white pb-1 text-white hover:opacity-70 transition-opacity"
              >
                View Portfolio
              </Link>
              <Link
                href="/about"
                className="text-sm uppercase tracking-wider text-white/60 border-b-2 border-transparent pb-1 hover:border-white/40 transition-colors"
              >
                About Me
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Brand Scroll Strip */}
      <BrandScrollStrip />

      {/* Featured Projects */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto pb-24">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-xs uppercase tracking-wider text-muted mb-12">
            Selected Work
          </h2>

          {/* Mixed grid: first item large, rest medium */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featured.length > 0 && (
              <div className="md:col-span-2">
                <ProjectCard
                  project={featured[0]}
                  size="large"
                  index={0}
                />
              </div>
            )}
            {featured.slice(1).map((project, i) => (
              <ProjectCard
                key={project.slug}
                project={project}
                size="medium"
                index={i + 1}
              />
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link
              href="/portfolio"
              className="text-sm uppercase tracking-wider border-b-2 border-foreground pb-1 hover:opacity-70 transition-opacity"
            >
              View All Projects
            </Link>
          </div>
        </motion.div>
      </section>
    </>
  );
}
