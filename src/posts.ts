import type { Translate } from './content'

export type Post = {
  slug: string
  title: string
  category: 'Coding' | 'Tech' | 'EdTech'
  art: string
  intro: string
  paragraphs: string[]
  tech: string
  author: string
  published: string
  minutes: number
  snippet?: string
  video?: string
}

export function postDate(post: Post, t: Translate) {
  return new Date(post.published).toLocaleDateString(t('es-MX', 'en-US'), {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

export function posts(t: Translate): Post[] {
  return [
    {
      slug: 'ai-harness',
      title: t(
        '¿Qué es un AI harness y por qué importa a finales de 2026?',
        'What is an AI harness and why does it matter in late 2026?',
      ),
      category: 'Tech',
      art: 'reader',
      tech: 'Home Lab',
      author: t('Mario Ibarra Gómez', 'Mario Ibarra Gomez'),
      published: '2026-12-26',
      minutes: 2,
      intro: t(
        'Prueba cómo un agente detecta una factura duplicada antes de enviarla a contabilidad.',
        'See how an agent catches a duplicate invoice before it reaches accounting.',
      ),
      paragraphs: [
        t(
          'Un proveedor manda la misma factura dos veces. Cambia el nombre del PDF y en el segundo correo escribe “urgente”. El agente lee bien el folio, el proveedor y el importe en ambos documentos. ¿Qué impide que genere dos registros?',
          'A supplier emails the same invoice twice. The second email says “urgent” and the PDF has a new filename. The agent reads the invoice number, supplier and amount correctly both times. What keeps it from creating two entries?',
        ),
        t(
          'En mi Home Lab uso un orquestador para repartir tareas entre equipos de mi red. Cuando diseño un harness, empiezo por una pregunta más concreta. Si el agente solicita una acción, ¿qué evidencia necesito para autorizarla?',
          'In my Home Lab, I use an orchestrator to distribute work across machines on my network. When I design a harness, I start with a narrower question. What evidence do I need before I let the agent take a particular action?',
        ),
      ],
    },
  ]
}
