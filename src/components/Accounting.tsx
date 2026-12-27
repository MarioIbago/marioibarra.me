import { useId, useState } from 'react'
import {
  ArrowDownLeft,
  ArrowUpRight,
  CalendarDays,
  ChevronRight,
  Equal,
  House,
  Landmark,
  List,
  Moon,
  PiggyBank,
  Sun,
  Wallet,
} from 'lucide-react'
import { useSite } from '../store'
import './Accounting.css'

// Synthetic example only. The portfolio has no connection to the local ledger.
const months = [
  [1450, -360, 790, -200, 320, -280, 450, -210],
  [630, -130, 950, -320, 550, -380, 840, -170],
  [980, -290, 580, -460, 1420, -160, 610, -290],
]
const cash = new Intl.NumberFormat('es-MX', {
  style: 'currency',
  currency: 'MXN',
  maximumFractionDigits: 0,
})
const total = (items: number[]) => items.reduce((sum, x) => sum + x, 0)

function Trend({ values }: { values: number[] }) {
  const id = useId()
  const points = [0, ...values.map((_, i) => total(values.slice(0, i + 1)))]
  const path = points
    .map((n, i) => (i ? 'L' : 'M') + i * 30 + ' ' + (74 - (n / Math.max(...points)) * 64))
    .join(' ')
  return (
    <svg className="accTrend" viewBox="0 0 240 82" aria-hidden="true">
      <defs>
        <linearGradient id={id} x2="0" y2="1">
          <stop stopColor="currentColor" stopOpacity=".4" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[16, 42, 68].map((y) => (
        <path
          key={y}
          d={'M0 ' + y + 'H240'}
          stroke="currentColor"
          opacity=".27"
          strokeDasharray="3 4"
        />
      ))}
      <path fill={'url(#' + id + ')'} d={path + 'L240 82H0Z'} />
      <path fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" d={path} />
      <circle cx="240" cy={74 - (total(values) / Math.max(...points)) * 64} r="4" fill="white" />
    </svg>
  )
}

type Band = { label: string; amount: number; color: string }
function Flow({ left, right }: { left: Band[]; right: Band[] }) {
  const sum = total(left.map((row) => row.amount))
  const column = (items: Band[], side: 'left' | 'right') => {
    let offset = 0
    return items.map(({ label, amount, color }, i) => {
      const y = 24 + offset + (50 * amount) / sum
      offset += (100 * amount) / sum
      const target = y - 24 + ((i + 1) * 48) / (items.length + 1)
      const d =
        side === 'left'
          ? 'M0 ' + target + ' C48 ' + target + ' 48 ' + y + ' 94 ' + y
          : 'M94 ' + y + ' C140 ' + y + ' 140 ' + target + ' 188 ' + target
      return (
        <path key={label} d={d} stroke={color} strokeWidth={(100 * amount) / sum} opacity=".55" />
      )
    })
  }
  const labels = (items: Band[]) => (
    <div>
      {items.map(({ label, amount, color }) => (
        <span key={label}>
          <i style={{ background: color }} />
          {label}
          <b>{cash.format(amount)}</b>
        </span>
      ))}
    </div>
  )
  return (
    <div className="accFlow">
      {labels(left)}
      <svg viewBox="0 0 188 148" aria-hidden="true" fill="none" preserveAspectRatio="none">
        {column(left, 'left')}
        {column(right, 'right')}
        <rect x="91" y="24" width="6" height="100" fill="currentColor" rx="2" />
      </svg>
      {labels(right)}
    </div>
  )
}

