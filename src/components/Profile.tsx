import { useState } from 'react'
import {
  SiTypescript,
  SiReact,
  SiPython,
  SiPostgresql,
  SiNodedotjs,
  SiFirebase,
  SiGit,
  SiGithub,
  SiVercel,
  SiVite,
  SiNextdotjs,
  SiGooglesheets,
  SiGoogle,
  SiGoogledrive,
  SiOpenai,
  SiOllama,
  SiGooglegemini,
  SiClaude,
  SiDocker,
  SiLatex,
  SiJavascript,
} from 'react-icons/si'
import {
  Network,
  ArrowUpRight,
  Pause,
  Play,
  Database,
  Workflow,
  Bot,
  Search,
  KeyRound,
  Code2,
  Sparkles,
} from 'lucide-react'
import { useSite } from '../store'
import { LogoLoop } from './LogoLoop'
import './Profile.css'

/*!
  Qwen, LangGraph and Codex paths from https://github.com/lobehub/lobe-icons/tree/master/packages/static-svg/icons
MIT License

Copyright (c) 2023 LobeHub

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

*/
const paths = {
  qwen: 'M19.713 2.825h-5.907c0-.251-.066-.503-.196-.728L12.819.728A1.46 1.46 0 0 0 11.559 0h-1.58c-.52 0-1 .275-1.26.728l-2.42 4.19a1.45 1.45 0 0 0 0 1.453l.791 1.37c.26.448.74.727 1.26.727h11.36c.52 0 1-.275 1.26-.728l.79-1.37a1.45 1.45 0 0 0 0-1.451l-.79-1.37a1.46 1.46 0 0 0-1.26-.728zM.195 9.905l2.951 5.115a1.46 1.46 0 0 0-.531.531l-.791 1.37a1.45 1.45 0 0 0 0 1.452l.79 1.37c.26.448.74.727 1.26.727h4.84c.52 0 1-.275 1.26-.728l.79-1.37a1.45 1.45 0 0 0 0-1.451L5.086 7.083a1.46 1.46 0 0 0-1.26-.728h-1.58c-.52 0-1 .276-1.26.728l-.79 1.37a1.45 1.45 0 0 0 0 1.452m15.888 13.367 2.951-5.115c.217.125.469.196.728.196h1.582c.52 0 1-.275 1.26-.728l.79-1.37a1.45 1.45 0 0 0 0-1.451l-2.42-4.191a1.46 1.46 0 0 0-1.259-.728h-1.582c-.52 0-1 .276-1.259.728l-5.678 9.838a1.45 1.45 0 0 0 0 1.452l.79 1.37c.26.448.74.727 1.26.727h1.582c.52 0 1-.275 1.26-.728z',
  langgraph:
    'M6.099 6H17.9C21.264 6 24 8.692 24 12s-2.736 6-6.099 6H6.1C2.736 18 0 15.308 0 12s2.736-6 6.099-6zm5.419 9.3c.148.154.367.146.561.106l.002.001c.09-.072-.038-.163-.16-.25-.074-.052-.145-.102-.166-.147.068-.08-.133-.265-.289-.408a1.52 1.52 0 01-.15-.148c-.11-.119-.155-.268-.2-.418-.03-.1-.06-.2-.11-.292-.304-.694-.653-1.383-1.143-1.97-.315-.39-.674-.74-1.033-1.09a19.384 19.384 0 01-.683-.688c-.226-.229-.362-.511-.499-.794-.114-.236-.228-.473-.396-.68-.507-.735-2.107-.936-2.342.104 0 .032-.01.052-.039.073-.13.094-.245.2-.342.327-.238.326-.274.877.022 1.17l.001-.019c.01-.147.02-.286.139-.391.228.193.576.262.841.117.32.45.422.995.525 1.54.085.456.17.912.382 1.316l.014.022c.124.203.25.41.41.587.059.089.178.184.297.279.157.125.314.25.329.359v.143c-.001.285-.002.58.184.813.103.205-.15.41-.352.385-.112.015-.233-.014-.354-.042-.165-.04-.329-.078-.462-.003-.038.04-.091.04-.145.042-.064.002-.129.004-.167.07-.008.019-.026.04-.045.063-.042.05-.087.105-.033.146l.015-.01c.082-.062.16-.12.27-.084-.014.08.039.102.092.123l.027.012a.344.344 0 01-.008.056c-.009.045-.017.088.018.127a.598.598 0 00.046-.054c.037-.046.073-.092.139-.11.144.19.289.111.471.013.206-.111.459-.248.81-.055-.135-.006-.255.01-.345.12-.023.024-.042.052-.002.084.207-.132.294-.085.375-.04.06.032.115.063.212.024l.07-.036c.155-.083.314-.166.499-.137-.139.039-.188.125-.242.218-.026.047-.054.095-.094.14-.021.021-.03.046-.007.08.29-.023.4-.095.548-.192.07-.046.15-.099.261-.154.124-.075.248-.027.368.02.13.05.255.098.371-.014.037-.033.083-.034.129-.034.016 0 .033 0 .05-.002-.037-.19-.24-.188-.448-.186-.24.003-.483.006-.475-.289.222-.149.224-.407.226-.651 0-.06 0-.117.005-.173.163.09.336.16.508.229.162.065.323.13.474.21.158.25.404.58.732.558.008-.026.016-.047.026-.073.019.004.039.008.059.014.086.02.178.044.223-.056zm6.429-2.829c.19.186.447.29.716.29.269 0 .526-.104.716-.29a.98.98 0 00.297-.7.98.98 0 00-.297-.7 1.024 1.024 0 00-1.08-.224l-.58-.831-.405.272.583.835a.978.978 0 00.05 1.348zm-1.817-2.69a1.03 1.03 0 001.056-.095.991.991 0 00.363-.507.97.97 0 00-.016-.62.994.994 0 00-.39-.488 1.028 1.028 0 00-1.298.14.987.987 0 00-.263.856.98.98 0 00.187.42c.095.125.218.225.36.294zm0 5.752a1.032 1.032 0 001.056-.095.991.991 0 00.363-.507.97.97 0 00-.016-.62.994.994 0 00-.39-.488 1.027 1.027 0 00-1.298.14.986.986 0 00-.263.856.98.98 0 00.187.42c.095.125.218.225.36.294zm.93-3.516v-.492h-1.55a.977.977 0 00-.217-.404l.584-.847-.425-.276-.583.847a1.023 1.023 0 00-1.047.23.973.973 0 00-.296.696c0 .261.107.512.296.696a1.023 1.023 0 001.047.23l.583.847.42-.276-.579-.847a.977.977 0 00.217-.404h1.55z',
  codex:
    'M8.086.457a6.105 6.105 0 013.046-.415c1.333.153 2.521.72 3.564 1.7a.117.117 0 00.107.029c1.408-.346 2.762-.224 4.061.366l.063.03.154.076c1.357.703 2.33 1.77 2.918 3.198.278.679.418 1.388.421 2.126a5.655 5.655 0 01-.18 1.631.167.167 0 00.04.155 5.982 5.982 0 011.578 2.891c.385 1.901-.01 3.615-1.183 5.14l-.182.22a6.063 6.063 0 01-2.934 1.851.162.162 0 00-.108.102c-.255.736-.511 1.364-.987 1.992-1.199 1.582-2.962 2.462-4.948 2.451-1.583-.008-2.986-.587-4.21-1.736a.145.145 0 00-.14-.032c-.518.167-1.04.191-1.604.185a5.924 5.924 0 01-2.595-.622 6.058 6.058 0 01-2.146-1.781c-.203-.269-.404-.522-.551-.821a7.74 7.74 0 01-.495-1.283 6.11 6.11 0 01-.017-3.064.166.166 0 00.008-.074.115.115 0 00-.037-.064 5.958 5.958 0 01-1.38-2.202 5.196 5.196 0 01-.333-1.589 6.915 6.915 0 01.188-2.132c.45-1.484 1.309-2.648 2.577-3.493.282-.188.55-.334.802-.438.286-.12.573-.22.861-.304a.129.129 0 00.087-.087A6.016 6.016 0 015.635 2.31C6.315 1.464 7.132.846 8.086.457zm-.804 7.85a.848.848 0 00-1.473.842l1.694 2.965-1.688 2.848a.849.849 0 001.46.864l1.94-3.272a.849.849 0 00.007-.854l-1.94-3.393zm5.446 6.24a.849.849 0 000 1.695h4.848a.849.849 0 000-1.696h-4.848z',
}

