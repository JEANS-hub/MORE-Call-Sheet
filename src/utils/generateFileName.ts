import { formatDateShort } from './formatDate';

export function generateFileName(showName: string, date: Date | null): string {
  const sanitizedName = showName
    .replace(/[^a-zA-Z0-9\s]/g, '')
    .replace(/\s+/g, '_')
    .substring(0, 50) || 'Event';

  const dateStr = date ? formatDateShort(date) : 'NoDate';

  return `Call_Sheet_${sanitizedName}_${dateStr}.pdf`;
}
