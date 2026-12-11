'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useI18n } from '@/components/Providers';
import { copy } from '@/lib/copy';
import { centerBySlug, centers, serviceBySlug, services } from '@/lib/data';
import { OpenBadge } from '@/components/CenterCard';
import { ArrowIcon, CheckIcon, ClockIcon, ModalityIcon, PinIcon } from '@/components/Icons';

const EASE = [0.22, 0.61, 0.36, 1];

function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function cairoToday() {
  const fmt = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Africa/Cairo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  const [y, m, d] = fmt.format(new Date()).split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

function cairoNowMinutes() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Cairo',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(new Date());
  const h = Number(parts.find((p) => p.type === 'hour').value) % 24;
  const m = Number(parts.find((p) => p.type === 'minute').value);
  return h * 60 + m;
}

const toMin = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};
const toLabel = (mins) => `${String(Math.floor(mins / 60)).padStart(2, '0')}:${String(mins % 60).padStart(2, '0')}`;

const monthNames = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  ar: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
};

const weekdayShort = {
  en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  ar: ['حد', 'اتنين', 'تلات', 'أربع', 'خميس', 'جمعة', 'سبت'],
};

export default function Book() {
  const { t, lang } = useI18n();
  const reduce = useReducedMotion();

  const [step, setStep] = useState(0);
  const [serviceSlug, setServiceSlug] = useState('');
  const [centerSlug, setCenterSlug] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [days, setDays] = useState([]);
  const [nowMinutes, setNowMinutes] = useState(null);
  const [form, setForm] = useState({ name: '', phone: '', email: '', notes: '', consent: false });
  const [errors, setErrors] = useState({});
  const [reference, setReference] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const s = params.get('service');
    const c = params.get('center');
    if (s && services.some((x) => x.slug === s)) {
      setServiceSlug(s);
      setStep(1);
    }
    if (c && centers.some((x) => x.slug === c)) {
      const center = centerBySlug(c);
      setCenterSlug(c);
      if (center && s && center.services.includes(s)) setStep(2);
      else if (center && !s) setStep(0);
    }
    const today = cairoToday();
    setDays(
      Array.from({ length: 14 }, (_, i) => {
        const dt = new Date(today.getTime() + i * 86400000);
        return {
          iso: dt.toISOString().slice(0, 10),
          weekday: dt.getUTCDay(),
          day: dt.getUTCDate(),
          month: dt.getUTCMonth(),
        };
      })
    );
    setNowMinutes(cairoNowMinutes());
  }, []);

  const service = serviceBySlug(serviceSlug);
  const center = centerBySlug(centerSlug);

  const availableCenters = useMemo(
    () => (serviceSlug ? centers.filter((c) => c.services.includes(serviceSlug)) : centers),
    [serviceSlug]
  );

  const slots = useMemo(() => {
    if (!center || !date) return { morning: [], afternoon: [], evening: [] };
    const dt = days.find((d) => d.iso === date);
    if (!dt) return { morning: [], afternoon: [], evening: [] };
    const slot = center.hours[dt.weekday];
    if (!slot) return { morning: [], afternoon: [], evening: [] };
    const open = toMin(slot.open);
    const close = toMin(slot.close) - 30;
    const isToday = days[0] && days[0].iso === date;
    const earliest = isToday && nowMinutes !== null ? nowMinutes + 120 : 0;
    const groups = { morning: [], afternoon: [], evening: [] };
    for (let m = open; m <= close; m += 30) {
      if (m < earliest) continue;
      const label = toLabel(m);
      const booked = hash(`${center.slug}|${date}|${label}`) % 6 < 2;
      const item = { label, booked };
      if (m < 12 * 60) groups.morning.push(item);
      else if (m < 17 * 60) groups.afternoon.push(item);
      else groups.evening.push(item);
    }
    return groups;
  }, [center, date, days, nowMinutes]);

  const totalSlots = slots.morning.length + slots.afternoon.length + slots.evening.length;

  const canContinue = [Boolean(serviceSlug), Boolean(centerSlug), Boolean(date && time), true][step];

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 3) next.name = t(copy.bookPage.errName);
    if (!/^(\+?20|0020|0)?1[0-9]{9}$/.test(form.phone.replace(/[\s-]/g, ''))) next.phone = t(copy.bookPage.errPhone);
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = t(copy.bookPage.errEmail);
    if (!form.consent) next.consent = t(copy.bookPage.errConsent);
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const confirm = () => {
    if (!validate()) return;
    const ref = `SHU-${(hash(`${centerSlug}${date}${time}${form.name}`) % 100000).toString().padStart(5, '0')}`;
    setReference(ref);
    try {
      const saved = JSON.parse(window.localStorage.getItem('shua-bookings') || '[]');
      saved.push({ ref, service: serviceSlug, center: centerSlug, date, time, name: form.name, createdAt: new Date().toISOString() });
      window.localStorage.setItem('shua-bookings', JSON.stringify(saved));
    } catch (e) {
      /* storage may be blocked, the demo still works */
    }
    setStep(4);
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  const restart = () => {
    setStep(0);
    setServiceSlug('');
    setCenterSlug('');
    setDate('');
    setTime('');
    setForm({ name: '', phone: '', email: '', notes: '', consent: false });
    setErrors({});
    setReference('');
  };

  const formatDay = (iso) => {
    const d = days.find((x) => x.iso === iso);
    if (!d) return iso;
    return `${weekdayShort[lang][d.weekday]} ${d.day} ${monthNames[lang][d.month]}`;
  };

  const summaryRows = [
    { label: t(copy.bookPage.scan), value: service ? t({ en: service.en, ar: service.ar }) : '—' },
    { label: t(copy.bookPage.center), value: center ? t(center.name) : '—' },
    {
      label: t(copy.bookPage.when),
      value: date && time ? `${formatDay(date)} · ${time}` : '—',
    },
    { label: t(copy.bookPage.who), value: form.name || '—' },
  ];

  return (
    <section className="section-tight">
      <div className="container">
        <div className="page-hero-inner" style={{ marginBottom: 26 }}>
          <span className="eyebrow">{t(copy.bookPage.eyebrow)}</span>
          <h1 style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.6rem)' }}>{t(copy.bookPage.title)}</h1>
          <p className="lede">{t(copy.bookPage.lede)}</p>
        </div>

        <div className="book-layout">
          <div>
            {step < 4 && (
              <div className="stepper">
                {copy.bookPage.steps.map((label, i) => (
                  <span
                    key={i}
                    className={`stepper-item${i === step ? ' is-current' : ''}${i < step ? ' is-done' : ''}`}
                  >
                    <span className="stepper-num">{i < step ? '✓' : i + 1}</span>
                    {t(label)}
                  </span>
                ))}
              </div>
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                className="book-panel"
                initial={reduce ? false : { opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, x: -12 }}
                transition={{ duration: 0.3, ease: EASE }}
              >
                {step === 0 && (
                  <>
                    <h2>{t(copy.bookPage.chooseService)}</h2>
                    <div className="option-grid">
                      {services.map((s) => (
                        <button
                          key={s.slug}
                          type="button"
                          className={`option${serviceSlug === s.slug ? ' is-selected' : ''}`}
                          onClick={() => {
                            setServiceSlug(s.slug);
                            if (centerSlug && !centerBySlug(centerSlug).services.includes(s.slug)) {
                              setCenterSlug('');
                              setDate('');
                              setTime('');
                            }
                          }}
                        >
                          <span className="option-icon">
                            <ModalityIcon slug={s.slug} size={18} />
                          </span>
                          <span>
                            <strong>{t({ en: s.en, ar: s.ar })}</strong>
                            <span>
                              {t(s.duration)} · {t(s.price)}
                            </span>
                          </span>
                        </button>
                      ))}
                    </div>
                  </>
                )}

                {step === 1 && (
                  <>
                    <h2>{t(copy.bookPage.chooseCenter)}</h2>
                    <div className="option-grid">
                      {availableCenters.map((c) => (
                        <button
                          key={c.slug}
                          type="button"
                          className={`option${centerSlug === c.slug ? ' is-selected' : ''}`}
                          onClick={() => {
                            setCenterSlug(c.slug);
                            setDate('');
                            setTime('');
                          }}
                        >
                          <span className="option-icon">
                            <PinIcon size={18} />
                          </span>
                          <span style={{ flex: 1 }}>
                            <strong>{t(c.name)}</strong>
                            <span>{t(c.area)}</span>
                          </span>
                          <OpenBadge center={c} />
                        </button>
                      ))}
                    </div>
                  </>
                )}

                {step === 2 && center && (
                  <>
                    <h2>{t(copy.bookPage.chooseSlot)}</h2>
                    <div className="date-strip" role="group" aria-label={t(copy.bookPage.chooseSlot)}>
                      {days.map((d) => {
                        const slot = center.hours[d.weekday];
                        const disabled = !slot;
                        return (
                          <button
                            key={d.iso}
                            type="button"
                            className={`date-chip${date === d.iso ? ' is-selected' : ''}`}
                            disabled={disabled}
                            onClick={() => {
                              setDate(d.iso);
                              setTime('');
                            }}
                          >
                            <span>{weekdayShort[lang][d.weekday]}</span>
                            <strong>{d.day}</strong>
                            <span>{monthNames[lang][d.month]}</span>
                          </button>
                        );
                      })}
                    </div>

                    {date && totalSlots === 0 && <p className="muted" style={{ marginTop: 20 }}>{t(copy.bookPage.noSlots)}</p>}

                    {date &&
                      [
                        { key: 'morning', label: copy.bookPage.morning },
                        { key: 'afternoon', label: copy.bookPage.afternoon },
                        { key: 'evening', label: copy.bookPage.evening },
                      ].map((group) =>
                        slots[group.key].length ? (
                          <div className="slot-group" key={group.key}>
                            <h4>{t(group.label)}</h4>
                            <div className="slot-grid">
                              {slots[group.key].map((slot) => (
                                <button
                                  key={slot.label}
                                  type="button"
                                  className={`slot${time === slot.label ? ' is-selected' : ''}`}
                                  disabled={slot.booked}
                                  onClick={() => setTime(slot.label)}
                                >
                                  {slot.label}
                                </button>
                              ))}
                            </div>
                          </div>
                        ) : null
                      )}
                  </>
                )}

                {step === 3 && (
                  <>
                    <h2>{t(copy.bookPage.details)}</h2>
                    <div className="form-grid">
                      <div className="field">
                        <label htmlFor="bk-name">{t(copy.bookPage.name)}</label>
                        <input
                          id="bk-name"
                          type="text"
                          autoComplete="name"
                          placeholder={t(copy.bookPage.namePlaceholder)}
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          aria-invalid={Boolean(errors.name)}
                        />
                        {errors.name && <span className="field-error">{errors.name}</span>}
                      </div>
                      <div className="field">
                        <label htmlFor="bk-phone">{t(copy.bookPage.phone)}</label>
                        <input
                          id="bk-phone"
                          type="tel"
                          dir="ltr"
                          autoComplete="tel"
                          placeholder={t(copy.bookPage.phonePlaceholder)}
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          aria-invalid={Boolean(errors.phone)}
                        />
                        {errors.phone && <span className="field-error">{errors.phone}</span>}
                      </div>
                      <div className="field full">
                        <label htmlFor="bk-email">{t(copy.bookPage.email)}</label>
                        <input
                          id="bk-email"
                          type="email"
                          dir="ltr"
                          autoComplete="email"
                          placeholder={t(copy.bookPage.emailPlaceholder)}
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          aria-invalid={Boolean(errors.email)}
                        />
                        {errors.email && <span className="field-error">{errors.email}</span>}
                      </div>
                      <div className="field full">
                        <label htmlFor="bk-notes">{t(copy.bookPage.notes)}</label>
                        <textarea
                          id="bk-notes"
                          placeholder={t(copy.bookPage.notesPlaceholder)}
                          value={form.notes}
                          onChange={(e) => setForm({ ...form, notes: e.target.value })}
                        />
                      </div>
                      <div className="full">
                        <label className="checkbox-row">
                          <input
                            type="checkbox"
                            checked={form.consent}
                            onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                          />
                          <span>{t(copy.bookPage.consent)}</span>
                        </label>
                        {errors.consent && <span className="field-error">{errors.consent}</span>}
                      </div>
                    </div>
                  </>
                )}

                {step === 4 && (
                  <div className="success">
                    <span className="success-mark">
                      <CheckIcon size={26} />
                    </span>
                    <h2>{t(copy.bookPage.successTitle)}</h2>
                    <p>{t(copy.bookPage.successText)}</p>
                    <div>
                      <span className="muted" style={{ fontSize: '0.8rem', display: 'block' }}>
                        {t(copy.bookPage.reference)}
                      </span>
                      <span className="reference">{reference}</span>
                    </div>
                    <div className="panel" style={{ width: '100%', textAlign: 'start', marginTop: 8 }}>
                      <h2 style={{ fontSize: '0.95rem' }}>{t(copy.bookPage.prepareList)}</h2>
                      <ul className="prep-list" style={{ gap: 8 }}>
                        {service &&
                          service.prep.slice(0, 3).map((item, i) => (
                            <li key={i} style={{ padding: '10px 12px', fontSize: '0.86rem' }}>
                              <span className="prep-num">{i + 1}</span>
                              {t(item)}
                            </li>
                          ))}
                      </ul>
                    </div>
                    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
                      <button type="button" className="btn btn-primary" onClick={restart}>
                        {t(copy.bookPage.newBooking)}
                      </button>
                      <Link href="/prepare" className="btn btn-ghost">
                        {t(copy.nav.prepare)}
                      </Link>
                    </div>
                  </div>
                )}

                {step < 4 && (
                  <div className="book-nav">
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => setStep((s) => Math.max(0, s - 1))}
                      disabled={step === 0}
                    >
                      {t(copy.bookPage.back)}
                    </button>
                    {step < 3 ? (
                      <button
                        type="button"
                        className="btn btn-primary"
                        disabled={!canContinue}
                        onClick={() => setStep((s) => Math.min(3, s + 1))}
                      >
                        {t(copy.bookPage.next)}
                        <ArrowIcon />
                      </button>
                    ) : (
                      <button type="button" className="btn btn-primary" onClick={confirm}>
                        {t(copy.bookPage.confirm)}
                        <ArrowIcon />
                      </button>
                    )}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <aside className="summary-card">
            <h3>{t(copy.bookPage.summary)}</h3>
            {summaryRows.map((row, i) => (
              <div className="summary-row" key={i}>
                <span>{row.label}</span>
                <strong>{row.value}</strong>
              </div>
            ))}
            <div className="summary-row" style={{ borderBottom: 'none' }}>
              <span>{t(copy.bookPage.priceNote)}</span>
              <strong>{service ? t(service.price) : '—'}</strong>
            </div>
            <p className="summary-empty">
              <ClockIcon size={13} /> {t(copy.bookPage.lede)}
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
