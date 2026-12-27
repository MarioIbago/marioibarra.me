import { Award, Medal, Trophy, ArrowUpRight } from 'lucide-react'
import { useSite } from '../store'
import { linkedin } from '../content'
import './Honors.css'

export function Honors() {
  const { t } = useSite()
  return (
    <section className="honors">
      <div className="projectHeading">
        <h2>{t('Reconocimientos', 'Recognition')}</h2>
        <a className="noteLink" href={linkedin} target="_blank" rel="noreferrer">
          LinkedIn <ArrowUpRight />
        </a>
      </div>
      <div className="awardList">
        <article>
          <Trophy aria-hidden="true" />
          <div>
            <small>InnovaFest Monterrey · 2026</small>
            <h3>
              {t(
                'Finalista del Premio a la Innovación Mexicana',
                'Mexican Innovation Award finalist',
              )}
            </h3>
            <p>
              {t(
                'Cuantly fue finalista en Transformación Digital e Inteligencia Artificial. La convocatoria recibió ',
                'Cuantly was a finalist in Digital Transformation and AI. The competition received ',
              )}
              <strong>{t('+2,900 proyectos', '+2,900 entries')}</strong>.
            </p>
            <a
              href="https://www.gob.mx/se/prensa/la-secretaria-de-economia-premia-a-24-talentos-en-innovafest?idiom=es-MX"
              className="noteLink"
              target="_blank"
              rel="noreferrer"
            >
              Secretaría de Economía <ArrowUpRight />
            </a>
          </div>
        </article>
        <article>
          <Medal aria-hidden="true" />
          <div>
            <small>Entrepreneurs’ Organization · Monterrey</small>
            <h3>{t('3.er lugar estatal', '3rd place in the state round')}</h3>
            <p>
              {t(
                'Presenté Cuantly en la etapa estatal de los Global Student Entrepreneur Awards (GSEA), con sede en Monterrey.',
                'I pitched Cuantly at the state round of the Global Student Entrepreneur Awards (GSEA) in Monterrey.',
              )}
            </p>
          </div>
        </article>
        <article>
          <Award aria-hidden="true" />
          <div>
            <small>{t('Categoría CREA · 2026', 'CREA category · 2026')}</small>
            <h3>
              {t('Finalista de la Cátedra Jorge L. Garza', 'Cátedra Jorge L. Garza finalist')}
            </h3>
          </div>
        </article>
      </div>
    </section>
  )
}
