'use client';

import Link from 'next/link';
import { useI18n } from '@/components/Providers';
import { copy } from '@/lib/copy';

export default function Offline() {
  const { t } = useI18n();
  return (
    <section className="container not-found">
      <div style={{ display: 'grid', gap: 12, justifyItems: 'center', maxWidth: 460 }}>
        <span className="eyebrow">{t(copy.pwa.offline)}</span>
        <h1 style={{ fontSize: '2rem' }}>{t(copy.pwa.offlineText)}</h1>
        <Link href="/" className="btn btn-primary" style={{ marginTop: 8 }}>
          {t(copy.pwa.backHome)}
        </Link>
      </div>
    </section>
  );
}
