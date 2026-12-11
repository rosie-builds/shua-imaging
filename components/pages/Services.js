'use client';

import Link from 'next/link';
import { useI18n } from '@/components/Providers';
import { copy } from '@/lib/copy';
import { services } from '@/lib/data';
import { Reveal, Stagger, StaggerItem } from '@/components/Reveal';
import ServiceCard from '@/components/ServiceCard';
import { ArrowIcon } from '@/components/Icons';

export default function Services() {
  const { t } = useI18n();

  return (
    <>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <Reveal>
            <span className="eyebrow">{t(copy.servicesPage.eyebrow)}</span>
            <h1>{t(copy.servicesPage.title)}</h1>
            <p className="lede">{t(copy.servicesPage.lede)}</p>
          </Reveal>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container">
          <Stagger className="services-grid">
            {services.map((service, i) => (
              <StaggerItem key={service.slug}>
                <ServiceCard service={service} index={i} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section-tight" style={{ paddingBottom: '90px' }}>
        <div className="container">
          <Reveal className="section-head">
            <h2>{t({ en: 'Every scan at a glance', ar: 'كل فحص في سطور' })}</h2>
            <p className="lede">
              {t({
                en: 'Times are typical for an adult scan without complications. Prices are demo ranges from our centers.',
                ar: 'الأوقات تقريبية لفحص شخص بالغ من غير تعقيدات. الأسعار نطاقات تجريبية من مراكزنا.',
              })}
            </p>
          </Reveal>
          <div className="panel" style={{ padding: 0, overflow: 'hidden' }}>
            <table className="hours-table glance-table">
              <thead>
                <tr>
                  <th>{t({ en: 'Scan', ar: 'الفحص' })}</th>
                  <th>{t({ en: 'Takes', ar: 'المدة' })}</th>
                  <th>{t({ en: 'Report', ar: 'التقرير' })}</th>
                  <th>{t({ en: 'Price', ar: 'السعر' })}</th>
                  <th aria-hidden="true" />
                </tr>
              </thead>
              <tbody>
                {services.map((service) => (
                  <tr key={service.slug}>
                    <th scope="row">
                      <Link href={`/services/${service.slug}`}>{t({ en: service.en, ar: service.ar })}</Link>
                    </th>
                    <td dir="ltr">{t(service.duration)}</td>
                    <td>{t(service.report)}</td>
                    <td dir="ltr">{t(service.price)}</td>
                    <td>
                      <Link href={`/services/${service.slug}`} className="text-link" aria-label={t({ en: service.en, ar: service.ar })}>
                        <ArrowIcon />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
