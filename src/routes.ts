import { copy, portfolio, posts, type Translate } from './content'
export const baseURL = new URL(
  import.meta.env.VITE_SITE_ORIGIN || 'https://marioibarra-me.vercel.app',
).origin
export const paths: Record<string, [string, string]> = {
  home: ['', ''],
  projects: ['proyectos', 'projects'],
  blog: ['blog', 'blog'],
  lab: ['lab', 'lab'],
  services: ['servicios', 'services'],
  about: ['sobre-mi', 'about'],
  contact: ['contacto', 'contact'],
}
export const pathFor = (key: string, lang: string, slug = '') => {
  const en = lang === 'en'
  const name = paths[key]?.[en ? 1 : 0]
  return (en ? '/en/' : '/') + (name ? name + '/' : '') + (slug ? slug + '/' : '')
}
export function route(url: URL) {
  const parts = url.pathname.split('/').filter(Boolean)
  const en = parts[0] === 'en'
  if (en) parts.shift()
  const lang = url.searchParams.get('lang') === 'en' || en ? 'en' : 'es'
  const page =
    url.searchParams.get('page') === 'blog' || url.searchParams.has('post')
      ? 'blog'
      : (Object.keys(paths).find((k) => paths[k][en ? 1 : 0] === (parts[0] || '')) ?? 'home')
  const slug = parts[1] || url.searchParams.get('post') || ''
  const t: Translate = (es, en) => (lang === 'es' ? es : en)
  const c = copy(t),
    work = portfolio(t),
    blog = posts(t)
  const project = page === 'projects' ? work.find((p) => p.id === slug) : undefined
  const post = page === 'blog' ? blog.find((p) => p.slug === slug) : undefined
  const titles: Record<string, string> = {
    home: t('Desarrollo de software e IA', 'Software and AI development'),
    projects: c.projects,
    blog: c.notes,
    lab: 'Home Lab',
    services: t('IA y automatización para empresas', 'AI and automation for teams'),
    contact: c.contact,
    about: c.bio,
  }
  const descriptions: Record<string, string> = {
    home: t(
      'Soy Mario Ibarra. Estudio Economía y desarrollo soluciones con IA en Monterrey. Conoce Cuantly, Jarnes y mi trabajo en EdTech y automatización.',
      'I’m Mario Ibarra, an economics student building AI-powered tools in Monterrey. Explore Cuantly, Jarnes and my work in EdTech and automation.',
    ),
    projects: t(
      'Siete proyectos de Mario Ibarra en matemáticas, finanzas, educación y automatización. Explora las interfaces y cómo funciona cada producto.',
      'Seven projects by Mario Ibarra spanning math, finance, education and automation. Browse each product and see how it works.',
    ),
    blog: t(
      'Qué es un AI harness y cómo conecto herramientas, agentes y modelos de lenguaje en mi Home Lab. Un ejemplo interactivo y tres papers.',
      'How an agent harness routes tasks and verifies model output in my Home Lab. An interactive example and three research papers.',
    ),
    lab: t(
      'Mi intranet, el entorno de staging con Cloudflare Tunnel, la orquestación de agentes y la evaluación local de Cuantly en problemas del AIME.',
      'My local AI lab for tool development, agent orchestration, workload routing and benchmarking a fine-tuned math model on AIME problems.',
    ),
    services: t(
      'En Jarnes implemento IA, pipelines de automatización y software a la medida para pymes de manufactura y servicios.',
      'At Jarnes I build AI tools, automation pipelines and custom software for manufacturing and service companies.',
    ),
    contact: t(
      'Contacta a Mario Ibarra por correo o LinkedIn para colaborar en IA, desarrollo de software y EdTech en Monterrey, México.',
      'Contact Mario Ibarra by email or LinkedIn about AI, custom software and EdTech in Monterrey, Mexico.',
    ),
    about: t(
      'Estudio Economía y tengo un background en matemáticas discretas. Soy founder de Cuantly AI y Jarnes, programador y contribuidor open source.',
      'I study economics and have a background in discrete mathematics. I’m a founder of Cuantly AI and Jarnes, a developer and an open source contributor.',
    ),
  }
  return {
    page,
    lang,
    t,
    c,
    work,
    blog,
    slug,
    project,
    post,
    title: (project?.name || post?.title || titles[page]) + ' · Mario Ibarra',
    description: project?.lead || post?.intro || descriptions[page],
  }
}
