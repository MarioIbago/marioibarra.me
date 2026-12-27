import Link from 'next/link';
import type { Project } from '@/lib/projects';
import { ProjectVisual } from '@/components/project-visual';
import { Icon } from '@/components/icon';

export function ProjectCard({ project }: { project: Project }) {
  return <article className={'project-card project-card--'+project.slug}>
    <Link className="project-card__visual-link" href={'/proyectos/'+project.slug} aria-label={'Conocer '+project.name}><ProjectVisual project={project}/></Link>
    <div className="project-card__body">
      <div className="project-card__heading"><div><p className="project-card__category">{project.category}</p><h3><Link href={'/proyectos/'+project.slug}>{project.name}</Link></h3></div><Link href={'/proyectos/'+project.slug} className="project-open" aria-label={'Detalles de '+project.name}><Icon name="arrow" size={20}/></Link></div>
      <p className="project-card__summary">{project.short}</p>
      <div className="tech-tags">{project.stack.slice(0,4).map(item=><span key={item}>{item}</span>)}</div>
      {(project.demoUrl || project.sourceUrl) && <div className="project-card__links">{project.demoUrl && <a className="text-link" href={project.demoUrl} target="_blank" rel="noreferrer">Visitar ↗</a>}{project.sourceUrl && <a className="text-link text-link--quiet" href={project.sourceUrl} target="_blank" rel="noreferrer">Código ↗</a>}</div>}
    </div>
  </article>;
}
