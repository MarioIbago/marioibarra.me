import { useEffect, useRef, useState } from 'react'
import { Brain, HeartPulse, Wind } from 'lucide-react'
import { useSite } from '../store'
import './SemanticMap.css'

type Vector = [number, number, number]
const sector = (2 * Math.PI) / 3

// The example uses unit vectors, so the dot product is the cosine similarity.
function unit(lon: number, lat: number): Vector {
  return [Math.sin(lon) * Math.cos(lat), Math.sin(lat), Math.cos(lon) * Math.cos(lat)]
}

function library() {
  const offsets = [
    [0.3, 0.15],
    [-0.42, 0.19],
    [0.02, -0.55],
  ]
  return [0, 1, 2].flatMap((group) =>
    offsets.map(([x, y], i) => {
      const a = 0.76 * group
      const lon = sector * group + x * Math.cos(a) - y * Math.sin(a)
      const lat = x * Math.sin(a) + y * Math.cos(a) + group * 0.04
      return { id: group * 3 + i, vector: unit(lon, lat) }
    }),
  )
}

const passages = library()

function project([x, y, z]: Vector, angle: number) {
  const depth = z * Math.cos(angle) + x * Math.sin(angle)
  return {
    x: Math.round(140 + 119 * (x * Math.cos(angle) - z * Math.sin(angle))),
    y: Math.round(140 - 119 * (y * Math.cos(0.1) - depth * Math.sin(0.1))),
    depth,
  }
}

function VectorGlobe({ topic, nearest }: { topic: number; nearest: number[] }) {
  const [angle, setAngle] = useState(0)
  const current = useRef(0)
  useEffect(() => {
    const start = current.current
    const delta = topic * sector - start
    const turn = Math.atan2(Math.sin(delta), Math.cos(delta))
    if (Math.abs(turn) < 0.001) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      current.current = topic * sector
      setAngle(current.current)
      return
    }
    const begin = performance.now()
    let frame: number
    function rotate(time: number) {
      const t = Math.min(1, Math.max(0, (time - begin) / 520))
      current.current = start + turn * t * t * (3 - 2 * t)
      setAngle(current.current)
      if (t < 1) frame = requestAnimationFrame(rotate)
    }
    frame = requestAnimationFrame(rotate)
    return () => cancelAnimationFrame(frame)
  }, [topic])

  const origin = project(unit(topic * sector, 0), angle)
  const dots = passages.map((p) => project(p.vector, angle))
  return (
    <svg className="semanticGlobe" viewBox="0 0 280 280" aria-hidden="true">
      <g fill="none" stroke="#8f70bc" strokeOpacity=".29" strokeWidth=".85">
        <circle cx="140" cy="140" r="119" />
        {[0, 1, 2, 3].map((i) => (
          <ellipse
            key={i}
            cx="140"
            cy="140"
            rx={Math.abs(Math.round(119 * Math.sin(angle + (i * Math.PI) / 4 + 0.25)))}
            ry="119"
          />
        ))}
        {[-0.8, -0.4, 0, 0.4, 0.8].map((y) => (
          <ellipse
            key={y}
            cx="140"
            cy={140 + y * 118}
            rx={Math.round(119 * Math.sqrt(1 - y * y))}
            ry={12 * Math.sqrt(1 - y * y)}
          />
        ))}
      </g>
      {dots.map(({ x, y, depth }, i) =>
        nearest.includes(i) ? null : (
          <circle key={i} cx={x} cy={y} r={depth > 0 ? 6 : 4.5} fill="#795ba5" opacity=".56" />
        ),
      )}
      {nearest.map((id) => (
        <line
          key={id}
          x1={origin.x}
          y1={origin.y}
          x2={dots[id].x}
          y2={dots[id].y}
          stroke="#7244ab"
          strokeDasharray="3 3"
        />
      ))}
      {nearest.map((id, i) => (
        <g key={id} transform={`translate(${dots[id].x} ${dots[id].y})`}>
          <circle r="13" fill="#663aa5" stroke="#fff" strokeWidth="2" />
          <text y="5" fontWeight="700" fontSize="15" textAnchor="middle" fill="white">
            {i + 1}
          </text>
        </g>
      ))}
      <circle cx={origin.x} cy={origin.y} r="13" fill="#078375" fillOpacity=".17" />
      <circle cx={origin.x} cy={origin.y} r="7" stroke="white" strokeWidth="2" fill="#007669" />
    </svg>
  )
}

export function SemanticMap() {
  const { t } = useSite()
  const [topic, select] = useState(0)
  const questions = [
    t('Señal nerviosa', 'Nerve signal'),
    t('Latido', 'Heartbeat'),
    t('Respiración', 'Breathing'),
  ]
  const titles = [
    t('Transmisión sináptica', 'Synaptic transmission'),
    t('Impulso eléctrico', 'Electrical impulse'),
    t('Estructura de la neurona', 'Neuron structure'),
    t('Ciclo cardíaco', 'Cardiac cycle'),
    t('Ritmo del corazón', 'Heart rhythm'),
    t('Anatomía del miocardio', 'Myocardial anatomy'),
    t('Ventilación pulmonar', 'Pulmonary ventilation'),
    t('Intercambio de gases', 'Gas exchange'),
    t('Anatomía del diafragma', 'Diaphragm anatomy'),
  ]
  const query = unit(topic * sector, 0)
  const matches = passages
    .map(({ id, vector }) => ({
      id,
      score: vector.reduce((sum, component, i) => sum + component * query[i], 0),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)

  return (
    <section className="semanticMap" aria-labelledby="semanticTitle">
      <h2 id="semanticTitle">{t('Búsqueda semántica en 3D', '3D semantic search')}</h2>
      <p>
        {t(
          'Los embeddings representan la consulta y cada fragmento de texto como vectores. Elige un tema para ver qué tres fragmentos se acercan más a su significado.',
          'Embeddings encode the query and each passage as vectors. Select a topic to retrieve the three passages closest in meaning.',
        )}
      </p>
      <div
        className="semanticTopics"
        role="group"
        aria-label={t('Elige una consulta', 'Choose a query')}
      >
        {[Brain, HeartPulse, Wind].map((Icon, i) => (
          <button key={i} type="button" aria-pressed={topic === i} onClick={() => select(i)}>
            <Icon aria-hidden="true" /> {questions[i]}
          </button>
        ))}
      </div>
      <div className="semanticData">
        <div className="semanticScene">
          <VectorGlobe topic={topic} nearest={matches.map((m) => m.id)} />
          <span>{t('Consulta', 'Query')}</span>
          <span>{t('Fragmentos', 'Passages')}</span>
        </div>
        <div className="semanticRanking" aria-live="polite" aria-atomic="true">
          <h3>{questions[topic]}</h3>
          <ol>
            {matches.map(({ id, score }, i) => (
              <li key={id}>
                <b aria-hidden="true">{i + 1}</b>
                {titles[id]}
                <strong>{score.toFixed(2)}</strong>
              </li>
            ))}
          </ol>
          <p>
            {t(
              'Cuanto más cerca de 1 está la similitud coseno, más se parecen los vectores.',
              'Cosine similarity approaches 1 as the vectors align more closely.',
            )}
          </p>
        </div>
      </div>
      <small>
        {t(
          'Visualización ilustrativa con nueve fragmentos y vectores sintéticos.',
          'Illustration using nine sample passages and synthetic vectors.',
        )}
      </small>
    </section>
  )
}
