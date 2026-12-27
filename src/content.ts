export type Translate = (es: string, en: string) => string
export const mail = 'mario.ibarra@jarnes.mx'
export const two = (n: number) => String(n).padStart(2, '0')
export { posts, type Post } from './posts'
export const linkedin = 'https://www.linkedin.com/in/marioibarrag/'
export const designs = [
  'Bit+',
  'Split',
  'Orbit',
  'Desk',
  'Notas',
  'Stack',
  'Dev',
  'Pop',
  'Aura',
  'Canvas+',
]
export const copy = (t: Translate) => ({
  intro: t('Desarrollo soluciones impulsadas por IA.', 'I build AI-powered solutions.'),
  projects: t('Proyectos', 'Projects'),
  lab: 'Lab',
  notes: t('Blog y código', 'Blog & code'),
  bio: t('Sobre mí', 'About'),
  contact: t('Contacto', 'Contact'),
  talk: t('Hablemos', 'Let’s talk'),
  see: t('Ver proyectos', 'View projects'),
  explore: t('Explorar el lab', 'Explore the lab'),
  service: t('Servicios', 'Services'),
  open: t('Ver proyecto', 'View project'),
  workCount: t('usuarios de Cuantly', 'Cuantly users'),
  impressions: t('impresiones en mis sitios web', 'impressions across my websites'),
  label: t('Aplicaciones', 'Apps'),
  close: t('Cerrar', 'Close'),
  steps: [
    {
      name: t('IA para equipos', 'AI for teams'),
      body: t(
        'En Jarnes trabajo con pymes de manufactura y servicios. Revisamos cómo usan sus datos, elegimos una tarea repetitiva y capacito al equipo para resolverla con IA.',
        'At Jarnes, I work with small and midsize manufacturers and service companies. We look at how they use data, pick a recurring task and train the team to handle it with AI.',
      ),
    },
    {
      name: t('Pipelines a la medida', 'Custom pipelines'),
      body: t(
        'Creo sistemas de automatización que conectan tus apps. Por ejemplo, una solicitud que llega por correo puede convertirse en un borrador de cotización listo para revisar.',
        'I build automation systems that connect your apps. For example, an email inquiry can become a draft quote ready for your team to review.',
      ),
    },
    {
      name: t('Web y SEO dinámico', 'Web and dynamic SEO'),
      body: t(
        'Desarrollo sitios que actualizan títulos, descripciones y datos estructurados cuando cambia tu catálogo. Uso IA para preparar borradores que tu equipo puede revisar.',
        'I build sites that update titles, descriptions and structured data as your catalog changes. I use AI to prepare drafts that your team can review.',
      ),
    },
  ],
  experiments: [
    {
      name: 'AI harness',
      body: t(
        'Construí un orquestador local que reparte tareas entre agentes, recupera contexto de mis archivos y conecta herramientas de distintos equipos de mi red.',
        'I built a local orchestrator that assigns tasks to agents, retrieves context from files and connects tools on different machines across my network.',
      ),
    },
    {
      name: 'Cuantly · Fine-tuning',
      body: t(
        'Hice fine-tuning de mi propio modelo local de matemáticas, Cuantly. Lo probé con problemas del AIME de 2024 y 2025.',
        'I fine-tuned Cuantly, my own local math model, and tested it on problems from the 2024 and 2025 AIME.',
      ),
    },
  ],
})
export const portfolio = (t: Translate) => [
  {
    id: 'cuantly',
    name: 'Cuantly',
    kind: t('Educación', 'Education'),
    color: '#dce2ff',
    lead: t(
      'Más de 120 personas practican matemáticas con ejercicios que se adaptan a sus errores.',
      'Over 120 people practice math with exercises that adapt to their mistakes.',
    ),
    body: t(
      'Si alguien se equivoca al despejar una ecuación, Cuantly le explica en qué paso se perdió y le propone otro ejercicio de esa habilidad. El docente puede ver qué le cuesta más al grupo y decidir qué repasar en clase.',
      'When a student gets stuck solving an equation, Cuantly explains the missed step and suggests another problem targeting that skill. Teachers can see where the class struggles and decide what to review.',
    ),
    tech: ['TypeScript', 'React', 'Firebase', 'Vercel'],
    url: 'https://www.cuantly.com/',
    order: [1, 2, 3],
    shots: t(
      'Portada|Corrección paso a paso|Vista docente',
      'Home|Step-by-step feedback|Teacher view',
    ),
  },
  {
    id: 'billqo',
    name: 'Billqo',
    kind: t('Finanzas', 'Finance'),
    color: '#c8f4e1',
    lead: t(
      'Una foto de un ticket se convierte en un gasto en tu propia hoja de cálculo.',
      'A photo of a receipt becomes an expense in your own spreadsheet.',
    ),
    body: t(
      'Creé Billqo para registrar movimientos y consultar presupuestos sin mantener dos sistemas a la vez. La app lee los datos del ticket con IA y muestra cómo cambian tus gastos por categoría. Tú conservas la hoja en Google Drive.',
      'I built Billqo to track transactions and budgets without maintaining two systems at once. AI reads receipt data and the app shows how spending changes by category. You keep the spreadsheet in your Google Drive.',
    ),
    tech: ['Google Sheets', 'OAuth 2.0', 'Firebase', 'TypeScript'],
    url: 'https://billqo.vercel.app/',
    order: [2, 1, 3],
    shots: t(
      'Análisis de gastos|Panel con datos de ejemplo|Presupuestos',
      'Spending insights|Sample dashboard|Budgets',
    ),
  },
  {
    id: 'jarnes',
    name: 'Jarnes',
    kind: t('IA para empresas', 'AI for business'),
    color: '#c9e3ff',
    lead: t(
      'Ayudo a equipos de manufactura y servicios a usar IA en su trabajo diario.',
      'I help manufacturing and service teams use AI in their daily work.',
    ),
    body: t(
      'En Jarnes, empezamos por observar una tarea real y detectar dónde se repite el trabajo. Organizamos los datos, integramos la solución y enseñamos al equipo a mantenerla. La meta es atender el mismo volumen de trabajo con menos pasos y sin aumentar recursos.',
      'At Jarnes, we start with a real task and look for duplicated work. We organize the data, integrate a solution and teach the team to maintain it. The goal is to handle the same workload in fewer steps with existing resources.',
    ),
    tech: ['AI agents', 'Google Workspace', t('Automatización', 'Automation')],
    url: 'https://www.jarnes.mx/',
    order: [2, 1, 3],
    shots: t(
      'Talleres de IA|Del correo al borrador|Ruta de capacitación',
      'AI workshops|Email to draft|Training plan',
    ),
  },
  {
    id: 'question',
    name: 'Question Maxxing',
    kind: t('Estudio', 'Study'),
    color: '#e6d6ff',
    lead: t(
      'Convierte apuntes en quizzes y flashcards para repasar desde el celular.',
      'Turns notes into quizzes and flashcards for studying on a phone.',
    ),
    body: t(
      'Diseñé sesiones cortas para que un estudiante pueda subir el material de clase, responder preguntas y volver a los temas que le cuestan. Un tutor con IA lo acompaña cuando se atora.',
      'I designed short sessions where a student can upload class material, answer questions and revisit difficult topics. An AI tutor helps when they get stuck.',
    ),
    tech: ['React', 'Vite', 'TypeScript', 'Firebase'],
    order: [2, 1, 3],
    shots: t(
      'Inicio de ejemplo|Ruta de matemáticas|Material de estudio',
      'Sample home|Math path|Study materials',
    ),
  },
  {
    id: 'medical',
    name: 'Medical AI',
    kind: t('Medicina', 'Medicine'),
    color: '#f6d7e6',
    lead: t(
      'Un asistente de estudio que busca en textos de anatomía antes de responder.',
      'A study assistant that searches anatomy texts before answering.',
    ),
    body: t(
      'En cuantly-med, el estudiante puede hacer una pregunta sobre una lectura, consultar material relacionado y practicar con un cuestionario. Uso recuperación de información (RAG) para mantener la explicación cerca de las fuentes.',
      'In cuantly-med, students can ask a question about a reading, check related material and take a quiz. I use retrieval-augmented generation (RAG) to ground explanations in the sources.',
    ),
    tech: ['RAG', 'React', 'TypeScript'],
    order: [2, 1, 3],
    shots: t('Inicio|Práctica guiada|Biblioteca', 'Home|Guided practice|Library'),
  },
  {
    id: 'paper',
    name: 'Paper Maxxing',
    kind: t('Investigación', 'Research'),
    color: '#f7e5c5',
    lead: t(
      'Lee un paper y rastrea cada afirmación hasta el fragmento que la respalda.',
      'Read a paper and trace each claim back to its supporting passage.',
    ),
    body: t(
      'Desarrollé un espacio para importar artículos por PDF, DOI o enlace. El lector puede consultar figuras, revisar citas y conversar con el documento. El artículo queda guardado en el navegador.',
      'I built a workspace for importing papers by PDF, DOI or URL. Readers can inspect figures, check citations and ask questions about the text. The paper stays in the browser.',
    ),
    tech: ['Next.js', 'IndexedDB', 'RAG'],
    order: [2, 3, 1],
    shots: t(
      'Portada|Lectura y chat|Afirmaciones y evidencia',
      'Home|Reader and chat|Claims and evidence',
    ),
  },
]
export type Project = ReturnType<typeof portfolio>[number]
export const shot = (p: Project, i = 0) => '/work/' + p.id + '-' + p.order[i] + '.webp'
export const caption = (p: Project, i = 0) => p.shots.split('|')[p.order[i] - 1]
