'use client';

import Link from 'next/link';
import { useI18n } from '@/components/Providers';
import { copy } from '@/lib/copy';
import { faqs, services } from '@/lib/data';
import { Reveal, Stagger, StaggerItem } from '@/components/Reveal';
import Faq from '@/components/Faq';
import { ArrowIcon, CheckIcon, ModalityIcon } from '@/components/Icons';

export default function Prepare() {
  const { t } = useI18n();

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <Reveal>
            <span className="eyebrow">{t(copy.preparePage.eyebrow)}</span>
            <h1>{t(copy.preparePage.title)}</h1>
            <p className="lede">{t(copy.preparePage.lede)}</p>
          </Reveal>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <Stagger className="prep-cards">
            {services.map((service) => (
              <StaggerItem key={service.slug}>
                <article className="prep-card">
                  <div className="prep-card-head">
                    <span className="prep-card-icon">
                      <ModalityIcon slug={service.slug} size={19} />
                    </span>
                    <h3>{t({ en: service.en, ar: service.ar })}</h3>
                  </div>
                  <ul>
                    {service.prep.map((item, i) => (
                      <li key={i}>
                        <CheckIcon size={14} /> {t(item)}
                      </li>
                    ))}
                  </ul>
                  <Link href={`/services/${service.slug}`} className="text-link" style={{ marginTop: 'auto' }}>
                    {t(copy.serviceDetail.others)}
                    <ArrowIcon />
                  </Link>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section-tight">
        <div className="container two-col">
          <Reveal className="panel">
            <h2>{t(copy.preparePage.bring)}</h2>
            <ul className="reason-list">
              {copy.preparePage.bringList.map((item, i) => (
                <li key={i}>
                  <CheckIcon /> {t(item)}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="panel" delay={0.08}>
            <h2>{t(copy.preparePage.safety)}</h2>
            <ul className="reason-list">
              {copy.preparePage.safetyList.map((item, i) => (
                <li key={i}>
                  <CheckIcon /> {t(item)}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section-tight">
        <div className="container two-col">
          <Reveal className="panel">
            <h2>{t(copy.preparePage.checklist)}</h2>
            <ul className="timeline">
              {copy.preparePage.checklistList.map((item, i) => (
                <li key={i}>
                  <span className="timeline-dot">{i + 1}</span>
                  <p>{t(item)}</p>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08}>
            <div id="faq" style={{ scrollMarginTop: 110 }}>
              <h2 style={{ fontSize: '1.4rem', marginBottom: 18 }}>{t(copy.preparePage.faq)}</h2>
              <Faq items={faqs} />
            </div>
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
              <Link href="/book" className="btn btn-light">
                {t(copy.ctaBand.book)}
                <ArrowIcon />
              </Link>
              <Link href="/centers" className="btn btn-ghost">
                {t(copy.nav.centers)}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
