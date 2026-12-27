export type Translate = (es: string, en: string) => string
export const mail = 'mario.ibarra@jarnes.mx'
export const two = (n: number) => String(n).padStart(2, '0')
export const designs = [
  'Bit',
  'Alloy',
  'Pop',
  'Finder',
  'Core',
  'Sierra',
  'Index',
  'Notas',
  'Frame',
  'Canvas',
]
export const copy = (t: Translate) => ({
  intro: t(
    'Estudio Economía y desarrollo software con IA.',
    'I study economics and build software with AI.',
  ),
  extra: t(
    'Creo herramientas para aprender y trabajar mejor.',
    'I make tools that help people learn and work better.',
  ),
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
      name: t('IA para equipos', 'AI for teams'),
      body: t(
        'En Jarnes trabajo con pymes de manufactura y servicios. Revisamos cómo usan sus datos, elegimos una tarea repetitiva y capacito al equipo para resolverla con IA.',
        'At Jarnes, I work with small and midsize manufacturers and service companies. We look at how they use data, pick a recurring task and train the team to handle it with AI.',
      ),
    },
    {
      name: t('Software a la medida', 'Custom software'),
      body: t(
        'Conecto las herramientas que ya usas. Por ejemplo, una solicitud que llega por correo puede convertirse en un borrador de cotización listo para revisar.',
        'I connect the tools you already use. For example, an email inquiry can become a draft quote ready for your team to review.',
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
      name: 'Fine-tuning',
      body: t(
        'Ajusté un modelo de lenguaje en mi propio equipo. Para probarlo, comparo cómo responden el modelo base y la versión ajustada al mismo conjunto de preguntas.',
        'I fine-tuned a language model on my own machine. To test it, I compare how the base and fine-tuned models answer the same set of questions.',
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
    order: [2, 1, 3],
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
    order: [1, 2, 3],
    shots: t(
      'Análisis de gastos|Panel con datos de ejemplo|Portada',
      'Spending insights|Sample dashboard|Home',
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
    order: [1, 2, 3],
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
    order: [1, 3, 2],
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
    order: [1, 2, 3],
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
export type Post = {
  slug: string
  title: string
  intro: string
  paragraphs: string[]
  file: string
  command: string
  lang: string
  video?: string
}
export function posts(t: Translate): Post[] {
  return [
    {
      slug: 'buscar-apuntes',
      title: t(
        'Cómo buscar en tus apuntes antes de preguntarle a la IA',
        'Search your notes before asking AI',
      ),
      lang: 'Python',
      intro: t(
        'Un buscador local en pocas líneas. Solo necesitas Python y un archivo de texto.',
        'A small local search tool. All you need is Python and a text file.',
      ),
      paragraphs: [
        t(
          'Si le preguntas a un modelo qué dijo tu profesor sobre la oferta, le falta algo importante. Tu profesor pudo haber usado un ejemplo que solo aparece en tus apuntes. El primer paso es encontrar ese párrafo.',
          'If you ask a model what your professor said about supply, it lacks a key detail. Your professor might have used an example that only appears in your notes. The first step is to find that paragraph.',
        ),
        t(
          'Guarda tus apuntes en notas.txt, con una línea en blanco entre párrafos. Descarga el script en la misma carpeta y ejecuta el comando de abajo con Python 3.10 o posterior.',
          'Save your notes as notas.txt with a blank line between paragraphs. Download the script into the same folder and run the command below with Python 3.10 or newer.',
        ),
        t(
          'El script normaliza acentos y ordena los párrafos por palabras distintas en común. El resultado conserva el número del párrafo. Revisa los tres primeros y pásale al modelo solo los relevantes. Una limitación de esta búsqueda es que no reconoce sinónimos.',
          'The script normalizes accents and ranks paragraphs by distinct shared words. Each result keeps its paragraph number. Check the first three and give the model only the relevant ones. This keyword search misses synonyms.',
        ),
      ],
      file: 'buscar.py',
      command: t(
        'python buscar.py notas.txt "oferta y demanda"',
        'python buscar.py notas.txt "supply and demand"',
      ),
    },
    {
      slug: 'subtitulos-markdown',
      title: t(
        'De los subtítulos de un video a una nota en Markdown',
        'Turn video subtitles into Markdown notes',
      ),
      lang: 'Node.js',
      intro: t(
        'Un script para conservar las marcas de tiempo al pasar de un video al blog.',
        'A script that preserves timestamps when turning a video into a post.',
      ),
      paragraphs: [
        t(
          'Cuando explicas código en video, alguien que vuelve a buscar un comando necesita dos cosas. Una línea que pueda copiar y el segundo en que la explicaste. Un archivo SRT ya trae las dos.',
          'When you explain code on video, someone looking up a command needs a line to copy and the moment you explained it. An SRT file already contains both.',
        ),
        t(
          'Exporta los subtítulos como video.srt en UTF-8. Pon el archivo junto al script y ejecuta el comando con Node.js. Se creará video.md con el inicio de cada intervención en negritas.',
          'Export the subtitles as video.srt in UTF-8. Put the file next to the script and run the command with Node.js. It creates video.md with the start of each caption in bold.',
        ),
        t(
          'Antes de publicar, agrupa las líneas que explican un mismo paso y compara los comandos con el código fuente. Los subtítulos automáticos suelen perder guiones o confundir el nombre de una variable.',
          'Before publishing, group lines that describe one step and check each command against your source code. Automatic captions often drop hyphens or get variable names wrong.',
        ),
      ],
      file: 'captions.mjs',
      command: 'node captions.mjs video.srt > video.md',
    },
  ]
}
