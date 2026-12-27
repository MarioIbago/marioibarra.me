import type { Metadata } from 'next';
import { NotesList } from '@/components/notes-list';
import { publishedNotes } from '@/lib/notes';
export const metadata: Metadata = {title:'Notas y recursos',description:'Ideas, tips, tutoriales y recursos de Mario Ibarra sobre software, IA y economía.',alternates:{canonical:'/notas'}};
export default function NotesPage(){return <><section className="page-intro"><div className="page-container page-intro__grid"><h1>Notas y recursos.</h1><p className="page-intro__description">Un lugar para compartir lo que aprendo, el código detrás de mis videos y recursos reutilizables.</p></div></section><section className="page-container personal-section"><NotesList notes={publishedNotes}/></section></>;}
