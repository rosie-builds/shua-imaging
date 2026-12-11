'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useI18n } from './Providers';
import { copy } from '@/lib/copy';
import { asset } from '@/lib/base';
import { cityName, serviceBySlug } from '@/lib/data';
import { cairoNow, openStatus } from '@/lib/hours';
import { PinIcon, ArrowIcon, ClockIcon } from './Icons';

export function OpenBadge({ center, className = '' }) {
  const { t } = useI18n();
  const [status, setStatus] = useState(null);

  useEffect(() => {
    const tick = () => setStatus(openStatus(center, cairoNow()));
    tick();
    const id = window.setInterval(tick, 60000);
    return () => window.clearInterval(id);
  }, [center]);

  if (!status) {
    return (
      <span className={`open-badge is-unknown ${className}`}>
        <ClockIcon />
      </span>
    );
  }

  const opensToday = !status.open && status.opens && status.sameDay;

  return (
    <span className={`open-badge ${status.open ? 'is-open' : opensToday ? 'is-soon' : 'is-closed'} ${className}`}>
      <span className="pulse" aria-hidden="true" />
      {status.open ? t(copy.centersPage.open) : opensToday ? t(copy.centersPage.opens) : t(copy.centersPage.closed)}
      {status.open && status.closes ? <em dir="ltr">{status.closes}</em> : null}
      {opensToday ? <em dir="ltr">{status.opens}</em> : null}
    </span>
  );
}

export default function CenterCard({ center, index = 0 }) {
  const { t, lang } = useI18n();
  const reduce = useReducedMotion();
  const scans = center.services.map((slug) => serviceBySlug(slug)).filter(Boolean).slice(0, 3);

  return (
    <motion.article
      className="center-card"
      whileHover={reduce ? undefined : { y: -6 }}
      transition={{ type: 'spring', stiffness: 250, damping: 24 }}
    >
      <Link href={`/centers/${center.slug}`} className="center-card-media">
        <img src={asset(`/img/${center.image}`)} alt={t(center.name)} loading={index < 2 ? 'eager' : 'lazy'} />
        <span className="center-city">{cityName(center.city, lang)}</span>
      </Link>
      <div className="center-card-body">
        <div className="center-card-head">
          <h3>
            <Link href={`/centers/${center.slug}`}>{t(center.name)}</Link>
          </h3>
          <OpenBadge center={center} />
        </div>
        <p className="center-address">
          <PinIcon /> {t(center.area)}
        </p>
        <div className="center-chips">
          {scans.map((s) => (
            <span key={s.slug} className="chip chip-sm">
              {t({ en: s.en, ar: s.ar })}
            </span>
          ))}
          {center.services.length > 3 && <span className="chip chip-sm chip-more">+{center.services.length - 3}</span>}
        </div>
        <div className="center-card-actions">
          <Link href={`/centers/${center.slug}`} className="text-link">
            {t(copy.centersPage.viewCenter)}
            <ArrowIcon />
          </Link>
          <Link href={`/book?center=${center.slug}`} className="btn btn-ghost btn-sm">
            {t(copy.centersPage.book)}
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
