// Add only publication-ready content here. Put downloadable files in public/recursos.
export type NoteBlock =
  | { type: 'paragraph' | 'heading'; text: string }
  | { type: 'code'; text: string; language?: string };
export type Note = {
  slug: string;
  title: string;
  summary: string;
  date: string; // ISO YYYY-MM-DD
  category: 'IA' | 'Software' | 'Economía' | 'Home Lab';
  blocks: NoteBlock[];
  downloads?: { label: string; href: `/recursos/${string}` }[];
  sourceUrl?: string;
  videoUrl?: string;
};
export const notes: Note[] = [];
export const publishedNotes = [...notes].sort((a,b) => b.date.localeCompare(a.date));
export const getNote = (slug: string) => notes.find(note => note.slug === slug);
