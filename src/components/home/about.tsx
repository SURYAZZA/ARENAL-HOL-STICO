import { useEffect, useRef, useState } from 'react';
import { useLang, type UiKey } from '@/lib/i18n';

// Direcciones de las 3 fotos, en este orden.
const PHOTOS = ['/team/equipo-1.jpg', '/team/equipo-2.jpg', '/team/equipo-3.jpg'];

const team: { name: string; bio: UiKey }[] = [
  { name: 'Griselda Flores Gris', bio: 'about.bio1' },
  { name: 'Rafael Goldblatt Novoa', bio: 'about.bio2' },
  { name: 'Ana Carballo Vargas', bio: 'about.bio3' },
];

/**
 * Sobre Nosotros. Los tres círculos empiezan mostrando el sello de Arenal Holístico
 * y, cuando la sección aparece en pantalla, giran a la vez para revelar las fotos.
 * Gira una sola vez por visita.
 */
export function About() {
  const { t } = useLang();
  const list = useRef<HTMLUListElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const node = list.current;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!node || calm || !('IntersectionObserver' in window)) {
      setRevealed(true);
      return;
    }
    const observer = new IntersectionObserver(
      entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.55 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="about" id="nosotros">
      <div className="about-head">
        <p className="eyebrow">{t('about.eyebrow')}</p>
        <h2>{t('about.title')}</h2>
        <p>{t('about.intro')}</p>
      </div>
      <ul className={revealed ? 'about-team is-revealed' : 'about-team'} ref={list}>
        {team.map((member, index) => (
          <li key={member.name} tabIndex={0}>
            <div className="about-coin">
              <div className="about-coin-inner">
                <div className="about-coin-face about-coin-seal" aria-hidden="true">
                  <img src="/img/sello-arenal.webp" alt="" width={600} height={600} />
                </div>
                <img className="about-coin-face about-coin-photo" src={PHOTOS[index]} alt={member.name} width={600} height={600} />
              </div>
            </div>
            <h3>{member.name}</h3>
            <p className="about-bio">{t(member.bio)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
