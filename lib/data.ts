import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import type { Project } from "@/data/projects";

const DATA_FILE = path.join(process.cwd(), "data", "projects.json");

export async function loadProjects(): Promise<Project[]> {
  const text = await fs.readFile(DATA_FILE, "utf-8");
  return JSON.parse(text) as Project[];
}

export async function saveProjects(projects: Project[]): Promise<void> {
  await fs.writeFile(DATA_FILE, JSON.stringify(projects, null, 2), "utf-8");
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60) || "untitled";
}
