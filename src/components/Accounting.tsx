import { useId, useState } from 'react'
import {
  ArrowDownLeft,
  ArrowUpRight,
  CalendarDays,
  ChevronRight,
  ChartPie,
  CircleCheck,
  Copy,
  Equal,
  FileCheck2,
  Layers,
  Package,
  ReceiptText,
  ScanLine,
  Store,
  Tag,
  Truck,
  Undo2,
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
    .map(
      (n, i) =>
        (i ? 'L' : 'M') + (i * 240) / values.length + ' ' + (74 - (n / Math.max(...points)) * 64),
    )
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

type View = 'overview' | 'ledger' | 'expenses' | 'ticket'
type Category = 0 | 1
const ticketAmount = 232
const merchant = 'Papel Norte'
const expenseDays = [5, 11, 17, 23, 25]
const colors = ['#f5b079', '#b5a3ff']

function Expenses({
  expenses,
  categories,
  previous,
  period,
  endDay,
  onTicket,
}: {
  expenses: { amount: number; category: Category; name: string }[]
  categories: Band[]
  previous: number
  period: string
  endDay: number
  onTicket: () => void
}) {
  const { t } = useSite()
  const spent = total(expenses.map(({ amount }) => amount))
  const change = previous && Math.round((spent / previous - 1) * 100)
  const share = (categories[0].amount / spent) * 100
  const weeks = ['01–07', '08–14', '15–21', '22–' + endDay].map((label, i) => {
    const amounts = expenses.slice(i, i === 3 ? undefined : i + 1)
    return { label, amounts, sum: total(amounts.map((row) => row.amount)) }
  })
  const peak = Math.max(...weeks.map((w) => w.sum))
  return (
    <>
      <div className="accHero accSpending">
        <div>
          {t('Gasto mensual', 'Monthly spending')}
          <strong>{cash.format(spent)}</strong>
          {previous > 0 && (
            <span className="accComparison">
              <b>
                {change > 0 ? '+' : ''}
                {change}%
              </b>
              {t('vs. mes anterior', 'vs. last month')}
            </span>
          )}
        </div>
        <div className="accWeeks">
          {weeks.map(({ label, sum, amounts }) => (
            <div className="accWeek" key={label}>
              <b>{cash.format(sum)}</b>
              <div style={{ height: (sum / peak) * 70 + '%' }}>
                {amounts.map(({ amount, category }, i) => (
                  <span key={i} style={{ flex: amount, background: colors[category] }} />
                ))}
              </div>
              <small>{label}</small>
            </div>
          ))}
        </div>
      </div>
      <div className="accPanel">
        <strong>{t('Por categoría', 'By category')}</strong>
        <div className="accBreakdown">
          <div
            className="accRing"
            aria-hidden="true"
            style={{
              background: `conic-gradient(${colors[0]} 0 ${share}%, ${colors[1]} ${share}% 100%)`,
            }}
          />
          <div>
            {categories.map(({ label, amount }, i) => (
              <div key={label}>
                <i style={{ background: colors[i] }} />
                {label}
                <b>
                  {cash.format(amount)} <small>{Math.round((amount / spent) * 1000) / 10}%</small>
                </b>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="accPanel accLedger">
        <strong className="accDetailTitle">
          {t('Detalle de gastos', 'Expense details')}
          <button onClick={onTicket}>
            <ScanLine />
            {t('Ver ticket', 'View receipt')}
          </button>
        </strong>
        {expenses
          .map(({ amount, name, category }, i) => (
            <div className="accRow accOut accExpenseRow" key={i}>
              <i>{category === 0 ? <Package /> : <Truck />}</i>
              <span>{name}</span>
              <small>
                <i style={{ background: colors[category] }} />
                {categories[category].label}
              </small>
              <small>
                {expenseDays[i]} {period.slice(0, 3)}
              </small>
              <b>{cash.format(-amount)}</b>
            </div>
          ))
          .reverse()}
      </div>
    </>
  )
}

function Ticket({
  month,
  period,
  categories,
  saved,
  onSave,
  onExpenses,
}: {
  month: number
  period: string
  categories: Band[]
  saved?: Category
  onSave: (category?: Category) => void
  onExpenses: () => void
}) {
  const { t } = useSite()
  const [category, setCategory] = useState<Category>(saved ?? 0)
  const [copyLabel, setCopyLabel] = useState<'ready' | 'copied' | 'manual'>('ready')
  const folio = 'PN-0' + (month + 1) + '427'
  const date = t('25 de ' + period.toLowerCase(), period + ' 25')
  const request = t(
    `Hola, ¿podrían emitir la factura de mi compra en ${merchant} del ${date}? El folio es ${folio} y el total fue de ${cash.format(ticketAmount)} MXN. Gracias.`,
    `Hello, could you issue an invoice for my ${date} purchase at ${merchant}? The receipt number is ${folio} and the total was ${cash.format(ticketAmount)} MXN. Thank you.`,
  )
  async function copyRequest() {
    try {
      await navigator.clipboard.writeText(request)
      setCopyLabel('copied')
    } catch {
      setCopyLabel('manual')
    }
  }
  return (
    <>
      <div className="accPanel accScan">
        <strong>
          <ScanLine />
          {t('Ticket precargado', 'Preloaded receipt')}
        </strong>
        <div className="accPhoto">
          <div className="accPaper">
            <b>
              <Layers />
              {merchant}
            </b>
            <span>{date} · 12:48</span>
            <span>
              {t('Folio', 'No.')} {folio}
            </span>
            <div>
              <span>
                2 × {t('Libreta', 'Notebook')} <span>$144.00</span>
              </span>
              <span>
                1 × {t('Papel', 'Paper')} <span>$88.00</span>
              </span>
            </div>
            <div>
              <span>
                Subtotal <span>$200.00</span>
              </span>
              <span>
                {t('IVA', 'VAT')} <span>$32.00</span>
              </span>
            </div>
            <strong>
              TOTAL <span>{cash.format(ticketAmount)}.00</span>
            </strong>
            <div className="accBarcode" />
          </div>
        </div>
      </div>
      <div className="accPanel accReview" aria-live="polite">
        {saved === undefined ? (
          <>
            <strong>{t('Datos del ticket', 'Receipt details')}</strong>
            <div className="accRow">
              <i>
                <Store />
              </i>
              {t('Comercio', 'Merchant')}
              <b>{merchant}</b>
            </div>
            <div className="accRow">
              <i>
                <CalendarDays />
              </i>
              {t('Fecha', 'Date')}
              <b>{date}</b>
            </div>
            <div className="accRow">
              <i>
                <ReceiptText />
              </i>
              {t('Folio', 'Receipt no.')}
              <b>{folio}</b>
            </div>
            <label className="accRow">
              <i>
                <Tag />
              </i>
              {t('Categoría', 'Category')}
              <select
                value={category}
                onChange={(e) => setCategory(Number(e.target.value) as Category)}
              >
                {categories.map(({ label }, i) => (
                  <option value={i} key={label}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
            <div className="accRow accTicketTotal">
              {t('Total del gasto', 'Total expense')}
              <b>{cash.format(ticketAmount)}</b>
            </div>
            <button className="accPrimary" onClick={() => onSave(category)}>
              <FileCheck2 />{' '}
              {t('Registrar y preparar factura', 'Record and prepare invoice request')}
            </button>
          </>
        ) : (
          <>
            <strong className="accSaved">
              <CircleCheck />
              {t('Gasto registrado', 'Expense recorded')}
            </strong>
            <div className="accRow">
              <i>
                <Tag />
              </i>
              {categories[saved].label}
              <b>{cash.format(ticketAmount)}</b>
            </div>
            <strong>{t('Solicitud de factura', 'Invoice request')}</strong>
            <div className="accRequest">{request}</div>
            <button className="accPrimary" onClick={copyRequest}>
              <Copy />
              {copyLabel === 'copied'
                ? t('Solicitud copiada', 'Request copied')
                : copyLabel === 'manual'
                  ? t('Selecciona y copia el texto', 'Select and copy the text')
                  : t('Copiar solicitud', 'Copy request')}
            </button>
            <div className="accTicketActions">
              <button
                className="accLink"
                onClick={() => {
                  onSave()
                  setCopyLabel('ready')
                }}
              >
                <Undo2 />
                {t('Deshacer', 'Undo')}
              </button>
              <button className="accLink" onClick={onExpenses}>
                {t('Ver gastos', 'View expenses')}
                <ChevronRight />
              </button>
            </div>
          </>
        )}
        <small>
          {t(
            'Los cambios solo duran mientras tengas abierta esta vista.',
            'Changes last only while this view is open.',
          )}
        </small>
      </div>
    </>
  )
}

export function Accounting() {
  const { t } = useSite()
  const [month, setMonth] = useState(2)
  const [view, setView] = useState<View>('overview')
  const [receipts, setReceipts] = useState<Partial<Record<number, Category>>>({})
  const ledger = view === 'ledger'
  const [dark, setDark] = useState(true)
  const periods = [t('Enero', 'January'), t('Febrero', 'February'), t('Marzo', 'March')]
  const history = months.map((items, i) =>
    receipts[i] === undefined ? items : [...items, -ticketAmount],
  )
  const entries = history[month]
  const income = total(entries.filter((x) => x > 0))
  const spent = -total(entries.filter((x) => x < 0))
  const net = income - spent
  const balance = 33000 + total(history.slice(0, month + 1).flat())
  const views = [
    { id: 'overview', label: t('Resumen', 'Overview'), Icon: House },
    { id: 'ledger', label: t('Movimientos', 'Transactions'), Icon: List },
    { id: 'expenses', label: t('Gastos', 'Expenses'), Icon: ChartPie },
    { id: 'ticket', label: t('Subir ticket', 'Upload receipt'), Icon: ScanLine },
  ] as const
  const names = ['Papel Norte', 'Envíos Río', 'Casa Tinta', 'Ruta Express', merchant]
  const expenses = entries
    .filter((x) => x < 0)
    .map((x, i) => ({
      name: names[i],
      amount: -x,
      category: (i === 4 ? receipts[month] : i % 2) as Category,
    }))
  const byCategory = (id: Category) =>
    total(expenses.filter((item) => id === item.category).map((item) => item.amount))
  const left = [
    { label: t('Tienda', 'Store'), amount: entries[0] + entries[4], color: '#3488bf' },
    { label: t('Talleres', 'Workshops'), amount: entries[2] + entries[6], color: '#8873d7' },
  ]
  const right = [
    { label: t('Material', 'Supplies'), amount: byCategory(0), color: '#cf7648' },
    { label: t('Envíos', 'Shipping'), amount: byCategory(1), color: '#e38d9b' },
    { label: t('Flujo neto', 'Net flow'), amount: net, color: '#2ab184' },
  ]
  const titles = [left[0].label, right[0].label, left[1].label, right[1].label]
  const rows = entries
    .map((amount, i) => ({
      amount,
      day: i === 8 ? 25 : 2 + i * 3,
      label: i === 8 ? merchant : titles[i % 4],
    }))
    .reverse()
  const heading = 'Billqo'

  return (
    <figure className={'accounting' + (dark ? ' accDark' : '')} aria-label={heading}>
      <div className="accShell">
        <div className="accNav">
          <strong>
            <img src="/marks/billqo.svg" alt="" width="32" height="32" />
            {heading}
          </strong>
          <div className="accSwitch">
            {views.map(({ id, label, Icon }) => (
              <button key={id} aria-pressed={view === id} onClick={() => setView(id)}>
                <Icon />
                {label}
              </button>
            ))}
          </div>
          <div className="accAppear">
            <span>Mario</span>
            <button
              aria-label={t('Tema oscuro', 'Dark theme')}
              aria-pressed={dark}
              onClick={() => setDark(!dark)}
            >
              {dark ? <Sun /> : <Moon />}
            </button>
          </div>
        </div>
        <div className={'accBody acc-' + view}>
          <div className="accPeriod">
            <b>{views.find(({ id }) => id === view)?.label}</b>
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
          {view === 'expenses' && (
            <Expenses
              expenses={expenses}
              categories={right.slice(0, 2)}
              previous={month > 0 ? -total(history[month - 1].filter((x) => x < 0)) : 0}
              period={periods[month]}
              endDay={month === 1 ? 28 : 31}
              onTicket={() => setView('ticket')}
            />
          )}
          {view === 'ticket' && (
            <Ticket
              key={month}
              month={month}
              period={periods[month]}
              categories={right.slice(0, 2)}
              saved={receipts[month]}
              onSave={(value) => setReceipts({ ...receipts, [month]: value })}
              onExpenses={() => setView('expenses')}
            />
          )}
          {view === 'overview' && (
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
          {(ledger || view === 'overview') && (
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
              <button className="accLink" onClick={() => setView(ledger ? 'overview' : 'ledger')}>
                {ledger
                  ? t('Volver al resumen', 'Back to overview')
                  : t('Ver movimientos', 'View transactions')}
                <ChevronRight />
              </button>
            </div>
          )}
        </div>
      </div>
      <figcaption>{t('Vista interactiva', 'Interactive preview')}</figcaption>
    </figure>
  )
}
