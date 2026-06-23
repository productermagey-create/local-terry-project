"use server";

import { redirect } from "next/navigation";
import { checkOwner, checkVisitor, createSession } from "@/lib/auth";

export async function loginVisitor(formData: FormData) {
  const password = String(formData.get("password") ?? "");
  const from = String(formData.get("from") ?? "/");
  if (!checkVisitor(password)) {
    redirect(`/login?error=visitor&from=${encodeURIComponent(from)}`);
  }
  await createSession("visitor");
  redirect(from || "/");
}

export async function loginOwner(formData: FormData) {
  const username = String(formData.get("username") ?? "");
  const password = String(formData.get("password") ?? "");
  const from = String(formData.get("from") ?? "/admin");
  if (!checkOwner(username, password)) {
    redirect(`/login?error=owner&role=owner&from=${encodeURIComponent(from)}`);
  }
  await createSession("owner");
  redirect(from && from.startsWith("/admin") ? from : "/admin");
}
