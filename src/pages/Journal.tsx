import { ArrowRight, Clock3, Code2 } from 'lucide-react'
import { postDate, type Post } from '../posts'
import { useSite } from '../store'
import { Art } from '../hero'

export function PostDetails({ post }: { post: Post }) {
  const { t } = useSite()
  const date = postDate(post, t)
  return (
    <span className="postDetails">
      <time dateTime={post.published}>{date}</time>
      <span>
        <Clock3 aria-hidden="true" />
        {post.minutes} {t('min de lectura', 'min read')}
      </span>
    </span>
  )
}

export function JournalFeature() {
  const { t, blog, href } = useSite()
  const [post] = blog
  return (
    <a className="journalFeature" href={href('post/' + post.slug)}>
      <div>
        <div className="journalInfo">
          <span className="journalMeta">
            Blog · {post.category} · {t('ES', 'EN')}
          </span>
          <PostDetails post={post} />
        </div>
        <h2>{post.title}</h2>
        <p>{post.intro}</p>
        <span className="journalCTA">
          {t('Leer artículo', 'Read article')} <ArrowRight aria-hidden="true" />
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
