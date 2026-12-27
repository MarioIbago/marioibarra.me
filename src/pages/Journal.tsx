import { ArrowRight, Code2 } from 'lucide-react'
import { useSite } from '../store'
import { Art } from '../hero'

export function JournalFeature() {
  const { t, blog, href } = useSite()
  const [post] = blog
  return (
    <a className="journalFeature" href={href('post/' + post.slug)}>
      <div>
        <span className="journalMeta">
          {post.category} · {post.tech}
        </span>
        <h2>{post.title}</h2>
        <p>{post.intro}</p>
        <span className="journalCTA">
          {t('Leer artículo', 'Read article')} <ArrowRight />
        </span>
      </div>
      <Art id={post.art} />
    </a>
  )
}

export function Journal() {
  const { t } = useSite()
  return (
    <div className="journalIndex">
      <span className="journalMeta">
        <Code2 /> Building in public
      </span>
      <h1>
        {t('Mi', 'My')} <em>blog.</em>
      </h1>
      <JournalFeature />
    </div>
  )
}
