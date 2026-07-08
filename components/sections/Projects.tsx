import CommentHeader from '@/components/ui/CommentHeader';
import Reveal from '@/components/ui/Reveal';
import ProjectCard from '@/components/ProjectCard';
import { projects } from '@/data/projects';

export default function Projects() {
  return (
    <section id="projects" className="py-20 sm:py-28 scroll-mt-24 bg-surface/30 border-y border-line-soft">
      <div className="container-editor">
        <Reveal>
          <CommentHeader
            index="03"
            fileName="Projects"
            title="Things I've actually built"
            description="Five projects, five different problems — from voice interfaces to file-based data systems. Each one taught me something the last one didn't."
          />
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
