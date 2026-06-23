import data from "./projects.json";

export interface ImageGroup {
  label: string;
  images: string[];
}

export interface Project {
  slug: string;
  title: string;
  brand: string;
  category: "running" | "casual" | "planning";
  year: string;
  role: string;
  cover: string;
  images: string[];
  imageGroups?: ImageGroup[];
  description: string;
  highlights: string[];
  featured?: boolean;
}

export const categories = [
  { key: "all", label: "All" },
  { key: "running", label: "Running" },
  { key: "casual", label: "Casual & Lifestyle" },
  { key: "planning", label: "Product Planning" },
] as const;

export const projects: Project[] = data as Project[];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export function getProjectsByCategory(category: string): Project[] {
  if (category === "all") return projects;
  return projects.filter((p) => p.category === category);
}
