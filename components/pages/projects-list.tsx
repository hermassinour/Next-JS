import { projects } from "@/data/projects";
import { SceneReveal } from "@/motion/scene-reveal";
import { CinematicProjectCard } from "@/components/ui/cinematic-project-card";

export function ProjectsList() {
  return (
    <SceneReveal
      className="mt-12 grid gap-6"
      variant="textMaskReveal"
      targetSelector="[data-reveal]"
      depthSelector="[data-depth]"
    >
      {projects.map((project) => (
        <div key={project.slug} data-reveal data-depth>
          <CinematicProjectCard project={project} href={`/projects/${project.slug}`} />
        </div>
      ))}
    </SceneReveal>
  );
}
