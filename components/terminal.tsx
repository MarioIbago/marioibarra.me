'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { contactEmail } from '@/lib/site';

const commands = ['help', 'about', 'projects', 'stack', 'now', 'contact', 'clear'] as const;
type Command = typeof commands[number];
const replies: Record<Exclude<Command, 'clear'>, { text: string; href?: string; label?: string }> = {
  help: { text: 'Comandos: about · projects · stack · now · contact · clear' },
  about: { text: 'Estudio Economía y construyo software. Me gusta entender cómo funcionan las cosas.', href: '/sobre-mi', label: 'Sobre mí →' },
  projects: { text: 'Cuantly, Billqo, Jarnes, QuestionMaxxing, Medical AI y PaperMaxing.', href: '/proyectos', label: 'Explorar proyectos →' },
  stack: { text: 'React · TypeScript · Python · SQL · Node.js · Firebase · RAG · redes', href: '/sobre-mi#stack', label: 'Tech stack →' },
  now: { text: 'Exploro agentes locales, fine-tuning e integración de IA en procesos reales.', href: '/laboratorio', label: 'Mi laboratorio →' },
  contact: { text: '¿Tienes una idea? Escríbeme.', href: 'mailto:' + contactEmail, label: contactEmail },
};
type Entry = { command: string; text: string; href?: string; label?: string };

export function Terminal() {
  const [input, setInput] = useState('');
  const [entries, setEntries] = useState<Entry[]>([{ command: 'help', ...replies.help }]);
  const output = useRef<HTMLDivElement>(null);
  function execute(raw: string) {
    const command = raw.trim().toLowerCase();
    if (!command) return;
    setInput('');
    if (command === 'clear') { setEntries([]); return; }
    const response = Object.prototype.hasOwnProperty.call(replies, command)
      ? replies[command as keyof typeof replies] : { text: 'Comando desconocido. Escribe help para ver las opciones.' };
    setEntries(previous => [...previous.slice(-5), { command, ...response }]);
    requestAnimationFrame(() => { if (output.current) output.current.scrollTop = output.current.scrollHeight; });
  }
  return (
    <section className="personal-terminal" aria-label="Terminal interactiva">
      <div className="terminal-bar"><span className="terminal-lights" aria-hidden="true"><i/><i/><i/></span><span>mario.ibarra</span><span className="terminal-live">CLI</span></div>
      <div className="terminal-output" ref={output} aria-live="polite">
        {entries.map((entry, i) => <div className="terminal-entry" key={i}><span className="terminal-command">$ {entry.command}</span><p>{entry.text}</p>{entry.href && (entry.href.startsWith('mailto:') ? <a href={entry.href}>{entry.label}</a> : <Link href={entry.href}>{entry.label}</Link>)}</div>)}
      </div>
      <form className="terminal-form" onSubmit={event => {event.preventDefault(); execute(input);}}>
        <label htmlFor="terminal-input">$</label><input id="terminal-input" value={input} onChange={event => setInput(event.target.value)} placeholder="Escribe un comando..." autoComplete="off" autoCapitalize="none" spellCheck={false} aria-label="Comando de terminal"/><button type="submit" aria-label="Ejecutar comando">↵</button>
      </form>
      <div className="terminal-shortcuts" aria-label="Comandos rápidos">{commands.map(command => <button key={command} type="button" onClick={() => execute(command)}>{command}</button>)}</div>
    </section>
  );
}
