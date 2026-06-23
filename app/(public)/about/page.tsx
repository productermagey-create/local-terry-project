"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Timeline from "@/components/Timeline";
import BrandPolaroidWall from "@/components/BrandPolaroidWall";

const skills = [
  "Footwear Design",
  "Running Shoes",
  "Casual & Lifestyle",
  "Product Planning",
  "Material R&D",
  "Color Story Development",
  "Trend Research",
  "Sample Prototyping",
  "Mass Production Follow-up",
  "3D Rendering",
  "Adobe Creative Suite",
  "Rhino / KeyShot",
];

export default function AboutPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative w-full h-[70vh] min-h-[400px] bg-surface overflow-hidden">
        {/* Background placeholder — replace src with your real hero image */}
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-200 to-neutral-300" />
        {/* Uncomment below and replace with your image:
        <Image
          src="/images/about-hero.jpg"
          alt="Terry Yang"
          fill
          className="object-cover"
          priority
        />
        */}
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/30" />
        {/* Centered name */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="absolute inset-0 flex flex-col items-center justify-center text-white"
        >
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight">
            Terry Yang
          </h1>
          <p className="mt-4 text-sm md:text-base uppercase tracking-[0.3em] text-white/70">
            Footwear Designer
          </p>
        </motion.div>
      </section>

      {/* Brand Polaroid Wall */}
      <BrandPolaroidWall />

      {/* Content */}
      <section className="pb-24 px-6 md:px-12 max-w-7xl mx-auto">
      {/* Intro */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24"
      >
        <div>
          <h2 className="text-2xl md:text-3xl font-bold mb-6">About Me</h2>
          <p className="text-lg text-muted leading-relaxed mb-4">
            Senior Footwear Designer with 8+ years of experience across
            leading Chinese sportswear and lifestyle brands. Specialized in
            running shoe design with a deep understanding of both performance
            engineering and aesthetic innovation.
          </p>
          <p className="text-lg text-muted leading-relaxed mb-4">
            My career spans the full product lifecycle &mdash; from market
            research and trend analysis through concept sketching, material
            selection, prototyping, and mass production coordination.
          </p>
          <p className="text-lg text-muted leading-relaxed">
            Beyond the studio, I&apos;m an avid marathon runner (Full Marathon PB:
            3:46, Half-Marathon PB: 1:37), which gives me a first-hand
            understanding of what runners truly need from their footwear.
          </p>
        </div>
        <div className="flex items-start justify-center">
          <div className="w-full max-w-sm aspect-[3/4] bg-surface rounded-sm overflow-hidden relative">
            <Image
              src="/images/hero/terry.png"
              alt="Terry Yang"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 384px"
            />
          </div>
        </div>
      </motion.div>

      {/* Skills */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-24"
      >
        <h2 className="text-xs uppercase tracking-wider text-muted mb-8">
          Core Skills
        </h2>
        <div className="flex flex-wrap gap-3">
          {skills.map((skill) => (
            <span
              key={skill}
              className="text-sm px-4 py-2 border border-border rounded-full text-foreground hover:bg-surface transition-colors"
            >
              {skill}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Education */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-24"
      >
        <h2 className="text-xs uppercase tracking-wider text-muted mb-8">
          Education
        </h2>
        <div>
          <h3 className="text-lg font-bold">
            Wuhan East Lake University
          </h3>
          <p className="text-sm text-muted">
            Bachelor of Product Design &mdash; 2013 - 2017
          </p>
        </div>
      </motion.div>

      {/* Career Timeline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-xs uppercase tracking-wider text-muted mb-12">
          Career Journey
        </h2>
        <Timeline />
      </motion.div>
    </section>
    </>
  );
}
