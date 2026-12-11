export const DAY_KEYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

export const dayNames = {
  en: { sun: 'Sunday', mon: 'Monday', tue: 'Tuesday', wed: 'Wednesday', thu: 'Thursday', fri: 'Friday', sat: 'Saturday' },
  ar: { sun: 'الأحد', mon: 'الاتنين', tue: 'التلات', wed: 'الأربع', thu: 'الخميس', fri: 'الجمعة', sat: 'السبت' },
};

export const dayShort = {
  en: { sun: 'Sun', mon: 'Mon', tue: 'Tue', wed: 'Wed', thu: 'Thu', fri: 'Fri', sat: 'Sat' },
  ar: { sun: 'حد', mon: 'اتنين', tue: 'تلات', wed: 'أربع', thu: 'خميس', fri: 'جمعة', sat: 'سبت' },
};

const CAIRO = 'Africa/Cairo';

export function cairoNow(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: CAIRO,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(date);
  const get = (type) => parts.find((p) => p.type === type)?.value || '';
  const map = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const weekday = map[get('weekday')] ?? 0;
  const hour = parseInt(get('hour'), 10) % 24;
  const minute = parseInt(get('minute'), 10);
  return { weekday, minutes: hour * 60 + minute, hour, minute };
}

const toMinutes = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

export function openStatus(center, now = cairoNow()) {
  const today = center.hours[now.weekday];
  if (today && now.minutes >= toMinutes(today.open) && now.minutes < toMinutes(today.close)) {
    return { open: true, closes: today.close };
  }
  if (today && now.minutes < toMinutes(today.open)) {
    return { open: false, opens: today.open, sameDay: true };
  }
  for (let i = 1; i <= 7; i += 1) {
    const next = center.hours[(now.weekday + i) % 7];
    if (next) return { open: false, opens: next.open, sameDay: false, daysAhead: i };
  }
  return { open: false };
}

export function dayLabel(index, lang) {
  return dayNames[lang][DAY_KEYS[index]];
}
