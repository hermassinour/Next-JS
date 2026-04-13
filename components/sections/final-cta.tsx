import Link from "next/link";
import { siteConfig } from "@/data/site";

export function FinalCta() {
  return (
    <section id="contact" className="section-block final-cta-section mobile-story-section">
      <div className="container-shell final-cta-shell">
        <div className="final-cta-glow" aria-hidden />
        <p className="eyebrow justify-center">Available for thoughtful product work</p>
        <h2 className="final-cta-title">Let&apos;s build something that feels precise, resilient, and quietly memorable.</h2>
        <p className="final-cta-copy">
          Open to architecture-heavy product teams, premium UX execution, and engineering work where clarity matters as much as
          scale.
        </p>

        <div className="final-cta-links">
          <Link href="/contact" className="focus-ring final-cta-link" data-cursor="interactive" data-touch-target="true">
            Contact
          </Link>
          <Link href={siteConfig.socials.linkedin} target="_blank" className="focus-ring final-cta-link" data-cursor="interactive" data-touch-target="true">
            LinkedIn
          </Link>
          <Link href={siteConfig.socials.github} target="_blank" className="focus-ring final-cta-link" data-cursor="interactive" data-touch-target="true">
            GitHub
          </Link>
        </div>
      </div>
    </section>
  );
}
