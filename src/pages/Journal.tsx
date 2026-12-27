import { useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  FolderOpen,
  PanelsTopLeft,
} from 'lucide-react'
import { useSite } from '../store'
import { type Post, two } from '../content'
import { Art, Lights, topics } from '../hero'

type Topic = 'all' | Post['category']

function Title() {
  const { t, v } = useSite()
  return (
    <div className="jTitle">
      {v === 3 && (
        <>
          <Art id="key" />
          <Art id="book" />
        </>
      )}
      {v === 2 && <Art id="mac" />}
      {v === 5 && <Art id="book" />}
      <div className="jBuilding">
        <Code2 />
        Building in public
      </div>
      <h1>
        Blog {t('y', '&')} <em>{t('código.', 'code.')}</em>
      </h1>
    </div>
  )
}
function Filters({ topic, choose }: { topic: Topic; choose: (topic: Topic) => void }) {
  const { t, v } = useSite()
  return (
    <div className="jFilters" role="group" aria-label={t('Filtrar por tema', 'Filter by topic')}>
      {(['all', ...topics] as const).map((option, i) => (
        <button key={option} aria-pressed={topic === option} onClick={() => choose(option)}>
          {v === 2 && <Art id={['folder', 'key', 'server', 'book'][i]} />}
          {option === 'all' ? t('Todos', 'All') : option}
        </button>
      ))}
    </div>
  )
}
function Meta({ post }: { post: Post }) {
  return (
    <span className="jMeta">
      <b>{post.category}</b>
      <span>{post.tech}</span>
    </span>
  )
}
function Poster({ post }: { post: Post }) {
  return (
    <span className={'jArt j-' + post.art}>
      <Art id={post.art} />
    </span>
  )
}
function More() {
  const { t } = useSite()
  return (
    <span className="jMore">
      {t('Leer artículo', 'Read article')} <ArrowRight />
    </span>
  )
}
function Card({
  post,
  style = 'tile',
  index = 0,
}: {
  post: Post
  style?: 'tile' | 'row' | 'feature' | 'line'
  index?: number
}) {
  const { href, v } = useSite()
  return (
    <a className={'jCard jCard-' + style} href={href('post/' + post.slug)}>
      {v === 5 && <span className="jNumber">{two(index + 1)}</span>}
      <Poster post={post} />
      <span className="jWords">
        <Meta post={post} />
        <strong>{post.title}</strong>
        {(style === 'feature' || style === 'line' || v === 3) && (
          <span className="jIntro">{post.intro}</span>
        )}
        {style === 'feature' && <More />}
      </span>
      {style !== 'feature' && <ArrowUpRight className="jArrow" />}
    </a>
  )
}
function Carousel({ items }: { items: Post[] }) {
  const { t } = useSite()
  const [current, go] = useState(0)
  return (
    <>
      <div className="jCarousel">
        <div aria-live="polite">
          <Card key={items[current].slug} post={items[current]} style="feature" />
        </div>
        <div className="jControls">
          <button
            onClick={() => go((current + items.length - 1) % items.length)}
            aria-label={t('Artículo anterior', 'Previous article')}
          >
            <ChevronLeft />
          </button>
          <span>
            {two(current + 1)} / {two(items.length)}
          </span>
          <button
            onClick={() => go((current + 1) % items.length)}
            aria-label={t('Artículo siguiente', 'Next article')}
          >
            <ChevronRight />
          </button>
        </div>
      </div>
      <div className="jStrip">
        {items.map((post, i) => (
          <button key={post.slug} aria-pressed={i === current} onClick={() => go(i)}>
            <Art id={post.art} />
            <span>{post.title}</span>
          </button>
        ))}
      </div>
    </>
  )
}
function BrowserPane({ items }: { items: Post[] }) {
  const { t, v, href } = useSite()
  const [choice, select] = useState(v === 7 ? items.find((item) => item.snippet)?.slug : undefined)
  const post = items.find((item) => item.slug === choice) ?? items[0]
  const isCode = v === 7 && !!post.snippet
  return (
    <div className="jPane">
      {v !== 10 && (
        <div className="jWindow">
          <Lights />
          <span>
            {v === 4 ? <FolderOpen /> : <PanelsTopLeft />}
            {v === 4
              ? t('Mis artículos', 'My articles')
              : 'mario / ' +
                post.slug +
                (isCode ? (post.tech === 'Python' ? '.py' : '.js') : '.md')}
          </span>
        </div>
      )}
      <div
        className="jOptions"
        role="group"
        aria-label={t('Seleccionar artículo', 'Select article')}
      >
        {items.map((item) => (
          <button
            key={item.slug}
            aria-pressed={item === post}
            onClick={() => select(item.slug)}
            title={item.title}
            aria-label={item.title}
          >
            <Poster post={item} />
            <span>
              <Meta post={item} />
              <strong>{item.title}</strong>
            </span>
          </button>
        ))}
      </div>
      <div className="jPreview" aria-live="polite">
        {!isCode && <Poster post={post} />}
        <Meta post={post} />
        <h2>{post.title}</h2>
        {isCode ? (
          <pre>
            <code>{post.snippet}</code>
          </pre>
        ) : (
          <p>{post.intro}</p>
        )}
        {v === 10 && <p>{post.paragraphs[0]}</p>}
        <a href={href('post/' + post.slug)}>
          <More />
        </a>
      </div>
    </div>
  )
}

function Stories({ items }: { items: Post[] }) {
  const { v } = useSite()
  if (v === 4 || v === 7 || v === 10) return <BrowserPane items={items} />
  if (v === 8) return <Carousel items={items} />
  if (v === 5)
    return (
      <div className="jNotebook">
        {items.map((post, i) => (
          <Card key={post.slug} post={post} style="line" index={i} />
        ))}
      </div>
    )
  const featured = v === 1 || v === 9
  return (
    <div className="jStories">
      {featured && <Card post={items[0]} style="feature" />}
      <div className="jTiles">
        {items.slice(featured ? 1 : 0).map((post) => (
          <Card key={post.slug} post={post} style={v === 1 ? 'row' : 'tile'} />
        ))}
      </div>
    </div>
  )
}
export function Journal() {
  const { blog } = useSite()
  const [topic, setTopic] = useState<Topic>(() => {
    if (typeof window === 'undefined') return 'all'
    const param = new URL(location.href).searchParams.get('topic')
    return topics.find((topic) => topic === param) ?? 'all'
  })
  function choose(next: Topic) {
    const url = new URL(location.href)
    if (next === 'all') url.searchParams.delete('topic')
    else url.searchParams.set('topic', next)
    window.history.replaceState(null, '', url)
    setTopic(next)
  }
  const items = blog.filter((p) => topic === 'all' || p.category === topic)
  return (
    <div className="jBody">
      <div className="jHead">
        <Title />
        <Filters topic={topic} choose={choose} />
      </div>
      <Stories items={items} key={topic} />
    </div>
  )
}
