
import { ArrowUpRight, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-20">
      <section className="max-w-3xl text-center">
        <span className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-2 text-sm text-secondary-foreground">
          <Sparkles size={16} />
          The creative form experience
        </span>

        <h1 className="font-display text-5xl leading-tight sm:text-7xl">
          Not just forms.
          <span className="block italic text-primary">
            Beautiful experiences.
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-lg text-muted">
          Build elegant, interactive forms without code.
          Create experiences that feel like you.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <button className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 font-medium text-primary-foreground transition-colors hover:bg-primary-hover">
            Start building
            <ArrowUpRight size={18} />
          </button>

          <button className="rounded-full border border-border bg-surface px-7 py-4 font-medium text-foreground">
            Explore templates
          </button>
        </div>
      </section>
    </main>
  );
}
