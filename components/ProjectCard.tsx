"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  size?: "large" | "medium" | "small";
  index?: number;
}

export default function ProjectCard({
  project,
  size = "small",
  index = 0,
}: ProjectCardProps) {
  const aspectRatio = "aspect-[16/9]";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link href={`/portfolio/${project.slug}`} className="group block">
        <div className={`relative ${aspectRatio} overflow-hidden bg-surface rounded-sm`}>
          <Image
            src={project.cover}
            alt={project.title}
            fill
            className={`object-cover transition-transform duration-500 group-hover:scale-[1.02] ${project.cover.includes('cover-wide') ? 'object-left' : ''}`}
            sizes={
              size === "large"
                ? "100vw"
                : size === "medium"
                ? "(max-width: 768px) 100vw, 50vw"
                : "(max-width: 768px) 100vw, 33vw"
            }
          />
          {/* Hover overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
        </div>
        <div className="mt-4 space-y-1">
          <p className="text-xs uppercase tracking-wider text-muted">
            {project.brand} &mdash; {project.year}
          </p>
          <h3
            className={`font-bold text-foreground ${
              size === "large" ? "text-2xl" : "text-lg"
            }`}
          >
            {project.title}
          </h3>
          {size === "large" && (
            <p className="text-sm text-muted line-clamp-2 max-w-2xl">
              {project.description}
            </p>
          )}
        </div>
      </Link>
    </motion.div>
  );
}
