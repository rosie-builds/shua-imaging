'use client';

import Link from 'next/link';
import { useI18n } from './Providers';
import { copy } from '@/lib/copy';
import { LogoMark } from './Icons';

export default function Footer() {
  const { t } = useI18n();
  const year = 2026;

  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <div className="brand brand-footer">
            <LogoMark size={38} />
            <span className="brand-text">
              <strong>{t(copy.brand)}</strong>
              <em>{t(copy.brandLine)}</em>
            </span>
          </div>
          <p className="footer-tagline">{t(copy.footer.tagline)}</p>
        </div>

        <div className="footer-col">
          <h4>{t(copy.footer.sections.explore)}</h4>
          <Link href="/services">{t(copy.nav.services)}</Link>
          <Link href="/centers">{t(copy.nav.centers)}</Link>
          <Link href="/prepare">{t(copy.nav.prepare)}</Link>
          <Link href="/book">{t(copy.nav.book)}</Link>
        </div>

        <div className="footer-col">
          <h4>{t(copy.footer.sections.support)}</h4>
          <Link href="/prepare">{t(copy.preparePage.title)}</Link>
          <Link href="/prepare#faq">{t(copy.preparePage.faq)}</Link>
          <Link href="/services">{t(copy.servicesPage.title)}</Link>
        </div>

        <div className="footer-col">
          <h4>{t(copy.footer.sections.contact)}</h4>
          <span dir="ltr">{t(copy.footer.hoursWeek)}</span>
          <span dir="ltr">{t(copy.footer.hoursFri)}</span>
          <span dir="ltr">{t(copy.footer.phone)}</span>
          <span dir="ltr">{t(copy.footer.email)}</span>
        </div>
      </div>

      <div className="container">
        <div className="demo-notice">
          <strong>{t(copy.footer.demoTitle)}</strong>
          <p>{t(copy.footer.demoText)}</p>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>
          © {year} {t(copy.brand)} · {t(copy.footer.rights)}
        </span>
        <span className="footer-built">{t(copy.footer.builtWith)}</span>
      </div>
    </footer>
  );
}
