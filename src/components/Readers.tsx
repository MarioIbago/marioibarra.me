import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Video, Link2, ZoomIn, ZoomOut, Check } from 'lucide-react'
import { useSite } from '../store'
import { caption, shot, type Project, type Post } from '../content'
import { Art } from '../hero'
export function ProjectPanel({ p }: { p: Project }) {
  const { t } = useSite()
  const [index, set] = useState(0),
    [zoom, expand] = useState(false)
  const change = (n: number) => {
    set((n + 3) % 3)
    expand(false)
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.key === 'ArrowLeft') change(index - 1)
      if (e.key === 'ArrowRight') change(index + 1)
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [index])
  return (
    <>
      <h1 className={'brandName name-' + p.id}>{p.name}</h1>
      <p>{p.lead}</p>
      <div className={'shot ' + (zoom ? 'zoom' : '')} style={{ backgroundColor: p.color }}>
        <button
          aria-label={t('Ampliar o reducir captura', 'Toggle zoom')}
          onClick={() => expand(!zoom)}
        >
          <img src={shot(p, index)} alt={caption(p, index)} />
          {zoom ? <ZoomOut /> : <ZoomIn />}
        </button>
      </div>
      <div className="paging">
        <button
          aria-label={t('Captura anterior', 'Previous image')}
          onClick={() => change(index - 1)}
        >
          <ChevronLeft />
        </button>
        <span aria-live="polite">
          {index + 1} / 3 · {caption(p, index)}
        </span>
        <button aria-label={t('Siguiente captura', 'Next image')} onClick={() => change(index + 1)}>
          <ChevronRight />
        </button>
      </div>
      <p>{p.body}</p>
      <ul className="tags">
        {p.tech.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      {p.url && (
        <a href={p.url} target="_blank" rel="noreferrer" className="primary">
          <Link2 />
          {t('Visitar', 'Visit')} {p.name}
        </a>
      )}
    </>
  )
}
export function Read({ post }: { post: Post }) {
  const { t } = useSite()
  const [copied, setCopied] = useState(false)
  const [fallback, setFallback] = useState('')
  async function copyPost() {
    const u = new URL(window.location.href)
    u.hash = ''
    u.searchParams.delete('compare')
    if (document.documentElement.dataset.mode !== 'live') u.searchParams.set('view', 'clean')
    try {
      await navigator.clipboard.writeText(u.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2400)
    } catch {
      setFallback(u.href)
    }
  }
  return (
    <article className="reader">
      <div className="readerTag">
        <Art id={post.art} />
        {post.category} <span>·</span> {post.tech}
      </div>
      <h1>{post.title}</h1>
      <p>
        <strong>{post.intro}</strong>
      </p>
      {post.video && (
        <a className="primary" href={post.video} target="_blank" rel="noreferrer">
          <Video />
          {t('Ver video', 'Watch video')}
        </a>
      )}
      {post.paragraphs.map((paragraph, i) => (
        <p key={i}>{paragraph}</p>
      ))}
      {post.snippet && (
        <pre tabIndex={0}>
          <code>{post.snippet}</code>
        </pre>
      )}
      <div className="actions">
        <button onClick={copyPost}>
          {copied ? <Check /> : <Link2 />}
          {copied ? t('Copiado', 'Copied') : t('Copiar enlace', 'Copy link')}
        </button>
      </div>
      {fallback && <p className="fallback">{fallback}</p>}
    </article>
  )
}
