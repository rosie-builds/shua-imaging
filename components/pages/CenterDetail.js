'use client';

import Link from 'next/link';
import { useI18n } from '@/components/Providers';
import { copy } from '@/lib/copy';
import { asset } from '@/lib/base';
import { centerBySlug, cityName, serviceBySlug } from '@/lib/data';
import { Reveal } from '@/components/Reveal';
import { OpenBadge } from '@/components/CenterCard';
import HoursTable from '@/components/HoursTable';
import { ArrowIcon, CheckIcon, PinIcon, ClockIcon } from '@/components/Icons';

function MapCard({ label }) {
  return (
    <div className="map-card">
      <svg viewBox="0 0 400 250" role="img" aria-label={label}>
        <rect width="400" height="250" fill="#eaf0ef" />
        <g fill="#dfe8e6">
          <rect x="18" y="20" width="90" height="60" rx="4" />
          <rect x="130" y="14" width="70" height="46" rx="4" />
          <rect x="222" y="26" width="96" height="52" rx="4" />
          <rect x="330" y="18" width="56" height="70" rx="4" />
          <rect x="24" y="108" width="76" height="52" rx="4" />
          <rect x="118" y="96" width="60" height="70" rx="4" />
          <rect x="196" y="112" width="80" height="46" rx="4" />
          <rect x="296" y="104" width="82" height="60" rx="4" />
          <rect x="40" y="186" width="92" height="46" rx="4" />
          <rect x="152" y="184" width="88" height="48" rx="4" />
          <rect x="262" y="190" width="70" height="42" rx="4" />
        </g>
        <g stroke="#ffffff" strokeWidth="9" strokeLinecap="round">
          <path d="M0 92h400" />
          <path d="M0 172h400" />
          <path d="M108 0v250" />
          <path d="M288 0v250" />
        </g>
        <g stroke="#cfe0dd" strokeWidth="3" strokeDasharray="6 7">
          <path d="M0 92h400" />
          <path d="M108 0v250" />
        </g>
        <circle cx="196" cy="120" r="26" fill="rgba(23,168,163,0.16)" />
        <circle cx="196" cy="120" r="13" fill="rgba(23,168,163,0.24)" />
      </svg>
      <span className="map-pin" style={{ insetInlineStart: '49%', top: '48%' }}>
        <PinIcon size={26} />
      </span>
      <span className="map-label">
        <PinIcon /> {label}
      </span>
    </div>
  );
}

export default function CenterDetail({ slug }) {
  const { t, lang } = useI18n();
  const center = centerBySlug(slug);
  if (!center) return null;

  const scans = center.services.map((s) => serviceBySlug(s)).filter(Boolean);

  return (
    <>
      <section className="section-tight">
        <div className="container">
          <div className="crumbs">
            <Link href="/centers">{t(copy.nav.centers)}</Link>
            <span aria-hidden="true">/</span>
            <span>{t(center.name)}</span>
          </div>
          <div className="center-hero">
            <Reveal className="center-hero-media">
              <img src={asset(`/img/${center.image}`)} alt={t(center.name)} loading="eager" />
            </Reveal>
            <Reveal delay={0.1} className="center-hero-copy">
              <div className="hero-badges">
                <span className="pill">
                  <PinIcon size={13} />
                  {cityName(center.city, lang)} · {t(center.area)}
                </span>
                <OpenBadge center={center} />
              </div>
              <h1>{t(center.name)}</h1>
              <p className="intro">{t(center.intro)}</p>
              <div className="band-cta" style={{ marginTop: 6 }}>
                <Link href={`/book?center=${center.slug}`} className="btn btn-primary">
                  {t(copy.centersPage.bookHere)}
                  <ArrowIcon />
                </Link>
                <Link href="/centers" className="btn btn-ghost">
                  {t(copy.nav.centers)}
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-tight" style={{ paddingBottom: 20 }}>
        <div className="container">
          <div className="info-grid">
            <Reveal className="info-card">
              <h4>{t(copy.centersPage.address)}</h4>
              <p>{t(center.address)}</p>
            </Reveal>
            <Reveal className="info-card" delay={0.05}>
              <h4>{t(copy.centersPage.phone)}</h4>
              <p dir="ltr">{center.phone}</p>
              <p className="muted" style={{ fontSize: '0.78rem', marginTop: 4 }}>
                {t(copy.common.demoTag)}
              </p>
            </Reveal>
            <Reveal className="info-card" delay={0.1}>
              <h4>{t(copy.centersPage.hours)}</h4>
              <p>
                <ClockIcon size={13} /> {t(copy.centersPage.allWeek)}
              </p>
            </Reveal>
            <Reveal className="info-card" delay={0.15}>
              <h4>{t(copy.centersPage.scans)}</h4>
              <p>
                {scans.length} {t({ en: 'scan types', ar: 'أنواع تصوير' })}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-tight" style={{ paddingBottom: 60 }}>
        <div className="container two-col">
          <Reveal className="panel">
            <h2>{t(copy.centersPage.machines)}</h2>
            <ul className="machine-list">
              {center.machines.map((machine, i) => (
                <li key={i}>
                  <CheckIcon /> {t(machine)}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="panel" delay={0.08}>
            <h2>{t(copy.centersPage.hours)}</h2>
            <HoursTable center={center} />
          </Reveal>
        </div>
      </section>

      <section className="section-tight" style={{ paddingBottom: 70 }}>
        <div className="container two-col">
          <Reveal className="panel">
            <h2>{t(copy.centersPage.scans)}</h2>
            <div className="center-chips">
              {scans.map((s) => (
                <Link key={s.slug} href={`/services/${s.slug}`} className="chip">
                  {t({ en: s.en, ar: s.ar })}
                </Link>
              ))}
            </div>
            <p className="muted" style={{ fontSize: '0.8rem', marginTop: 18 }}>
              {t(copy.centersPage.demoNote)}
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 style={{ fontSize: '1.15rem', marginBottom: 18 }}>{t(copy.centersPage.gettingHere)}</h2>
            <MapCard label={t(center.address)} />
          </Reveal>
        </div>
      </section>

      <section className="cta-band">
        <div className="container">
          <Reveal className="cta-inner">
            <div>
              <h2>{t(copy.ctaBand.title)}</h2>
              <p>{t(copy.ctaBand.text)}</p>
            </div>
            <div className="cta-actions">
              <Link href={`/book?center=${center.slug}`} className="btn btn-light">
                {t(copy.centersPage.bookHere)}
                <ArrowIcon />
              </Link>
              <Link href="/prepare" className="btn btn-ghost">
                {t(copy.nav.prepare)}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
