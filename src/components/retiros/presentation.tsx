import { useCallback, useEffect, useRef, useState } from 'react';
import { RETREAT_NAME, retreatAbout, retreatFacts, ui } from '@/data/retreat';
import { useLang } from '@/lib/i18n';
import { OverviewDialog } from '@/components/retiros/overview-dialog';

/**
 * Página Retiros: portada (réplica de la portada del Master Document) y, debajo,
 * el único retiro disponible por ahora: Oropéndola One to One.
 */
export function RetreatPresentation() {
  const { lang } = useLang();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const block = useRef<HTMLElement>(null);

  // El bloque del retiro entra como los servicios: foto desde la izquierda y texto desde la derecha,
  // con desvanecido, al llegar a la pantalla. Una sola vez.
  useEffect(() => {
    const node = block.current;
    if (!node) return;
    const show = () => node.classList.add('is-in');
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      show();
      return;
    }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        show();
        observer.disconnect();
      }
    }, { threshold: 0.18, rootMargin: '0px 0px -6% 0px' });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <main className="retreats-page">
      {/* Los textos de la portada se dejan en inglés, igual que en el documento original. */}
      <section className="retreat-cover" aria-label="Oropéndola Retreats">
        <div className="rc-center">
          <h1>
            <img src="/img/oropendola-wordmark.svg" alt="Oropéndola Retreats" />
          </h1>
          <p className="rc-sub">An Arenal Holístico Experience</p>
        </div>
      </section>

      <section className="retreat-one" ref={block}>
        <img src="/img/retiro-meditacion.webp" alt="" loading="lazy" />
        <div>
          <p className="eyebrow">{ui.sectionEyebrow[lang]}</p>
          <h2>{RETREAT_NAME}</h2>
          <ul className="retreat-facts">
            {retreatFacts.map(fact => <li key={fact.es}>{fact[lang]}</li>)}
          </ul>
          {retreatAbout.map(paragraph => <p key={paragraph.es}>{paragraph[lang]}</p>)}
          <button type="button" className="btn" onClick={() => setOpen(true)}>
            {ui.deepen[lang]}
          </button>
        </div>
      </section>

      {open ? <OverviewDialog onClose={close} /> : null}
    </main>
  );
}
