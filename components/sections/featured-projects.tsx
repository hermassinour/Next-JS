import { projects } from "@/data/projects";
import { SceneReveal } from "@/motion/scene-reveal";
import { CinematicProjectCard } from "@/components/ui/cinematic-project-card";

export function FeaturedProjects() {
  const featuredProjects = projects.slice(0, 3);

  return (
    <section id="projects" className="mobile-story-section">
      <SceneReveal
        className="container-shell section-block featured-projects-section"
        variant="textMaskReveal"
        targetSelector="[data-reveal]"
        depthSelector="[data-depth]"
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-4">
            <p className="eyebrow" data-reveal>
              Selected work
            </p>
            <h2 className="section-title max-w-3xl" data-reveal>
              Project breakdowns told like product stories, not documentation.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-muted md:text-right" data-reveal>
            A small selection of systems where reliability, taste, and product thinking had to work together under real production pressure.
          </p>
        </div>

        <div className="mt-16 grid gap-10">
          {featuredProjects.map((project) => (
            <div key={project.slug} data-reveal data-depth>
              <CinematicProjectCard project={project} href={`/projects/${project.slug}`} />
            </div>
          ))}
        </div>
      </SceneReveal>
    </section>
  );
}
