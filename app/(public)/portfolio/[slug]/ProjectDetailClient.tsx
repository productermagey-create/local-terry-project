"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Project } from "@/data/projects";
import ImageGallery from "@/components/ImageGallery";
import PolaroidGallery from "@/components/PolaroidGallery";

interface Props {
  project: Project;
  prev: Project | null;
  next: Project | null;
}

export default function ProjectDetailClient({ project, prev, next }: Props) {
  return (
    <article className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
      {/* Back link */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <Link
          href="/portfolio"
          className="text-xs uppercase tracking-wider text-muted hover:text-foreground transition-colors"
        >
          &larr; Back to Portfolio
        </Link>
      </motion.div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mt-8 mb-12"
      >
        <p className="text-xs uppercase tracking-wider text-muted mb-2">
          {project.brand} &mdash; {project.year}
        </p>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          {project.title}
        </h1>
        <p className="text-sm text-muted mb-1">Role: {project.role}</p>
        <p className="text-lg text-muted max-w-3xl leading-relaxed mt-4">
          {project.description}
        </p>
      </motion.div>

      {/* Cover image */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="relative aspect-[21/9] bg-surface rounded-sm overflow-hidden mb-16 -mx-6 md:-mx-12 max-w-none"
      >
        <Image
          src={project.cover}
          alt={project.title}
          fill
          className={`object-cover ${project.cover.includes('tsubo-brandbook') ? 'object-top' : 'object-center'}`}
          sizes="100vw"
          priority
        />
      </motion.div>

      {/* Highlights */}
      {project.highlights.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-xs uppercase tracking-wider text-muted mb-6">
            Design Highlights
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {project.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-3 text-foreground"
              >
                <span className="mt-1.5 w-1.5 h-1.5 bg-foreground rounded-full flex-shrink-0" />
                <span className="text-sm leading-relaxed">{highlight}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      )}

      {/* Image Gallery */}
      <div className="mb-16">
        <h2 className="text-xs uppercase tracking-wider text-muted mb-6">
          Project Gallery
        </h2>
        {project.imageGroups || project.images.length > 4 ? (
          <PolaroidGallery
            images={project.images}
            imageGroups={project.imageGroups}
            title={project.title}
          />
        ) : (
          <ImageGallery images={project.images} title={project.title} />
        )}
      </div>

      {/* Prev / Next navigation */}
      <div className="border-t border-border pt-12 grid grid-cols-2 gap-8">
        <div>
          {prev && (
            <Link
              href={`/portfolio/${prev.slug}`}
              className="group block"
            >
              <p className="text-xs uppercase tracking-wider text-muted mb-1">
                &larr; Previous
              </p>
              <p className="font-bold group-hover:opacity-70 transition-opacity">
                {prev.title}
              </p>
            </Link>
          )}
        </div>
        <div className="text-right">
          {next && (
            <Link
              href={`/portfolio/${next.slug}`}
              className="group block"
            >
              <p className="text-xs uppercase tracking-wider text-muted mb-1">
                Next &rarr;
              </p>
              <p className="font-bold group-hover:opacity-70 transition-opacity">
                {next.title}
              </p>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
