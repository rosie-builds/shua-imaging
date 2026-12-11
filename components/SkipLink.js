'use client';

import { useI18n } from './Providers';
import { copy } from '@/lib/copy';

export default function SkipLink() {
  const { t } = useI18n();
  return (
    <a href="#main" className="skip-link">
      {t(copy.common.skip)}
    </a>
  );
}
