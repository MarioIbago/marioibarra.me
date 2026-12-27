import Link from 'next/link';
import { Icon } from '@/components/icon';
import { ProjectCard } from '@/components/project-card';
import { LabExperiments } from '@/components/lab-experiments';
import { Terminal } from '@/components/terminal';
import { getProject, type Project } from '@/lib/projects';
import { contactEmail } from '@/lib/site';

const featured = ['cuantly', 'billqo', 'jarnes', 'question-maxxing', 'medical-ai-rag', 'papermaxing'].map(getProject).filter((p): p is Project => Boolean(p));

export default function HomePage() {
  return <>
    <section className="personal-hero page-container" aria-labelledby="home-title">
      <div className="personal-hero__copy">
        <h1 id="home-title">Hola, soy Mario.<br/><span>Aprendo, construyo<br className="desktop-break"/> y comparto.</span></h1>
        <p>Estudio Economía en la UDEM y construyo software con IA, datos y curiosidad. Aquí comparto mis proyectos y lo que voy aprendiendo.</p>
        <div className="personal-hero__actions"><Link className="button" href="/proyectos">Mis proyectos <Icon name="arrow" size={18}/></Link><Link className="button button--outline" href="/sobre-mi">Sobre mí</Link></div>
      </div>
      <div className="personal-hero__art"><img src="/art/workstation.webp" width="1200" height="900" alt="Computadora retro de escritorio, teclado, disquetes y café en una ilustración 3D" fetchPriority="high"/></div>
    </section>
    <div className="page-container proof-strip" aria-label="Impacto de mis proyectos">
      <div><strong>120+</strong><span>Usuarios en Cuantly</span></div><div><strong>10k+</strong><span>Impresiones en mis sitios</span></div><p>Cifras aproximadas de mis proyectos.</p>
    </div>
    <section className="personal-section page-container" aria-labelledby="projects-title">
      <div className="personal-section-head"><div><h2 id="projects-title">Proyectos seleccionados</h2><p>Ideas que se convierten en productos reales.</p></div><Link className="text-link" href="/proyectos">Todos los proyectos <Icon name="arrow" size={17}/></Link></div>
      <div className="projects-grid projects-grid--home">{featured.map(project => <ProjectCard key={project.slug} project={project}/>)}</div>
    </section>
    <section className="personal-section page-container" aria-labelledby="lab-title">
      <div className="personal-section-head"><div><h2 id="lab-title">Mi laboratorio</h2><p>Un espacio para experimentar con IA, software y sistemas.</p></div><Link className="text-link" href="/laboratorio">Explorar el lab <Icon name="arrow" size={17}/></Link></div>
      <div className="personal-lab-grid"><LabExperiments/><Terminal/></div>
    </section>
    <section className="personal-section page-container" aria-labelledby="stack-title">
      <div className="personal-section-head"><div><h2 id="stack-title">Tech stack</h2><p>Las herramientas que uso para construir.</p></div><Link className="text-link" href="/sobre-mi#stack">Más sobre mi enfoque <Icon name="arrow" size={17}/></Link></div>
      <div className="personal-stack">
        <div><span className="stack-icon"><img src="/art/code.webp" width="48" height="48" alt="" loading="lazy"/></span><h3>Frontend & backend</h3><p>React, TypeScript, Next.js, Vite, Node.js</p></div>
        <div><span className="stack-icon"><img src="/art/database.webp" width="48" height="48" alt="" loading="lazy"/></span><h3>IA & data</h3><p>Python, SQL, RAG, Pinecone, LLMs</p></div>
        <div><span className="stack-icon"><img src="/art/cloud.webp" width="48" height="48" alt="" loading="lazy"/></span><h3>Infrastructure</h3><p>Firebase, Vercel, Cloudflare, redes y GitHub</p></div>
      </div>
    </section>
    <section className="personal-section page-container" aria-labelledby="notes-title">
      <div className="personal-section-head"><div><h2 id="notes-title">Notas y recursos</h2><p>Aprendizajes, tips, experimentos y código para compartir.</p></div><Link className="text-link" href="/notas">Ver notas <Icon name="arrow" size={17}/></Link></div>
      <div className="personal-notes"><span className="experiment-icon"><Icon name="document" size={25}/></span><div><strong>Todavía no hay publicaciones.</strong><p>Por ahora, explora los proyectos y sus repositorios disponibles.</p></div><Link href="/proyectos" className="text-link">Explorar <Icon name="arrow" size={18}/></Link></div>
    </section>
    <section className="page-container personal-contact" id="contacto"><div><h2>¿Construimos algo?</h2><p>Colaboraciones, soluciones a la medida y conversaciones sobre tecnología.</p></div><a className="button" href={'mailto:'+contactEmail}><Icon name="mail" size={18}/>{contactEmail}</a></section>
  </>;
}
