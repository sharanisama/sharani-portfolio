import Link from "next/link";
import type { Project } from "@/content/site";
import { ProjectVisual } from "./ProjectVisual";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.slug}`} prefetch={false} className="project-card" aria-label={`Read case study: ${project.title}`}>
      <ProjectVisual type={project.accent} />
      <div className="project-copy"><span className="badge">{project.category}</span><h3>{project.title}</h3><p>{project.short}</p><div className="pills">{project.technologies.slice(0,4).map(t=><span key={t}>{t}</span>)}</div></div>
    </Link>
  );
}