function modelIcon(name: keyof typeof paths) {
  return function Icon({ style }: { style?: React.CSSProperties }) {
    return (
      <svg style={style} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d={paths[name]} fillRule="evenodd" clipRule="evenodd" />
      </svg>
    )
  }
}

const tools = {
  TypeScript: [SiTypescript, '#3178c6'],
  React: [SiReact, '#0789b5'],
  Python: [SiPython, '#3477aa'],
  SQL: [SiPostgresql, '#336791'],
  'Node.js': [SiNodedotjs, '#3c893c'],
  Firebase: [SiFirebase, '#ed650c'],
  Git: [SiGit, '#f05032'],
  Networking: [Network, '#5756c8'],
  Redes: [Network, '#5756c8'],
  'Google Sheets': [SiGooglesheets, '#168552'],
  'Google Drive': [SiGoogledrive, '#207ad8'],
  'Google Workspace': [SiGoogle, '#327fea'],
  'OAuth 2.0': [KeyRound, '#585754'],
  Vite: [SiVite, '#9065e9'],
  Vercel: [SiVercel, '#111111'],
  'Next.js': [SiNextdotjs, '#111111'],
  RAG: [Search, '#9445c4'],
  Embeddings: [Network, '#803fbd'],
  Pinecone: [Database, '#181823'],
  'IA local': [Bot, '#7135cc'],
  'Local AI': [Bot, '#7135cc'],
  IndexedDB: [Database, '#43558e'],
  'AI agents': [Bot, '#4770db'],
  'Agentes de IA': [Bot, '#4770db'],
  Automatización: [Workflow, '#0f7862'],
  Automation: [Workflow, '#0f7862'],
  GenAI: [Sparkles, '#5d55e1'],
  OpenAI: [SiOpenai, '#181818'],
  Ollama: [SiOllama, '#111111'],
  Claude: [SiClaude, '#cf664c'],
  Gemini: [SiGooglegemini, '#327ad8'],
  Codex: [modelIcon('codex'), '#0d68d3'],
  Qwen: [modelIcon('qwen'), '#6350ef'],
  LangGraph: [modelIcon('langgraph'), '#165952'],
  LaTeX: [SiLatex, '#0c6868'],
  Docker: [SiDocker, '#1d7dc8'],
  JavaScript: [SiJavascript, '#d0ae00'],
  GitHub: [SiGithub, '#151515'],
} as const

