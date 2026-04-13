import { ButtonLink } from "@/components/ui/button-link";
import { TransitionLink } from "@/motion/transition-link";

export default function NotFound() {
  return (
    <main className="container-shell flex min-h-screen flex-col items-start justify-center py-32">
      <p className="eyebrow">404</p>
      <h1 className="mt-6 max-w-3xl font-sans text-[clamp(3.5rem,10vw,7rem)] leading-[0.9] tracking-[-0.08em] text-white">
        This route does not exist in the portfolio.
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
        The page may have moved, the locale may be wrong, or the slug is no longer available.
      </p>
      <div className="mt-10 flex gap-4">
        <ButtonLink href="/en">Return home</ButtonLink>
        <TransitionLink
          href="/en/projects"
          className="focus-ring inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-sm uppercase tracking-[0.12em] text-white"
        >
          Browse projects
        </TransitionLink>
      </div>
    </main>
  );
}
