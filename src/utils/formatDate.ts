import { format } from 'date-fns';

export function formatDateFull(date: Date | null): string {
  if (!date) return '';
  return format(date, 'EEEE, MMMM d, yyyy');
}

export function formatDateShort(date: Date | null): string {
  if (!date) return '';
  return format(date, 'yyyy-MM-dd');
}

export function formatTime(time: string): string {
  if (!time) return '';
  // Return 24h format as-is
  return time;
}
