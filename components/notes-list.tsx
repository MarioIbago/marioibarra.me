import Link from 'next/link';
import { Icon } from '@/components/icon';
import type { Note } from '@/lib/notes';
export function NotesList({ notes }: { notes: readonly Note[] }) {
  if (!notes.length) return <div className="personal-notes"><span className="experiment-icon"><Icon name="document" size={28}/></span><div><strong>Todavía no hay publicaciones.</strong><p>Las notas, tutoriales y descargas aparecerán aquí cuando estén listas.</p></div><Link href="/proyectos" className="text-link">Ver proyectos →</Link></div>;
  return <div className="notes-list">{notes.map(note => <article className="personal-notes" key={note.slug}><span className="experiment-icon"><Icon name="document" size={25}/></span><div><p className="note-meta">{note.category} · <time dateTime={note.date}>{note.date}</time></p><h3><Link href={'/notas/'+note.slug}>{note.title}</Link></h3><p>{note.summary}</p></div><Link href={'/notas/'+note.slug} className="text-link">Leer <Icon name="arrow" size={16}/></Link></article>)}</div>;
}
