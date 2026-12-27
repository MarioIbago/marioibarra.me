export type Translate = (es: string, en: string) => string
export const mail = 'mario.ibarra@jarnes.mx'
export const two = (n: number) => String(n).padStart(2, '0')
export { posts, type Post } from './posts'
export const linkedin = 'https://mx.linkedin.com/in/marioibarrag'
export const copy = (t: Translate) => ({
  intro: t('Desarrollo soluciones impulsadas por IA.', 'I build AI-powered solutions.'),
  projects: t('Proyectos', 'Projects'),
  lab: 'Lab',
  notes: 'Blog',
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
      name: t('Capacitación en IA', 'Applied AI training'),
      body: t(
        'En Jarnes capacitamos a equipos de manufactura y servicios para integrar IA en su trabajo diario. Elegimos un KPI y medimos si mejora con los mismos recursos o con menos.',
        'At Jarnes, we train manufacturing and service teams to integrate AI into daily operations. We benchmark a KPI before and after rollout to see whether performance improves at the same or lower resource cost.',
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
        'Desarrollo herramientas para mis agentes y las conecto a un orquestador local. Una busca en mis archivos, otra verifica resultados. El harness decide a quién le toca el siguiente paso.',
        'I develop retrieval and verification tools for agents on my local network. My harness routes workloads, manages agent handoffs and decides when a run is complete.',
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
    kind: 'EdTech',
    color: '#d8f1df',
    lead: t(
      '+120 personas practican matemáticas con ejercicios que se adaptan a sus errores.',
      '+120 learners practice math with exercises tailored to their mistakes.',
    ),
    title: t('Dos alumnos, el mismo error aparente', 'One wrong answer, two different reasons'),
    body: t(
      'Dando tutorías vi que dos alumnos podían llegar al mismo resultado equivocado por caminos distintos. Uno cambiaba mal un signo y otro aplicaba una regla que no correspondía. Desarrollé Cuantly para distinguir esos casos y elegir qué practicar después.',
      'While tutoring, I saw students reach the same wrong answer through different reasoning. One flipped a sign, the other applied the wrong rule. I built Cuantly to distinguish those error patterns and select the next skill to practice.',
    ),
    tech: ['TypeScript', 'React', 'Firebase', 'LaTeX', 'GenAI'],
    url: 'https://www.cuantly.com/',
    order: [1, 2, 3],
    shots: t(
      'Inicio|Práctica adaptativa|Vista docente',
      'Overview|Adaptive practice|Teacher dashboard',
    ),
  },
  {
    id: 'billqo',
    name: 'Billqo',
    kind: 'Privacy-first fintech',
    color: '#c8f4e1',
    lead: t(
      'Fotografía un ticket. Billqo registra el gasto en tu Google Sheet y prepara los datos para pedir la factura.',
      'Scan a receipt to log an expense in your own Google Sheet and prepare the data for an invoice request.',
    ),
    title: t('Tus movimientos se quedan en tu Drive', 'Your Google Sheet is the source of truth'),
    body: t(
      'Diseñé Billqo con un enfoque privacy-first. Cada persona tiene su propia hoja en Google Drive con movimientos, presupuestos y gastos recurrentes. Firestore solo guarda metadatos técnicos de conexión. El historial financiero se queda en la cuenta de Google de cada usuario.',
      'Billqo uses a privacy-first architecture. Each user owns a Google Sheet in their Drive for transactions, recurring expenses, budgets and settings. Firestore persists technical connection metadata only. The financial ledger lives in the user’s Google account.',
    ),
    tech: ['Google Sheets', 'Google Drive', 'OAuth 2.0', 'Firebase', 'TypeScript'],
    order: [1, 2, 3],
    shots: t('Resumen mensual|Movimientos|Modo oscuro', 'Monthly overview|Transactions|Dark mode'),
  },
  {
    id: 'jarnes',
    name: 'Jarnes',
    kind: t('IA para empresas', 'Enterprise AI'),
    color: '#dce8ff',
    lead: t(
      'Implementamos IA en empresas y capacitamos a cada equipo para usarla en sus tareas diarias.',
      'We deploy AI workflows and train teams to operate them in their day-to-day work.',
    ),
    title: t('¿Cuánto tarda tu equipo en cotizar?', 'How long does a quote take?'),
    body: t(
      'En Jarnes trabajamos con pymes de manufactura y servicios. Antes de automatizar, medimos el tiempo que toma preparar una cotización y cuántas regresan con errores. Con esos KPIs evaluamos si el equipo puede entregar mejores resultados con los mismos recursos o con menos.',
      'At Jarnes we work with small and midsize manufacturers and service companies. We establish baseline KPIs such as quote turnaround time and rework rate, then compare them after deployment. The goal is higher throughput and fewer errors at the same or lower resource cost.',
    ),
    tech: ['AI agents', 'Google Workspace', t('Automatización', 'Automation')],
    url: 'https://www.jarnes.mx/',
    order: [1, 2, 3],
    shots: t(
      'Inicio|Del correo al borrador|Ruta de capacitación',
      'Home|Email to draft|Training roadmap',
    ),
  },
  {
    id: 'question',
    name: 'Question Maxxing',
    kind: 'EdTech',
    color: '#ebe2ff',
    lead: t(
      'Convierte apuntes en quizzes y flashcards para repasar desde el celular.',
      'Generate quizzes and flashcards from your notes for short mobile study sessions.',
    ),
    title: t('Una pregunta por tarjeta', 'One question per card'),
    body: t(
      'Quería poder repasar entre clases sin releer todos mis apuntes. Organicé el material por tema y dividí la práctica en sesiones cortas. Un tutor con IA ayuda a revisar las preguntas difíciles y a decidir qué tema retomar.',
      'I wanted to study between classes without rereading my entire notebook. I grouped material by topic and split practice into short sessions. An AI tutor helps students review difficult questions and choose which topic to revisit.',
    ),
    tech: ['React', 'Vite', 'TypeScript', 'Firebase'],
    order: [1, 2, 3],
    shots: t(
      'Inicio|Ruta de matemáticas|Material de estudio',
      'Home|Math learning path|Study materials',
    ),
  },
  {
    id: 'medical',
    name: 'Medical AI',
    kind: t('Educación médica', 'Medical education'),
    color: '#f6dfea',
    lead: t(
      'Un asistente de estudio que busca en tus lecturas de anatomía antes de responder.',
      'A study assistant that retrieves relevant passages from your anatomy readings before answering.',
    ),
    title: t('De la pregunta a la lectura', 'From a question to its source'),
    body: t(
      'Organicé la experiencia alrededor de la biblioteca del estudiante. Al hacer una pregunta, el sistema recupera fragmentos del material con RAG y los usa para explicar el tema. Después puedes volver a la lectura o ponerte a prueba con un quiz.',
      'The student’s library anchors the study workflow. A retrieval-augmented generation pipeline selects relevant passages before the model explains a concept. Students can return to the source or test their understanding with a quiz.',
    ),
    tech: ['RAG', 'React', 'TypeScript'],
    order: [1, 2, 3],
    shots: t('Inicio|Práctica guiada|Biblioteca', 'Home|Guided practice|Library'),
  },
  {
    id: 'paper',
    name: 'PaperMaxing',
    kind: t('Investigación · Open source', 'Research · Open source'),
    color: '#f5e9d3',
    lead: t(
      'Lee un paper y rastrea cada afirmación hasta el fragmento que la respalda.',
      'Read a paper and trace each claim back to its supporting passage.',
    ),
    title: t('Del DOI a la evidencia', 'From DOI to evidence'),
    body: t(
      'Construí un espacio de investigación open source con licencia MIT. Importa un PDF, un DOI, un enlace o un texto. Resuelvo los DOI con Crossref y extraigo el texto del PDF en el navegador. Puedes preguntar sobre el artículo y contrastar la respuesta con el original.',
      'I built an MIT-licensed research workspace for PDFs, DOIs, URLs and plain text. It resolves identifiers through Crossref, extracts PDF text in the browser and supports grounded Q&A alongside the source material.',
    ),
    tech: ['Next.js', 'TypeScript', 'IndexedDB', 'OpenAI', 'Claude', 'Gemini', 'Ollama'],
    order: [1, 2, 3],
    shots: t(
      'Portada|Lectura y chat|Afirmaciones y evidencia',
      'Home|Reader and chat|Claims and evidence',
    ),
  },
]
export type Project = ReturnType<typeof portfolio>[number]
export const shot = (p: Project, i = 0) => '/work/' + p.id + '-' + p.order[i] + '.webp'
export const caption = (p: Project, i = 0) => p.shots.split('|')[p.order[i] - 1]