export function Accounting() {
  const { t } = useSite()
  const [month, setMonth] = useState(2)
  const [ledger, setLedger] = useState(false)
  const [dark, setDark] = useState(false)
  const periods = [t('Enero', 'January'), t('Febrero', 'February'), t('Marzo', 'March')]
  const entries = months[month]
  const income = total(entries.filter((x) => x > 0))
  const spent = -total(entries.filter((x) => x < 0))
  const net = income - spent
  const balance = 4000 + total(months.slice(0, month + 1).flat())
  const summary = t('Resumen', 'Overview'),
    movements = t('Movimientos', 'Transactions')
  const left = [
    { label: t('Tienda', 'Store'), amount: entries[0] + entries[4], color: '#3488bf' },
    { label: t('Talleres', 'Workshops'), amount: entries[2] + entries[6], color: '#8873d7' },
  ]
  const right = [
    { label: t('Material', 'Supplies'), amount: -entries[1] - entries[5], color: '#cf7648' },
    { label: t('Envíos', 'Shipping'), amount: -entries[3] - entries[7], color: '#e38d9b' },
    { label: t('Flujo neto', 'Net flow'), amount: net, color: '#2ab184' },
  ]
  const titles = [left[0].label, right[0].label, left[1].label, right[1].label]
  const rows = entries
    .map((amount, i) => ({ amount, day: 2 + i * 3, label: titles[i % 4] }))
    .reverse()
  const heading = t('Mi contabilidad', 'My accounts')
  const caption = t('Datos de ejemplo', 'Sample data')
  return (
    <figure className={'accounting' + (dark ? ' accDark' : '')} aria-label={heading}>
      <div className="accShell">
        <div className="accNav">
          <strong>
            <svg viewBox="0 0 48 32" aria-hidden="true">
              <path
                fill="currentColor"
                d="M1 29 11 5Q12 3 14 3H18L28 24Q27 26 25 26H21L14.5 13 8.5 27Q8 29 6 29Z"
              />
              <path
                fill="#198b5a"
                d="M21 26 31 4Q31.5 3 33 3H36L47 29H41Q39 29 38 27L33 14 28 25Q27 26 25 26Z"
              />
            </svg>
            {heading}
          </strong>
          <div className="accSwitch">
            <button aria-pressed={!ledger} onClick={() => setLedger(false)}>
              <House />
              {summary}
            </button>
            <button aria-pressed={ledger} onClick={() => setLedger(true)}>
              <List />
              {movements}
            </button>
          </div>
          <div className="accAppear">
            <span>{caption}</span>
            <button
              aria-label={t('Tema oscuro', 'Dark theme')}
              aria-pressed={dark}
              onClick={() => setDark(!dark)}
            >
              {dark ? <Sun /> : <Moon />}
            </button>
          </div>
        </div>
        <div className="accBody">
          <div className="accPeriod">
            <b>{ledger ? movements : summary}</b>
            <label>
              <CalendarDays />
              <select
                aria-label={t('Periodo contable', 'Accounting period')}
                value={month}
                onChange={(e) => setMonth(Number(e.target.value))}
              >
                {periods.map((m, i) => (
                  <option value={i} key={i}>
                    {m}
                  </option>
                ))}
              </select>
            </label>
            <span>MXN</span>
          </div>
          {!ledger && (
            <>
              <div className="accHero">
                <div aria-live="polite">
                  {t('Saldo al corte', 'Closing balance')}
                  <strong>{cash.format(balance)}</strong>
                </div>
                <Trend values={entries} />
                <div className="accMetrics">
                  <div>
                    <ArrowDownLeft />
                    {t('Entradas', 'Inflow')}
                    <b>{cash.format(income)}</b>
                  </div>
                  <div>
                    <ArrowUpRight />
                    {t('Gastos', 'Expenses')}
                    <b>{cash.format(spent)}</b>
                  </div>
                  <div>
                    <Equal />
                    {right[2].label}
                    <b>{cash.format(net)}</b>
                  </div>
                </div>
              </div>
              <div className="accPanel">
                <strong>{t('Mis cuentas', 'Accounts')}</strong>
                {[
                  { Icon: Landmark, label: t('Banco', 'Bank'), value: balance - 1960 },
                  { Icon: PiggyBank, label: t('Ahorro', 'Savings'), value: 1650 },
                  { Icon: Wallet, label: t('Efectivo', 'Cash'), value: 310 },
                ].map(({ Icon, label, value }) => (
                  <div className="accRow" key={label}>
                    <i>
                      <Icon />
                    </i>
                    {label}
                    <b>{cash.format(value)}</b>
                  </div>
                ))}
              </div>
              <div className="accPanel">
                <strong>{t('Flujo del dinero', 'Cash flow')}</strong>
                <Flow left={left} right={right} />
              </div>
            </>
          )}
          <div className={'accPanel' + (ledger ? ' accLedger' : '')}>
            {!ledger && <strong>{t('Últimos movimientos', 'Latest transactions')}</strong>}
            {rows.slice(0, ledger ? rows.length : 3).map(({ day, label, amount }) => (
              <div className={'accRow' + (amount < 0 ? ' accOut' : '')} key={day}>
                <i>{amount < 0 ? <ArrowUpRight /> : <ArrowDownLeft />}</i>
                {label}
                {ledger && (
                  <small>
                    {day} {periods[month].slice(0, 3)}
                  </small>
                )}
                <b>
                  {amount > 0 ? '+' : ''}
                  {cash.format(amount)}
                </b>
              </div>
            ))}
            <button className="accLink" onClick={() => setLedger(!ledger)}>
              {ledger
                ? t('Volver al resumen', 'Back to overview')
                : t('Ver movimientos', 'View transactions')}
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>
      <figcaption>
        {caption} ·{' '}
        {t(
          'Cambia de mes para ver cómo se mueve el dinero.',
          'Switch months to see how the money moves.',
        )}
      </figcaption>
    </figure>
  )
}
