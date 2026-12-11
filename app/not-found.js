'use client';

import Link from 'next/link';
import { useI18n } from '@/components/Providers';
import { copy } from '@/lib/copy';

export default function NotFound() {
  const { t } = useI18n();
  return (
    <section className="container not-found">
      <div style={{ display: 'grid', gap: 12, justifyItems: 'center' }}>
        <span className="eyebrow">404</span>
        <h1 style={{ fontSize: '2.1rem' }}>{t(copy.common.notFound)}</h1>
        <p className="muted">{t(copy.common.notFoundText)}</p>
        <Link href="/" className="btn btn-primary" style={{ marginTop: 8 }}>
          {t(copy.pwa.backHome)}
        </Link>
      </div>
    </section>
  );
}
