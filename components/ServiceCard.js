'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { useI18n } from './Providers';
import { asset } from '@/lib/base';
import { ModalityIcon, ArrowIcon } from './Icons';

export default function ServiceCard({ service, index = 0 }) {
  const { t } = useI18n();
  const reduce = useReducedMotion();

  return (
    <motion.article
      className="service-card"
      whileHover={reduce ? undefined : { y: -6 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
    >
      <Link href={`/services/${service.slug}`} className="service-card-link">
        <div className="service-card-media">
          <img src={asset(`/img/${service.image}`)} alt={t(service.en ? { en: `${service.en} suite`, ar: `غرفة ${service.ar}` } : '')} loading={index < 3 ? 'eager' : 'lazy'} />
          <span className="service-card-icon">
            <ModalityIcon slug={service.slug} />
          </span>
        </div>
        <div className="service-card-body">
          <h3>{t({ en: service.en, ar: service.ar })}</h3>
          <p>{t(service.short)}</p>
          <div className="service-card-meta">
            <span>{t(service.duration)}</span>
            <span className="dot" aria-hidden="true" />
            <span>{t(service.price)}</span>
          </div>
          <span className="service-card-cta">
            {t({ en: 'Read more', ar: 'اعرف أكتر' })}
            <ArrowIcon />
          </span>
        </div>
      </Link>
    </motion.article>
  );
}
