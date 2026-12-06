import { useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { services } from '@/data/services';
import { inquiryMessageFor, serviceCopy, useLang } from '@/lib/i18n';

export function ServiceMenu() {
  const { t, lang } = useLang();
  const list = useRef<HTMLOListElement>(null);

  // Cada servicio entra deslizándose cuando llega a la pantalla (impares desde la derecha,
  // pares desde la izquierda). Entra una sola vez.
  useEffect(() => {
    const items = Array.from(list.current?.children ?? []);
    const show = (item: Element) => item.classList.add('is-in');
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach(show);
      return;
    }
    const observer = new IntersectionObserver(
      entries => entries.forEach(entry => {
        if (entry.isIntersecting) {
          show(entry.target);
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.18, rootMargin: '0px 0px -6% 0px' },
    );
    items.forEach(item => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="services-page">
      <header className="page-intro">
        <p className="eyebrow">{t('services.eyebrow')}</p>
        <h1>{t('services.title')}</h1>
        <p>{t('services.intro')}</p>
      </header>
      <ol ref={list}>
        {services.map((service, index) => {
          const copy = serviceCopy[service.slug];
          const name = copy ? copy.name[lang] : service.name;
          const summary = copy ? copy.summary[lang] : service.summary;
          return (
            <li key={service.slug}>
              <img src={service.image} srcSet={service.srcSet} sizes="(min-width: 800px) 38vw, 100vw" alt="" />
              <div>
                <span>0{index + 1}</span>
                <h2>{name}</h2>
                <p style={{ whiteSpace: 'pre-line' }}>{summary}</p>
                {service.retreat ? (
                  <Link className="btn" to="/retiros">
                    {t('services.seeRetreats')}
                  </Link>
                ) : (
                  <a
                    className="btn"
                    href={`/?interes=${service.slug}&mensaje=${encodeURIComponent(inquiryMessageFor(lang, name))}#contacto`}
                  >
                    {t('services.inquire')} {name}
                  </a>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </main>
  );
}
