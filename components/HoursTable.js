'use client';

import { useEffect, useState } from 'react';
import { useI18n } from './Providers';
import { copy } from '@/lib/copy';
import { cairoNow, dayLabel } from '@/lib/hours';

export default function HoursTable({ center }) {
  const { t, lang } = useI18n();
  const [today, setToday] = useState(null);

  useEffect(() => {
    setToday(cairoNow().weekday);
  }, []);

  const order = [6, 0, 1, 2, 3, 4, 5];

  return (
    <table className="hours-table">
      <caption className="sr-only">{t(copy.centersPage.hours)}</caption>
      <tbody>
        {order.map((day) => {
          const slot = center.hours[day];
          return (
            <tr key={day} className={today === day ? 'is-today' : undefined}>
              <th scope="row">
                {dayLabel(day, lang)}
                {today === day && <span className="today-tag">{t(copy.centersPage.today)}</span>}
              </th>
              <td dir="ltr">
                {slot ? `${slot.open} – ${slot.close}` : <span className="muted">{t(copy.centersPage.closedDay)}</span>}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
