'use client';

import {useLocale} from 'next-intl';
import {usePathname, useRouter} from '@/i18n/navigation';

const locales = [
  {code: 'pt', label: 'PT'},
  {code: 'es', label: 'ES'},
  {code: 'en', label: 'EN'},
  {code: 'qu', label: 'QU'}
];

export function LocaleSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  function changeLocale(newLocale: string) {
    router.replace(pathname, {
      locale: newLocale
    });
  }

  return (
    <select
      value={locale}
      onChange={(e) => changeLocale(e.target.value)}
    >
      {locales.map((item) => (
        <option key={item.code} value={item.code}>
          {item.label}
        </option>
      ))}
    </select>
  );
}