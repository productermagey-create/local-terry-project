"use server";

import { promises as fs } from "node:fs";
import path from "node:path";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { readSession, clearSession } from "@/lib/auth";
import { loadProjects, saveProjects, slugify } from "@/lib/data";

async function requireOwner() {
  const role = await readSession();
  if (role !== "owner") {
    throw new Error("Forbidden");
  }
}

function publicPathFor(projectSlug: string, groupLabel: string, filename: string) {
  const groupSlug = slugify(groupLabel);
  return `/images/uploads/${projectSlug}/${groupSlug}/${filename}`;
}

function diskPathFor(publicPath: string) {
  return path.join(process.cwd(), "public", publicPath.replace(/^\/+/, ""));
}

function refresh() {
  revalidatePath("/admin");
  revalidatePath("/");
  revalidatePath("/portfolio");
  revalidatePath("/portfolio/[slug]", "page");
}

export async function uploadImage(formData: FormData) {
  await requireOwner();
  const projectSlug = String(formData.get("projectSlug") ?? "");
  const groupLabel = String(formData.get("groupLabel") ?? "");
  const file = formData.get("file") as File | null;
  if (!projectSlug || !groupLabel || !file || file.size === 0) {
    throw new Error("Missing data");
  }

  const projects = await loadProjects();
  const project = projects.find((p) => p.slug === projectSlug);
  if (!project) throw new Error("Project not found");
  if (!project.imageGroups) project.imageGroups = [];
  const group = project.imageGroups.find((g) => g.label === groupLabel);
  if (!group) throw new Error("Group not found");

  const ext = path.extname(file.name).toLowerCase() || ".jpg";
  const safeExt = [".jpg", ".jpeg", ".png", ".webp", ".gif"].includes(ext) ? ext : ".jpg";
  const filename = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}${safeExt}`;
  const publicPath = publicPathFor(projectSlug, groupLabel, filename);
  const disk = diskPathFor(publicPath);

  await fs.mkdir(path.dirname(disk), { recursive: true });
  const buf = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(disk, buf);

  group.images.push(publicPath);
  project.images = (project.imageGroups ?? []).flatMap((g) => g.images);
  await saveProjects(projects);
  refresh();
}

export async function removeImage(formData: FormData) {
  await requireOwner();
  const projectSlug = String(formData.get("projectSlug") ?? "");
  const groupLabel = String(formData.get("groupLabel") ?? "");
  const imagePath = String(formData.get("imagePath") ?? "");
  if (!projectSlug || !groupLabel || !imagePath) throw new Error("Missing data");

  const projects = await loadProjects();
  const project = projects.find((p) => p.slug === projectSlug);
  if (!project || !project.imageGroups) return;
  const group = project.imageGroups.find((g) => g.label === groupLabel);
  if (!group) return;

  group.images = group.images.filter((p) => p !== imagePath);
  project.images = (project.imageGroups ?? []).flatMap((g) => g.images);

  if (imagePath.startsWith("/images/uploads/")) {
    try {
      await fs.unlink(diskPathFor(imagePath));
    } catch {
      // ignore
    }
  }
  await saveProjects(projects);
  refresh();
}

export async function reorderImages(
  projectSlug: string,
  groupLabel: string,
  orderedImagePaths: string[]
) {
  await requireOwner();
  if (!projectSlug || !groupLabel || !Array.isArray(orderedImagePaths)) {
    throw new Error("Missing data");
  }
  const projects = await loadProjects();
  const project = projects.find((p) => p.slug === projectSlug);
  if (!project || !project.imageGroups) return;
  const group = project.imageGroups.find((g) => g.label === groupLabel);
  if (!group) return;

  const set = new Set(group.images);
  const next = orderedImagePaths.filter((p) => set.has(p));
  for (const p of group.images) if (!next.includes(p)) next.push(p);
  group.images = next;
  project.images = (project.imageGroups ?? []).flatMap((g) => g.images);
  await saveProjects(projects);
  refresh();
}

export async function uploadImageDirect(formData: FormData): Promise<string> {
  await requireOwner();
  const projectSlug = String(formData.get("projectSlug") ?? "");
  const groupLabel = String(formData.get("groupLabel") ?? "");
  const file = formData.get("file") as File | null;
  if (!projectSlug || !groupLabel || !file || file.size === 0) {
    throw new Error("Missing data");
  }
  const projects = await loadProjects();
  const project = projects.find((p) => p.slug === projectSlug);
  if (!project) throw new Error("Project not found");
  if (!project.imageGroups) project.imageGroups = [];
  const group = project.imageGroups.find((g) => g.label === groupLabel);
  if (!group) throw new Error("Group not found");

  const ext = (path.extname(file.name).toLowerCase() || ".jpg").trim();
  const safeExt = [".jpg", ".jpeg", ".png", ".webp", ".gif"].includes(ext) ? ext : ".jpg";
  const saved = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}${safeExt}`;
  const publicPath = publicPathFor(projectSlug, groupLabel, saved);
  const disk = diskPathFor(publicPath);
  await fs.mkdir(path.dirname(disk), { recursive: true });
  await fs.writeFile(disk, Buffer.from(await file.arrayBuffer()));

  group.images.push(publicPath);
  project.images = (project.imageGroups ?? []).flatMap((g) => g.images);
  await saveProjects(projects);
  refresh();
  return publicPath;
}

