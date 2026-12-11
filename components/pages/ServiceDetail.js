'use client';

import Link from 'next/link';
import { useI18n } from '@/components/Providers';
import { copy } from '@/lib/copy';
import { asset } from '@/lib/base';
import { centersForService, serviceBySlug, services } from '@/lib/data';
import { Reveal, Stagger, StaggerItem } from '@/components/Reveal';
import CenterCard from '@/components/CenterCard';
import { ArrowIcon, CheckIcon, ClockIcon, ModalityIcon } from '@/components/Icons';

export default function ServiceDetail({ slug }) {
  const { t } = useI18n();
  const service = serviceBySlug(slug);
  if (!service) return null;

  const where = centersForService(slug);
  const others = services.filter((s) => s.slug !== slug);
  const name = t({ en: service.en, ar: service.ar });

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="crumbs">
            <Link href="/services">{t(copy.nav.services)}</Link>
            <span aria-hidden="true">/</span>
            <span>{name}</span>
          </div>
          <div className="page-hero-inner">
            <Reveal>
              <span className="eyebrow">
                <ModalityIcon slug={service.slug} size={14} />
                {t({ en: 'Imaging', ar: 'تصوير طبي' })}
              </span>
              <h1>{name}</h1>
              <p className="lede">{t(service.short)}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <div className="container detail-grid">
        <div className="detail-body">
          <Reveal className="detail-section">
            <h2>{t(copy.serviceDetail.what)}</h2>
            <p>{t(service.what)}</p>
          </Reveal>

          <Reveal className="detail-section">
            <h2>{t(copy.serviceDetail.why)}</h2>
            <ul className="reason-list">
              {service.reasons.map((reason, i) => (
                <li key={i}>
                  <CheckIcon /> {t(reason)}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="detail-section">
            <h2>{t(copy.serviceDetail.prep)}</h2>
            <ul className="prep-list">
              {service.prep.map((item, i) => (
                <li key={i}>
                  <span className="prep-num">{i + 1}</span>
                  {t(item)}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="detail-section">
            <h2>{t(copy.serviceDetail.expect)}</h2>
            <ul className="timeline">
              {service.expect.map((step, i) => (
                <li key={i}>
                  <span className="timeline-dot">{i + 1}</span>
                  <p>{t(step)}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="fact-card">
          <div className="fact-media">
            <img src={asset(`/img/${service.image}`)} alt={t({ en: `${service.en} room`, ar: `غرفة ${service.ar}` })} loading="lazy" />
          </div>
          <div>
            <h3 style={{ fontSize: '1rem', marginBottom: 14 }}>{t(copy.serviceDetail.facts)}</h3>
            <div className="fact-row">
              <span>{t(copy.serviceDetail.duration)}</span>
              <strong dir="ltr">{t(service.duration)}</strong>
            </div>
            <div className="fact-row">
              <span>{t(copy.serviceDetail.report)}</span>
              <strong>{t(service.report)}</strong>
            </div>
            <div className="fact-row">
              <span>{t(copy.serviceDetail.price)}</span>
              <strong dir="ltr">{t(service.price)}</strong>
            </div>
            <div className="fact-row">
              <span>{t({ en: 'Centers offering it', ar: 'مراكز بتقدمه' })}</span>
              <strong>{where.length}</strong>
            </div>
          </div>
          <Link href={`/book?service=${service.slug}`} className="btn btn-primary">
            {t(copy.serviceDetail.bookThis)}
            <ArrowIcon />
          </Link>
          <p className="fact-note">{t(copy.common.demoTag)}</p>
        </Reveal>
      </div>

      <section className="section section-tight">
        <div className="container">
          <Reveal className="section-head">
            <h2>{t(copy.serviceDetail.where)}</h2>
          </Reveal>
          <Stagger className="centers-grid">
            {where.map((center, i) => (
              <StaggerItem key={center.slug}>
                <CenterCard center={center} index={i} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section-tight" style={{ paddingBottom: 90 }}>
        <div className="container">
          <Reveal className="section-head">
            <h2>{t(copy.serviceDetail.others)}</h2>
          </Reveal>
          <div className="center-chips">
            {others.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="chip">
                <ClockIcon size={13} /> {t({ en: s.en, ar: s.ar })}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
