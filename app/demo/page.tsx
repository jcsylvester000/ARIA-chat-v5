import { ChatWidget } from "@/components/ChatWidget";
import { AriaWordmark } from "@/components/Brand";
import { ThemeToggle } from "@/components/ThemeToggle";
import Link from "next/link";

/**
 * Public demo "host" page showing the floating Aria widget in context —
 * as it would appear embedded on a Grid marketing site.
 */
export default function DemoPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="flex items-center justify-between border-b border-border bg-surface px-6 py-4">
        <AriaWordmark />
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link
            href="/chat"
            className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-[color:var(--accent-contrast)] transition hover:bg-accent-hover"
          >
            Open full chat
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-20 text-center">
        <span className="inline-block rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent">
          Grid · Strategic Real Estate Intelligence
        </span>
        <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
          Meet Aria, your Grid assistant
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-muted">
          Ask about Philippine retail strategy, leasing and risk planning,
          Valenzuela City labor-market intelligence, e-commerce operations, and
          more. Try the widget in the bottom-right corner.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link
            href="/register"
            className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-[color:var(--accent-contrast)] transition hover:bg-accent-hover"
          >
            Create an account
          </Link>
          <Link
            href="/login"
            className="rounded-lg border border-border px-5 py-2.5 text-sm font-medium transition hover:bg-surface-muted"
          >
            Sign in
          </Link>
        </div>
      </main>

      <ChatWidget />
    </div>
  );
}
