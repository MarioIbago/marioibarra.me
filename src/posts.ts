import type { Translate } from './content'

export type Post = {
  slug: string
  title: string
  category: 'Coding' | 'Tech' | 'EdTech'
  art: string
  intro: string
  paragraphs: string[]
  tech: string
  snippet?: string
  video?: string
}

export function posts(t: Translate): Post[] {
  return [
    {
      slug: 'ai-harness',
      title: t('¿Qué es un AI harness?', 'What is an agent harness?'),
      category: 'Tech',
      art: 'reader',
      tech: 'Home Lab',
      intro: t(
        '¿Cómo detecto que un agente se equivocó al resolver una ecuación? Así conecto modelos, herramientas y verificaciones en mi red local.',
        'How do I catch an agent solving an equation incorrectly? Here’s how I connect models, tools and verification in my local network.',
      ),
      paragraphs: [
        t(
          'Le pido a un agente que prepare un ejercicio para una tutoría. Me entrega la ecuación 2x + 3 = 11 y propone que x vale 7. La explicación suena convincente. Con una sola sustitución puedo ver el problema.',
          'Suppose I ask an agent for a tutoring exercise. It gives me 2x + 3 = 11 and suggests that x is 7. The explanation sounds plausible. A single substitution exposes the error.',
        ),
        t(
          'En mi Home Lab construí un orquestador que distribuye tareas entre agentes y conecta herramientas de distintos equipos. Para explicar cómo funciona, voy a usar esa ecuación como ejemplo.',
          'I built a local orchestrator that distributes work across agents and connects tools running on different machines. I’ll use that equation to illustrate how the pieces fit together.',
        ),
      ],
    },
  ]
}
