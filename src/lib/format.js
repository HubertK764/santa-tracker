export const formatDateTime = (time, timeZone) =>
  new Intl.DateTimeFormat('pl-PL', {
    day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', timeZone,
  }).format(time);

export function formatCountdown(ms) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(total / 86400);
  const hms = [Math.floor(total / 3600) % 24, Math.floor(total / 60) % 60, total % 60]
    .map((n) => String(n).padStart(2, '0'))
    .join(':');
  return days > 0 ? `${days} d ${hms}` : hms;
}
