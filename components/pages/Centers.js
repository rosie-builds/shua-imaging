'use client';

import { useEffect, useMemo, useState } from 'react';
import { useI18n } from '@/components/Providers';
import { copy } from '@/lib/copy';
import { centers, cities, services } from '@/lib/data';
import { Reveal, Stagger, StaggerItem } from '@/components/Reveal';
import CenterCard from '@/components/CenterCard';
import { ArrowIcon } from '@/components/Icons';

export default function Centers() {
  const { t, lang } = useI18n();
  const [query, setQuery] = useState('');
  const [city, setCity] = useState('all');
  const [service, setService] = useState('all');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const s = params.get('service');
    const c = params.get('city');
    if (s && services.some((x) => x.slug === s)) setService(s);
    if (c && cities.some((x) => x.id === c)) setCity(c);
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return centers.filter((center) => {
      if (city !== 'all' && center.city !== city) return false;
      if (service !== 'all' && !center.services.includes(service)) return false;
      if (!q) return true;
      const haystack = [
        center.name.en,
        center.name.ar,
        center.area.en,
        center.area.ar,
        center.address.en,
        center.address.ar,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, city, service]);

  const reset = () => {
    setQuery('');
    setCity('all');
    setService('all');
  };

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <Reveal>
            <span className="eyebrow">{t(copy.centersPage.eyebrow)}</span>
            <h1>{t(copy.centersPage.title)}</h1>
            <p className="lede">{t(copy.centersPage.lede)}</p>
          </Reveal>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <Reveal className="filters">
            <div className="search-input">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <circle cx="7" cy="7" r="4.6" stroke="currentColor" strokeWidth="1.5" />
                <path d="M10.6 10.6L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <label className="sr-only" htmlFor="center-search">
                {t(copy.centersPage.search)}
              </label>
              <input
                id="center-search"
                type="text"
                placeholder={t(copy.centersPage.search)}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <div className="filter-row">
              <span className="filter-label">{t(copy.centersPage.cityFilter)}</span>
              <button type="button" className={`chip${city === 'all' ? ' is-active' : ''}`} onClick={() => setCity('all')}>
                {t(copy.hero.anyCity)}
              </button>
              {cities.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`chip${city === c.id ? ' is-active' : ''}`}
                  onClick={() => setCity(c.id)}
                >
                  {c[lang]}
                </button>
              ))}
            </div>

            <div className="filter-row">
              <span className="filter-label">{t(copy.centersPage.serviceFilter)}</span>
              <button type="button" className={`chip${service === 'all' ? ' is-active' : ''}`} onClick={() => setService('all')}>
                {t(copy.hero.anyService)}
              </button>
              {services.map((s) => (
                <button
                  key={s.slug}
                  type="button"
                  className={`chip${service === s.slug ? ' is-active' : ''}`}
                  onClick={() => setService(s.slug)}
                >
                  {t({ en: s.en, ar: s.ar })}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="results-bar">
            <span>
              {results.length} {t(copy.centersPage.results)}
            </span>
            {(query || city !== 'all' || service !== 'all') && (
              <button type="button" className="text-link" onClick={reset}>
                {t(copy.centersPage.reset)}
              </button>
            )}
          </div>

          {results.length === 0 ? (
            <div className="empty-state">
              <p>{t(copy.centersPage.none)}</p>
              <button type="button" className="btn btn-ghost btn-sm" style={{ marginTop: 16 }} onClick={reset}>
                {t(copy.centersPage.reset)}
                <ArrowIcon />
              </button>
            </div>
          ) : (
            <Stagger className="centers-grid">
              {results.map((center, i) => (
                <StaggerItem key={center.slug}>
                  <CenterCard center={center} index={i} />
                </StaggerItem>
              ))}
            </Stagger>
          )}
        </div>
      </section>
    </>
  );
}
