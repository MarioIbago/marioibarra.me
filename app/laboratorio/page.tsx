import type { Metadata } from 'next';
import { LabExperiments } from '@/components/lab-experiments';
import { Terminal } from '@/components/terminal';
import { ProjectCard } from '@/components/project-card';
import { getProject, type Project } from '@/lib/projects';

export const metadata: Metadata = {title:'Laboratorio',description:'Experimentos de Mario Ibarra con agentes, infraestructura local, modelos y herramientas.',alternates:{canonical:'/laboratorio'}};
const tools = ['notes-to-latex','economia','papermaxing'].map(getProject).filter((p): p is Project => Boolean(p));
export default function LabPage() {return <><section className="page-intro"><div className="page-container page-intro__grid"><h1>Mi laboratorio.</h1><p className="page-intro__description">Un espacio para las cosas que construyo por curiosidad: agentes, modelos, redes y herramientas.</p></div></section><section className="page-container personal-section"><div className="personal-lab-grid"><LabExperiments full/><Terminal/></div></section><section className="page-container personal-section"><div className="personal-section-head"><h2>Más experimentos</h2></div><div className="projects-grid">{tools.map(project=><ProjectCard key={project.slug} project={project}/>)}</div></section></>;}
