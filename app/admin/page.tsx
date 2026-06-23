import Image from "next/image";
import Link from "next/link";
import { loadProjects } from "@/lib/data";
import { addGroup, logout } from "./actions";
import GroupEditor from "./GroupEditor";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const projects = await loadProjects();

  return (
    <main className="min-h-screen bg-background">
      <header className="border-b border-border bg-background sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-wider text-muted">Owner</p>
            <h1 className="font-bold text-lg">Portfolio Admin</h1>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="text-xs uppercase tracking-wider text-muted hover:text-foreground"
            >
              View site
            </Link>
            <form action={logout}>
              <button
                type="submit"
                className="text-xs uppercase tracking-wider text-muted hover:text-foreground"
              >
                Log out
              </button>
            </form>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-10 space-y-16">
        {projects.map((project) => (
          <section key={project.slug} className="border border-border rounded-sm bg-surface/30">
            <div className="px-6 py-5 border-b border-border flex items-start justify-between gap-6">
              <div>
                <p className="text-xs uppercase tracking-wider text-muted">
                  {project.brand} &mdash; {project.year}
                </p>
                <h2 className="text-2xl font-bold mt-1">{project.title}</h2>
                <Link
                  href={`/portfolio/${project.slug}`}
                  className="inline-block mt-2 text-xs uppercase tracking-wider text-muted hover:text-foreground"
                >
                  View public page &rarr;
                </Link>
              </div>
              <div className="w-40 shrink-0">
                <p className="text-xs uppercase tracking-wider text-muted mb-2">Cover</p>
                <div className="relative aspect-[16/9] bg-neutral-100 overflow-hidden rounded-sm">
                  <Image
                    src={project.cover}
                    alt={`${project.title} cover`}
                    fill
                    className="object-cover"
                    sizes="160px"
                  />
                </div>
              </div>
            </div>

            <div className="px-6 py-6 space-y-8">
              {(project.imageGroups ?? []).map((group) => (
                <GroupEditor
                  key={group.label}
                  projectSlug={project.slug}
                  label={group.label}
                  images={group.images}
                />
              ))}

              <form action={addGroup} className="flex items-center gap-3 pt-2 border-t border-border">
                <input type="hidden" name="projectSlug" value={project.slug} />
                <input
                  name="label"
                  placeholder="New group label"
                  required
                  className="text-sm border border-border bg-background px-3 py-2 flex-1 max-w-sm focus:outline-none focus:border-foreground"
                />
                <button
                  type="submit"
                  className="text-xs uppercase tracking-wider border border-foreground px-3 py-2 hover:bg-foreground hover:text-background transition"
                >
                  Add group
                </button>
              </form>
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