function TechIcon({ name }: { name: string }) {
  const [Logo, color] = Object.hasOwn(tools, name)
    ? tools[name as keyof typeof tools]
    : ([Code2, '#545e73'] as const)
  return <Logo aria-hidden="true" style={{ color, '--brand': color } as React.CSSProperties} />
}
export function TechTags({ tech }: { tech: readonly string[] }) {
  return (
    <ul className="tags techTags">
      {tech.map((name) => (
        <li key={name}>
          <TechIcon name={name} />
          {name}
        </li>
      ))}
    </ul>
  )
}

const concepts = ['Codex', 'Qwen', 'LangGraph'] as const

export function Stack() {
  const { t } = useSite()
  const [paused, setPaused] = useState(false)
  const languages = [
    'TypeScript',
    'React',
    'Python',
    'SQL',
    'Node.js',
    'Firebase',
    'Git',
    t('Redes', 'Networking'),
    'Vite',
    'Vercel',
  ]
  const toggle = paused
    ? t('Reanudar animación', 'Resume animation')
    : t('Pausar animación', 'Pause animation')
  return (
    <div className="toolkit">
      <div className="toolkitHeading">
        <h3>Tech stack</h3>
        <button
          type="button"
          className="loopPause"
          aria-label={toggle}
          title={toggle}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play /> : <Pause />}
        </button>
      </div>
      <LogoLoop
        logos={languages.map((name) => ({ title: name, node: <TechIcon name={name} /> }))}
        paused={paused}
        ariaLabel={t(
          'Lenguajes, frameworks e infraestructura',
          'Languages, frameworks and infrastructure',
        )}
        speed={36}
      />
      <div className="aiToolkit">
        <h3>{t('Gen-AI y agentes', 'Gen-AI & agents')}</h3>
        <TechTags tech={concepts} />
        <p>
          {t(
            'Programo con Codex y pruebo Qwen en local. Con LangGraph exploro cómo distribuir tareas y coordinar los handoffs entre agentes. Cada agente recibe las herramientas y los datos que necesita para continuar.',
            'I code with Codex and run Qwen locally. With LangGraph, I explore workload routing and agent handoffs that preserve task state.',
          )}
        </p>
      </div>
    </div>
  )
}
export function Bio() {
  const { t, c } = useSite()
  return (
    <div className="profileBio">
      <h2>{c.bio}</h2>
      <p>
        {t(
          'Soy Mario, tengo 18 años y estudio Economía. Mi formación en ',
          'I’m Mario, an 18-year-old economics student. My background in ',
        )}
        <strong>{t('matemáticas discretas', 'discrete mathematics')}</strong>
        {t(
          ' y mi experiencia como tutor me llevaron a crear ',
          ' and my experience as a tutor led me to build ',
        )}
        <mark>Cuantly</mark>.
      </p>
      <p>
        {t(
          'En Jarnes capacito a equipos para integrar IA en sus tareas diarias y medir el impacto en sus KPIs. También soy ',
          'At Jarnes, I train teams to integrate AI into their workflows and track its impact on their KPIs. I’m also an ',
        )}
        <strong>{t('contribuidor open source', 'open source contributor')}</strong>
        {t(' y cuento lo que aprendo mientras programo.', ' and I share what I learn as I code.')}
      </p>
      <a className="noteLink" href="https://github.com/MarioIbago" target="_blank" rel="noreferrer">
        <SiGithub aria-hidden="true" />
        GitHub <ArrowUpRight />
      </a>
    </div>
  )
}
