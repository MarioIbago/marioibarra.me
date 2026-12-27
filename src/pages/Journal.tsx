import { useState } from 'react'
import { ArrowUpRight, Code2 } from 'lucide-react'
import { useSite } from '../store'
import { type Post } from '../content'
import { Art, topics } from '../hero'

type Topic = 'all' | Post['category']

function Title() {
  const { t } = useSite()
  return (
    <div className="jTitle">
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
  const { t } = useSite()
  return (
    <div className="jFilters" role="group" aria-label={t('Filtrar por tema', 'Filter by topic')}>
      {(['all', ...topics] as const).map((option) => (
        <button key={option} aria-pressed={topic === option} onClick={() => choose(option)}>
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
function Card({ post }: { post: Post }) {
  const { href } = useSite()
  return (
    <a className="jCard jCard-tile" href={href('post/' + post.slug)}>
      <Poster post={post} />
      <span className="jWords">
        <Meta post={post} />
        <strong>{post.title}</strong>
      </span>
      <ArrowUpRight className="jArrow" />
    </a>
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
      <div className="jStories" key={topic}>
        <div className="jTiles">
          {items.map((post) => (
            <Card key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </div>
  )
}
