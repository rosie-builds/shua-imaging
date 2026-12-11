'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { useI18n } from './Providers';
import { copy } from '@/lib/copy';
import { LogoMark } from './Icons';

const links = [
  { href: '/services', label: copy.nav.services },
  { href: '/centers', label: copy.nav.centers },
  { href: '/prepare', label: copy.nav.prepare },
];

export default function Header() {
  const { lang, toggle, t } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href) => pathname === href || pathname === `${href}/` || pathname.startsWith(`${href}/`);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label={t(copy.brand)}>
          <LogoMark />
          <span className="brand-text">
            <strong>{t(copy.brand)}</strong>
            <em>{t(copy.brandLine)}</em>
          </span>
        </Link>

        <nav className="nav-desktop" aria-label="Main">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className={`nav-link${isActive(link.href) ? ' is-active' : ''}`}>
              {t(link.label)}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <button type="button" className="lang-toggle" onClick={toggle} aria-label={t(copy.langToggle)}>
            <span className="lang-label">{t(copy.langToggle)}</span>
            <svg className="lang-globe" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <circle cx="12" cy="12" r="9" />
              <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
            </svg>
          </button>
          <Link href="/book" className="btn btn-primary btn-sm header-book">
            {t(copy.nav.book)}
          </Link>
          <button
            type="button"
            className="menu-toggle"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 0.61, 0.36, 1] }}
          >
            <div className="mobile-menu-inner">
              {links.map((link) => (
                <Link key={link.href} href={link.href} className="mobile-link">
                  {t(link.label)}
                </Link>
              ))}
              <Link href="/book" className="btn btn-primary mobile-book">
                {t(copy.nav.book)}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
