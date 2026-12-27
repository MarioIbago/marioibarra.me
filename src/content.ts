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
        ' capacitamos a equipos de manufactura y servicios para integrar IA en sus tareas diarias. Medimos si sus KPIs mejoran con los mismos recursos o con menos.',
        ', we build AI literacy around real workflows. We compare operational KPIs before and after deployment to measure gains at the same or lower resource cost.',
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
        'Desarrollo herramientas de recuperación de información y verificación de resultados. Un orquestador local distribuye la carga de trabajo y transfiere el estado de la tarea entre agentes.',
        'I develop retrieval and verification tools for agents on my local network. My harness routes workloads, manages agent handoffs and decides when a run is complete.',
      ),
    },
    {
      name: 'Cuantly · Fine-tuning',
      body: t(
        'Ajusté Cuantly en mi equipo para resolver problemas de matemáticas. Evalué la precisión de sus respuestas con una selección de problemas del AIME 2024 y 2025.',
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
    color: '#17181b',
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
    shots: t(
      'Resumen mensual|Gastos|Escaneo de ticket',
      'Monthly overview|Expenses|Receipt scanning',
    ),
  },
  {
    id: 'jarnes',
    name: 'Jarnes',
    kind: t('IA para empresas', 'Enterprise AI'),
    color: '#dce8ff',
    lead: t(
      'Capacitamos a equipos de manufactura y servicios para integrar IA en sus procesos y medir el impacto en sus KPIs.',
      'We build AI literacy in manufacturing and service teams, integrate AI into daily workflows and track operational KPIs.',
    ),
    title: t('¿Cuánto tarda tu equipo en cotizar?', 'How long does a quote take?'),
    body: t(
      'En Jarnes trabajamos con empresas que facturan seis cifras o más al año. En ventas, por ejemplo, medimos el tiempo de respuesta y el porcentaje de cotizaciones que requieren correcciones. Después de la implementación comparamos ambos indicadores para saber si el equipo obtiene mejores resultados con los mismos recursos o con menos.',
      'At Jarnes we work with manufacturers and service companies generating six figures or more in annual revenue. We establish baseline KPIs such as quote turnaround time and rework rate, then compare them after deployment. The goal is higher throughput and fewer errors at the same or lower resource cost.',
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
    id: 'competition',
    name: 'Cuantly Competition',
    kind: t('Competencias de matemáticas', 'Math competitions'),
    color: '#dedfff',
    lead: t(
      '50 estudiantes de alto rendimiento participaron en una competencia de matemáticas que organicé en línea, sin cámara ni micrófono.',
      '50 high-achieving students took part in an online math competition I hosted without webcams or microphones.',
    ),
    title: t('De la inscripción a los resultados', 'From registration to published scores'),
    body: t(
      'Desarrollé una plataforma independiente para organizar competencias. El equipo docente asigna exámenes, revisa incidencias y publica los resultados. Las claves de respuesta permanecen en el servidor, donde se valida y califica cada entrega.',
      'I built an independent platform for competition registration, exam assignment and results. Instructors review session events before publishing scores. Answer keys stay on the server, which validates and grades each submission.',
    ),
    tech: ['TypeScript', 'React', 'IndexedDB', 'Firebase'],
    url: 'https://competition.cuantly.com/',
    order: [1, 2, 3],
    shots: t(
      'Inicio|Examen de ejemplo|Revisión de sesión · ejemplo',
      'Home|Sample exam|Sample session review',
    ),
  },
  {
    id: 'question',
    name: 'Question Maxxing',
    kind: 'EdTech',
    color: '#ebe2ff',
    lead: t(
      'Con IA local, convierto apuntes en preguntas y tarjetas de repaso para estudiar desde el celular.',
      'I use local AI inference to turn notes into quizzes and flashcards for mobile practice.',
    ),
    title: t('Una pregunta por tarjeta', 'One question per card'),
    body: t(
      'En mi versión local, un modelo genera preguntas a partir de los apuntes y las organiza por tema. Primero intento responder de memoria. Después comparo mi razonamiento con la explicación y retomo las preguntas difíciles.',
      'In my local build, a language model generates questions from course notes and groups them by topic. I use active recall before checking the explanation and revisiting missed questions.',
    ),
    tech: [t('IA local', 'Local AI'), 'React', 'Vite', 'TypeScript', 'Firebase'],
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
      'Un buscador semántico que conecta lecturas de anatomía con estructuras de un atlas 3D.',
      'Semantic search connecting anatomy readings to corresponding structures in a 3D atlas.',
    ),
    title: t('De la pregunta a la lectura', 'From a question to its source'),
    body: t(
      'Diseñé un sistema de búsqueda con dos índices, uno de textos y otro de conceptos anatómicos. Los embeddings de 1,024 dimensiones permiten comparar una pregunta con ambos por similitud coseno. Para una consulta como «cúbito», el sistema recupera pasajes relacionados y el identificador que permite al visor localizar el hueso en el atlas 3D.',
      'I designed two retrieval indexes for anatomy passages and atlas concepts. Both use 1,024-dimensional embeddings and cosine similarity. A query for “ulna” retrieves relevant passages for the RAG pipeline and a structure ID the viewer can resolve in a 3D atlas.',
    ),
    tech: ['RAG', 'Embeddings', 'Pinecone', 'React', 'TypeScript'],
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
