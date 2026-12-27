import { useState } from 'react'
import { ArrowUpRight, Check, CircleCheck, CircleAlert, Link2 } from 'lucide-react'
import type { Post } from '../content'
import { PostDetails } from '../pages/Journal'
import { useSite } from '../store'
import './HarnessArticle.css'

function InvoiceCheck() {
  const { t } = useSite()
  const [selected, setSelected] = useState(0)
  const cases = [
    { label: t('Duplicada', 'Duplicate'), total: 600000, recorded: true },
    { label: t('Diferencia', 'Mismatch'), total: 625000, recorded: false },
    { label: t('Coincide', 'Match'), total: 600000, recorded: false },
  ]
  const { total, recorded } = cases[selected]
  const expected = 48 * 12500
  const difference = total - expected
  const ready = !recorded && difference === 0
  const pesos = (cents: number) => '$' + (cents / 100).toLocaleString('en-US')
  const outcome = recorded
    ? t(
        'El folio F-218 ya existe para este proveedor. El agente muestra el registro anterior y se detiene.',
        'Invoice F-218 is already on file for this supplier. The agent returns the existing entry and stops.',
      )
    : difference
      ? t(
          `La factura excede el pedido por ${pesos(difference)}. Compras recibe ambos documentos para aclarar la diferencia.`,
          `The invoice exceeds the order by ${pesos(difference)}. Purchasing receives both documents to investigate.`,
        )
      : t(
          'El folio es nuevo y los importes coinciden. Contabilidad recibe el borrador para revisarlo.',
          'The invoice number is new and the amounts match. Accounting receives a draft for review.',
        )

  return (
    <div className="invoiceDemo">
      <h3>{t('Prueba tres escenarios', 'Try three scenarios')}</h3>
      <div role="group" aria-label={t('Escenario de facturación', 'Invoice scenario')}>
        {cases.map(({ label }, i) => (
          <button key={label} aria-pressed={i === selected} onClick={() => setSelected(i)}>
            {label}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <dl>
          <div>
            <dt>{t('Pedido', 'Purchase order')}</dt>
            <dd>{pesos(expected)}</dd>
          </div>
          <div>
            <dt>{t('Factura F-218', 'Invoice F-218')}</dt>
            <dd>{pesos(total)}</dd>
          </div>
        </dl>
        <div className={ready ? 'invoiceReady' : 'invoiceHold'}>
          {ready ? <CircleCheck aria-hidden="true" /> : <CircleAlert aria-hidden="true" />}
          {outcome}
        </div>
      </div>
      <small>{t('Simulación local · Importes en MXN', 'Local simulation · Amounts in MXN')}</small>
    </div>
  )
}

const papers = [
  {
    id: '2406.12045',
    authors: 'Yao, S., Shinn, N., Razavi, P., & Narasimhan, K. (2024).',
    title: 'τ-bench: A benchmark for tool-agent-user interaction in real-world domains',
  },
  {
    id: '2605.27922',
    authors:
      'Yao, Y., Tan, X., Liu, C.-H., Li, Y., Wang, Z., Lv, Z., Yu, W., Tan, Z., Tian, Y., Sun, L., Zhang, X., Zhao, G., & Yang, T. (2026).',
    title: 'Harness-Bench: Evaluating agent harnesses across models and realistic workflows',
  },
  {
    id: '2605.13357',
    authors: 'Zhong, H., & Zhu, S. (2026).',
    title: 'AI harness engineering: A runtime substrate for foundation-model software agents',
  },
]

function ShareArticle() {
  const { t } = useSite()
  const [copied, setCopied] = useState(false)
  const [fallback, setFallback] = useState('')
  async function copy() {
    const link = location.origin + location.pathname
    try {
      await navigator.clipboard.writeText(link)
      setCopied(true)
      setTimeout(() => setCopied(false), 2300)
    } catch {
      setFallback(link)
    }
  }
  return (
    <div className="actions">
      <button onClick={copy} aria-live="polite">
        {copied ? <Check /> : <Link2 />}
        {copied ? t('Copiado', 'Copied') : t('Copiar enlace', 'Copy link')}
      </button>
      {fallback && <span className="fallback">{fallback}</span>}
    </div>
  )
}

export function HarnessArticle({ post }: { post: Post }) {
  const { t, href } = useSite()
  return (
    <article className="harnessArticle">
      <span className="journalMeta">
        {post.category} · {post.tech} · {t('Español', 'English')}
      </span>
      <h1>{post.title}</h1>
      <div className="journalInfo">
        <a rel="author" href={href('about')}>
          {post.author}
        </a>
        <PostDetails post={post} />
      </div>
      <p>{post.paragraphs[0]}</p>
      <p>
        {t('Un ', 'An ')}
        <strong>AI harness</strong>
        {t(
          ' es el software que controla cómo opera un agente. Determina qué información recibe el modelo, qué herramientas puede usar y qué comprobaciones debe superar cada acción. También guarda el estado de la tarea y decide cuándo detenerla ',
          ' controls how an agent operates. It determines what context the model receives, which tools it can call and which checks an action must pass. It also tracks task state and decides when to stop ',
        )}
        <a href="#ref-2605.13357">(Zhong &amp; Zhu, 2026)</a>.
      </p>
      <p>{post.paragraphs[1]}</p>
      <h2>{t('Una factura, dos controles', 'One invoice, two checks')}</h2>
      <p>
        {t(
          'Supongamos que una empresa pidió 48 cajas a $125 cada una, con todos los cargos incluidos. El modelo extrae los datos del PDF. El harness consulta si ya existe ese folio para el mismo proveedor y compara el total con los $6,000 del pedido. Una función hace la cuenta en centavos enteros.',
          'Suppose a company orders 48 boxes for MX$125 each, all charges included. The model extracts the invoice details from the PDF. The harness checks whether that supplier’s invoice number is already on file and compares the total with the MX$6,000 order. A function handles the arithmetic in integer cents.',
        )}
      </p>
      <InvoiceCheck />
      <p>
        {t(
          'Para este flujo limitaría los permisos del agente a consultar pedidos y preparar borradores. ',
          'For this workflow I’d give the agent permission to look up orders and prepare drafts. ',
        )}
        <strong>{t('Contabilidad autoriza el registro.', 'Accounting approves the entry.')}</strong>{' '}
        {t(
          'Si dos correos llegan al mismo tiempo, ambos podrían pasar la consulta inicial. Por eso también exigiría que la base de datos acepte un solo registro por proveedor y folio en este ejemplo.',
          'If both emails arrive at once, both might pass the initial lookup. That’s why I’d also enforce a unique constraint on the supplier and invoice number in this example.',
        )}
      </p>
      <h2>{t('Qué mediría al cierre de 2026', 'What I’d measure at the end of 2026')}</h2>
      <p>
        {t(
          'En octubre, la segunda versión de Harness-Bench presentó resultados de 5,194 ejecuciones en 106 tareas. La tasa de finalización y los tipos de error variaron entre las combinaciones de modelo y harness ',
          'The October revision of Harness-Bench reported results from 5,194 runs across 106 tasks. Completion rates and failure patterns varied across model and harness pairings ',
        )}
        <a href="#ref-2605.27922">(Y. Yao et al., 2026)</a>.{' '}
        {t(
          'Para elegir un modelo para la empresa, lo probaría con las herramientas y los permisos que tendrá en producción.',
          'That’s why I’d evaluate a model with the tools and permissions it will have in production.',
        )}
      </p>
      <p>
        {t(
          'Tomaría una idea de τ-bench, donde los investigadores comparan el estado final de una base de datos con el resultado esperado y repiten las pruebas para medir la consistencia ',
          'I’d borrow a method from τ-bench, where researchers compare the final database state with a target state and repeat trials to measure consistency ',
        )}
        <a href="#ref-2406.12045">(S. Yao et al., 2024)</a>.
      </p>
      <p>
        {t(
          'Repetiría la prueba con el mismo lote de facturas y el mismo modelo, cambiando un control a la vez. Contaría cuántos duplicados llegaron a revisión, cuántas facturas válidas quedaron bloqueadas y cuántos minutos dedicó el equipo a resolver cada excepción.',
          'I’d rerun the same invoice batch with the same model, changing one control at a time. I’d count duplicate drafts reaching reviewers, valid invoices incorrectly held and the minutes the team spent resolving each exception.',
        )}
      </p>
      <section className="harnessResearch">
        <h2>{t('Referencias', 'References')}</h2>
        {papers.map(({ id, title, authors }) => (
          <a
            key={id}
            id={'ref-' + id}
            href={'https://arxiv.org/abs/' + id}
            target="_blank"
            rel="noreferrer"
            lang="en"
          >
            <span>
              {authors} <cite>{title}</cite>. arXiv.
              <span className="paperDoi">
                https://doi.org/10.48550/arXiv.{id} <ArrowUpRight aria-hidden="true" />
              </span>
            </span>
          </a>
        ))}
      </section>
      <div className="harnessFooter">
        <a className="noteLink" href={href('lab')}>
          {t('Explorar mi Home Lab', 'Explore my Home Lab')} <ArrowUpRight />
        </a>
        <ShareArticle />
      </div>
    </article>
  )
}