export async function moveImage(formData: FormData) {
  await requireOwner();
  const projectSlug = String(formData.get("projectSlug") ?? "");
  const groupLabel = String(formData.get("groupLabel") ?? "");
  const imagePath = String(formData.get("imagePath") ?? "");
  const dir = String(formData.get("direction") ?? "up");
  if (!projectSlug || !groupLabel || !imagePath) throw new Error("Missing data");

  const projects = await loadProjects();
  const project = projects.find((p) => p.slug === projectSlug);
  if (!project || !project.imageGroups) return;
  const group = project.imageGroups.find((g) => g.label === groupLabel);
  if (!group) return;
  const i = group.images.indexOf(imagePath);
  if (i < 0) return;
  const j = dir === "up" ? i - 1 : i + 1;
  if (j < 0 || j >= group.images.length) return;
  [group.images[i], group.images[j]] = [group.images[j], group.images[i]];
  project.images = (project.imageGroups ?? []).flatMap((g) => g.images);
  await saveProjects(projects);
  refresh();
}

export async function setCover(formData: FormData) {
  await requireOwner();
  const projectSlug = String(formData.get("projectSlug") ?? "");
  const imagePath = String(formData.get("imagePath") ?? "");
  if (!projectSlug || !imagePath) throw new Error("Missing data");

  const projects = await loadProjects();
  const project = projects.find((p) => p.slug === projectSlug);
  if (!project) return;
  project.cover = imagePath;
  await saveProjects(projects);
  refresh();
}

export async function addGroup(formData: FormData) {
  await requireOwner();
  const projectSlug = String(formData.get("projectSlug") ?? "");
  const label = String(formData.get("label") ?? "").trim();
  if (!projectSlug || !label) throw new Error("Missing data");

  const projects = await loadProjects();
  const project = projects.find((p) => p.slug === projectSlug);
  if (!project) return;
  if (!project.imageGroups) project.imageGroups = [];
  if (project.imageGroups.some((g) => g.label === label)) return;
  project.imageGroups.push({ label, images: [] });
  await saveProjects(projects);
  refresh();
}

export async function renameGroup(formData: FormData) {
  await requireOwner();
  const projectSlug = String(formData.get("projectSlug") ?? "");
  const oldLabel = String(formData.get("oldLabel") ?? "");
  const newLabel = String(formData.get("newLabel") ?? "").trim();
  if (!projectSlug || !oldLabel || !newLabel) throw new Error("Missing data");

  const projects = await loadProjects();
  const project = projects.find((p) => p.slug === projectSlug);
  if (!project || !project.imageGroups) return;
  const group = project.imageGroups.find((g) => g.label === oldLabel);
  if (!group) return;
  group.label = newLabel;
  await saveProjects(projects);
  refresh();
}

export async function removeGroup(formData: FormData) {
  await requireOwner();
  const projectSlug = String(formData.get("projectSlug") ?? "");
  const groupLabel = String(formData.get("groupLabel") ?? "");
  if (!projectSlug || !groupLabel) throw new Error("Missing data");

  const projects = await loadProjects();
  const project = projects.find((p) => p.slug === projectSlug);
  if (!project || !project.imageGroups) return;
  project.imageGroups = project.imageGroups.filter((g) => g.label !== groupLabel);
  project.images = (project.imageGroups ?? []).flatMap((g) => g.images);
  await saveProjects(projects);
  refresh();
}

export async function logout() {
  await clearSession();
  redirect("/login");
}
