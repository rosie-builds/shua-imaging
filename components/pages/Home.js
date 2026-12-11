'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useI18n } from '@/components/Providers';
import { copy } from '@/lib/copy';
import { asset } from '@/lib/base';
import { centers, cities, services, stats } from '@/lib/data';
import { Reveal, Stagger, StaggerItem } from '@/components/Reveal';
import { Counter } from '@/components/Counter';
import ServiceCard from '@/components/ServiceCard';
import CenterCard from '@/components/CenterCard';
import { ArrowIcon, CheckIcon, ClockIcon, ModalityIcon, PinIcon } from '@/components/Icons';

function Hero() {
  const { t, lang } = useI18n();
  const router = useRouter();
  const [service, setService] = useState('');
  const [city, setCity] = useState('');
  const reduce = useReducedMotion();
  const frameRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ['start end', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-3%', '4%']);

  const submit = (event) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (service) params.set('service', service);
    if (city) params.set('city', city);
    router.push(`/centers${params.toString() ? `?${params.toString()}` : ''}`);
  };

  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="hero-badges">
            <span className="eyebrow">{t(copy.hero.eyebrow)}</span>
            <span className="pill">
              <span className="pill-dot" />
              {t(copy.demoBadge)}
            </span>
          </div>
          <h1>
            {t(copy.hero.title1)}
            <span>{t(copy.hero.title2)}</span>
          </h1>
          <p className="hero-lede">{t(copy.hero.lede)}</p>

          <form className="search-card" onSubmit={submit}>
            <div className="field">
              <label htmlFor="hero-service">{t(copy.hero.serviceLabel)}</label>
              <div className="select-wrap">
                <select id="hero-service" value={service} onChange={(e) => setService(e.target.value)}>
                  <option value="">{t(copy.hero.anyService)}</option>
                  {services.map((s) => (
                    <option key={s.slug} value={s.slug}>
                      {t({ en: s.en, ar: s.ar })}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="field">
              <label htmlFor="hero-city">{t(copy.hero.cityLabel)}</label>
              <div className="select-wrap">
                <select id="hero-city" value={city} onChange={(e) => setCity(e.target.value)}>
                  <option value="">{t(copy.hero.anyCity)}</option>
                  {cities.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c[lang]}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <button type="submit" className="btn btn-primary">
              {t(copy.hero.search)}
              <ArrowIcon />
            </button>
          </form>

          <p className="hero-note">
            <ClockIcon /> {t(copy.hero.note)}
          </p>
        </div>

        <div className="hero-visual">
          <div className="hero-frame" ref={frameRef}>
            <motion.img
              src={asset('/img/hero.jpg')}
              alt={t({ en: "Reception of a Shu'a imaging center", ar: 'استقبال أحد مراكز شعاع للتصوير' })}
              style={reduce ? undefined : { y: imageY }}
              loading="eager"
            />
            <span className="hero-float-badge">
              <span className="pill-dot" />
              {t({ en: '9 centers · 7 scans', ar: '9 مراكز · 7 فحوصات' })}
            </span>
          </div>
          <div className="hero-float">
            <span className="hero-float-icon">
              <ModalityIcon slug="mri" size={20} />
            </span>
            <div>
              <strong>{t({ en: 'MRI · today 4:30 PM', ar: 'رنين · النهاردة 4:30 م' })}</strong>
              <span>{t({ en: "Nasr City · wide-bore 1.5T", ar: 'مدينة نصر · فتحة واسعة 1.5 تسلا' })}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const { t } = useI18n();
  return (
    <section className="stats" aria-label={t(copy.stats.label)}>
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat, i) => (
            <Reveal key={i} className="stat" delay={i * 0.06} y={14}>
              <Counter to={stat.value} suffix={stat.suffix} />
              <p>{t(stat.label)}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  const { t } = useI18n();
  return (
    <section className="section" id="scans">
      <div className="container">
        <div className="section-head-row">
          <Reveal className="section-head">
            <span className="eyebrow">{t(copy.servicesSection.eyebrow)}</span>
            <h2>{t(copy.servicesSection.title)}</h2>
            <p className="lede">{t(copy.servicesSection.lede)}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <Link href="/services" className="btn btn-ghost">
              {t(copy.servicesSection.cta)}
              <ArrowIcon />
            </Link>
          </Reveal>
        </div>
        <Stagger className="services-grid">
          {services.map((service, i) => (
            <StaggerItem key={service.slug}>
              <ServiceCard service={service} index={i} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function HowSection() {
  const { t } = useI18n();
  return (
    <section className="section section-tight" style={{ background: '#fff', borderTop: '1px solid var(--line)' }}>
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">{t(copy.howSection.eyebrow)}</span>
          <h2>{t(copy.howSection.title)}</h2>
        </Reveal>
        <Stagger className="steps">
          {copy.howSection.steps.map((step, i) => (
            <StaggerItem key={i} className="step">
              <span className="step-num">0{i + 1}</span>
              <h3>{t(step.title)}</h3>
              <p>{t(step.text)}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function CentersSection() {
  const { t } = useI18n();
  return (
    <section className="section">
      <div className="container">
        <div className="section-head-row">
          <Reveal className="section-head">
            <span className="eyebrow">{t(copy.centersSection.eyebrow)}</span>
            <h2>{t(copy.centersSection.title)}</h2>
            <p className="lede">{t(copy.centersSection.lede)}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <Link href="/centers" className="btn btn-ghost">
              {t(copy.centersSection.cta)}
              <ArrowIcon />
            </Link>
          </Reveal>
        </div>
        <Stagger className="centers-grid">
          {centers.slice(0, 3).map((center, i) => (
            <StaggerItem key={center.slug}>
              <CenterCard center={center} index={i} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function PrepareBand() {
  const { t } = useI18n();
  const items = [
    { en: 'Fast 6 hours for an abdomen ultrasound, water is fine', ar: 'تصوم 6 ساعات لسونار البطن، والماية مسموحة' },
    { en: 'No deodorant or powder before a mammogram', ar: 'من غير مزيل عرق أو بودرة قبل الماموجرام' },
    { en: 'No metal at all for an MRI, tell us about implants', ar: 'مفيش معدن خالص في الرنين، وقولنا عن أي زرعة' },
    { en: 'A recent creatinine test if your CT needs contrast', ar: 'تحليل كرياتينين حديث لو المقطعية محتاجة صبغة' },
  ];
  return (
    <section className="band">
      <div className="container band-grid">
        <Reveal>
          <span className="eyebrow">{t(copy.prepareSection.eyebrow)}</span>
          <h2>{t(copy.prepareSection.title)}</h2>
          <p className="lede">{t(copy.prepareSection.lede)}</p>
          <ul className="check-list">
            {items.map((item, i) => (
              <li key={i}>
                <CheckIcon /> {t(item)}
              </li>
            ))}
          </ul>
          <div className="band-cta">
            <Link href="/prepare" className="btn btn-accent">
              {t(copy.prepareSection.cta)}
              <ArrowIcon />
            </Link>
          </div>
        </Reveal>
        <Reveal delay={0.12} className="band-media">
          <img src={asset('/img/prepare.jpg')} alt={t({ en: 'Reading the preparation sheet at home', ar: 'قراءة ورقة التحضير في البيت' })} loading="lazy" />
        </Reveal>
      </div>
    </section>
  );
}

function CtaBand() {
  const { t } = useI18n();
  return (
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
              {t(copy.ctaBand.call)}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <ServicesSection />
      <HowSection />
      <CentersSection />
      <PrepareBand />
      <CtaBand />
    </>
  );
}
