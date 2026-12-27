import type { Project } from '@/lib/projects';
import { Icon, type IconName } from '@/components/icon';

export const screenshots: Record<string, {src:string;alt:string; caption:string}[]> = {
  papermaxing:[{src:'/projects/paper-main.webp',alt:'Captura de PaperMaxing ejecutado localmente desde la rama main',caption:'Versión main ejecutada localmente'}],
  cuantly:[{src:'/projects/cuantly-live.webp',alt:'Captura actual de la página pública de Cuantly',caption:'Sitio público'}],
  billqo:[{src:'/projects/billqo-live.webp',alt:'Captura actual de la página pública de Billqo',caption:'Sitio público'}],
  'question-maxxing':[{src:'/projects/question-guest.webp',alt:'Pantalla de inicio del modo invitado de QuestionMaxxing',caption:'Modo invitado'},{src:'/projects/question-live.webp',alt:'Pantalla pública de acceso de QuestionMaxxing',caption:'Acceso'}],
  jarnes:[{src:'/projects/jarnes-live.webp',alt:'Captura actual del sitio de Jarnes',caption:'Sitio público'}],
};
const flows: Record<string, {icons:IconName[];labels:string[]}> = {
  'papermaxing':{icons:['document','search','spark'],labels:['Paper','Contexto','Respuesta']},
  'question-maxxing':{icons:['document','layers','spark'],labels:['Material','Práctica','Tutor IA']},
  'medical-ai-rag':{icons:['document','database','search'],labels:['Documentos','RAG','Fuentes']},
  economia:{icons:['database','spark','layers'],labels:['Concepto','Tutor','Gráfica']},
  'notes-to-latex':{icons:['document','spark','code'],labels:['Foto','Visión','LaTeX']},
};
export function ProjectVisual({ project }: {project: Pick<Project,'slug'|'visualLabel'>}) {
  const screenshot = screenshots[project.slug]?.[0];
  if(screenshot) return <div className={'project-visual project-visual--'+project.slug+' project-visual--screenshot'}><img src={screenshot.src} width="1200" height="824" alt={screenshot.alt} loading="lazy"/></div>;
  const flow=flows[project.slug] ?? {icons:['code','layers','spark'] as IconName[],labels:['Entrada','Proceso','Salida']};
  return <div className={'project-visual project-visual--'+project.slug+' project-visual--flow'}><div className="flow-nodes">{flow.labels.map((label,i)=><div className="flow-node" key={label}><span><Icon name={flow.icons[i]} size={29}/></span><strong>{label}</strong></div>)}</div><span className="project-visual__caption">Diagrama conceptual</span></div>;
}
