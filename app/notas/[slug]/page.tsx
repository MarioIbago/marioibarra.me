import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getNote, publishedNotes } from '@/lib/notes';
type Params = { params: Promise<{slug: string}> };
export const dynamicParams = false;
export function generateStaticParams(){return publishedNotes.map(({slug})=>({slug}));}
export async function generateMetadata({params}:Params):Promise<Metadata>{const note=getNote((await params).slug);return note?{title:note.title,description:note.summary,alternates:{canonical:'/notas/'+note.slug},openGraph:{type:'article',title:note.title,description:note.summary,publishedTime:note.date}}:{title:'Nota no encontrada'};}
export default async function NotePage({params}:Params){
  const note=getNote((await params).slug);if(!note)notFound();
  return <article className="page-container note-article"><Link className="back-link" href="/notas">← Notas y recursos</Link><p className="note-meta">{note.category} · <time dateTime={note.date}>{note.date}</time></p><h1>{note.title}</h1><p className="note-summary">{note.summary}</p><div className="note-body">{note.blocks.map((block,i)=>block.type==='heading'?<h2 key={i}>{block.text}</h2>:block.type==='code'?<pre key={i} aria-label={block.language||'Código'}><code>{block.text}</code></pre>:<p key={i}>{block.text}</p>)}</div>{(note.downloads?.length||note.sourceUrl||note.videoUrl)?<section className="note-resources"><h2>Recursos</h2>{note.downloads?.map(file=><a className="button button--outline" download href={file.href} key={file.href}>{file.label} ↓</a>)}{note.sourceUrl&&<a className="text-link" href={note.sourceUrl} target="_blank" rel="noreferrer">Ver código ↗</a>}{note.videoUrl&&<a className="text-link" href={note.videoUrl} target="_blank" rel="noreferrer">Ver video ↗</a>}</section>:null}</article>;
}
