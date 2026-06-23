import Link from "next/link";
import { loginVisitor, loginOwner } from "./actions";

interface Props {
  searchParams: Promise<{ from?: string; role?: string; error?: string }>;
}

export default async function LoginPage({ searchParams }: Props) {
  const { from = "/", role, error } = await searchParams;
  const isOwnerMode = role === "owner";

  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-16 bg-background">
      <div className="w-full max-w-sm">
        <div className="mb-10">
          <Link href="/" className="text-sm font-bold tracking-wider">
            TERRY YANG
          </Link>
          <h1 className="mt-6 text-2xl font-bold">
            {isOwnerMode ? "Owner sign in" : "Enter the portfolio"}
          </h1>
          <p className="mt-2 text-sm text-muted">
            {isOwnerMode
              ? "Account access for the site owner."
              : "This site is private. Enter the access password to continue."}
          </p>
        </div>

        {isOwnerMode ? (
          <form action={loginOwner} className="space-y-4">
            <input type="hidden" name="from" value={from} />
            <div>
              <label className="block text-xs uppercase tracking-wider text-muted mb-1">
                Username
              </label>
              <input
                name="username"
                type="text"
                autoComplete="username"
                required
                className="w-full border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:border-foreground"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-muted mb-1">
                Password
              </label>
              <input
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="w-full border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:border-foreground"
              />
            </div>
            {error === "owner" && (
              <p className="text-xs text-red-600">Invalid username or password.</p>
            )}
            <button
              type="submit"
              className="w-full bg-foreground text-background py-2.5 text-sm uppercase tracking-wider hover:opacity-80 transition"
            >
              Sign in
            </button>
            <Link
              href={`/login?from=${encodeURIComponent(from)}`}
              className="block text-center text-xs uppercase tracking-wider text-muted hover:text-foreground"
            >
              Continue as visitor
            </Link>
          </form>
        ) : (
          <form action={loginVisitor} className="space-y-4">
            <input type="hidden" name="from" value={from} />
            <div>
              <label className="block text-xs uppercase tracking-wider text-muted mb-1">
                Access password
              </label>
              <input
                name="password"
                type="password"
                autoComplete="current-password"
                required
                autoFocus
                className="w-full border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:border-foreground"
              />
            </div>
            {error === "visitor" && (
              <p className="text-xs text-red-600">Incorrect password.</p>
            )}
            <button
              type="submit"
              className="w-full bg-foreground text-background py-2.5 text-sm uppercase tracking-wider hover:opacity-80 transition"
            >
              Enter
            </button>
            <Link
              href={`/login?role=owner&from=${encodeURIComponent(from)}`}
              className="block text-center text-xs uppercase tracking-wider text-muted hover:text-foreground"
            >
              Owner sign in
            </Link>
          </form>
        )}
      </div>
    </main>
  );
}
