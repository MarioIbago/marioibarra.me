import Link from 'next/link';
import { Icon, type IconName } from '@/components/icon';

export const experiments: { id: string; title: string; description: string; detail: string; icon: IconName; stack: string[] }[] = [
  {id:'home-lab',title:'Home Lab · AI harness',description:'Infraestructura local, agentes y herramientas conectadas.',detail:'Un entorno personal para coordinar agentes multidisciplinarios, proyectos, servicios y flujos de trabajo. Exploro redes privadas, automatización, ejecución local y recuperación de contexto, sin publicar configuraciones privadas.',icon:'server',stack:['Python','Node.js','CLI','Networking','Agents']},
  {id:'fine-tuning',title:'Local fine-tuning',description:'Mi propio experimento ajustando un modelo de IA en local.',detail:'Experimenté con el ajuste de un modelo de lenguaje en mi equipo. Me interesa entender el entrenamiento, la evaluación y los límites de ejecutar modelos sin depender siempre de servicios externos.',icon:'layers',stack:['Python','LLMs','Fine-tuning','Local inference']},
  {id:'seo',title:'SEO + AI search',description:'Sitios web preparados para búsquedas y motores de respuesta.',detail:'Exploro sitios con contenido y metadatos dinámicos, datos estructurados y arquitectura orientada a facilitar el descubrimiento en buscadores y sistemas de respuesta con IA.',icon:'search',stack:['Next.js','TypeScript','SEO','Structured data']},
];

export function LabExperiments({ full = false }: {full?: boolean}) {
  return <div className={full ? 'lab-experiments lab-experiments--full' : 'lab-experiments'}>
    {experiments.map(item => full ? <article className="experiment-row" key={item.id} id={item.id}><span className="experiment-icon"><img src={'/art/'+(item.icon === 'layers' ? 'chip' : item.icon)+'.webp'} width="64" height="64" alt="" loading="lazy"/></span><div><h2>{item.title}</h2><p>{item.detail}</p><div className="tech-tags">{item.stack.map(tag => <span key={tag}>{tag}</span>)}</div></div></article> : <Link className="experiment-row" href={'/laboratorio#'+item.id} key={item.id}><span className="experiment-icon"><img src={'/art/'+(item.icon === 'layers' ? 'chip' : item.icon)+'.webp'} width="64" height="64" alt="" loading="lazy"/></span><div><h3>{item.title}</h3><p>{item.description}</p></div><Icon name="arrow" size={20}/></Link>)}
  </div>;
}
