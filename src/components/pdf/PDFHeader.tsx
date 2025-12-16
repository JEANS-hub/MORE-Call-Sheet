import { View, Text } from '@react-pdf/renderer';
import { styles } from './PDFStyles';
import { formatDateFull } from '../../utils/formatDate';

interface PDFHeaderProps {
  showName: string;
  eventDate: Date | null;
  venueName: string;
}

export function PDFHeader({ showName, eventDate, venueName }: PDFHeaderProps) {
  return (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>MORE CALL SHEET</Text>
      <Text style={styles.headerSubtitle}>{showName || 'Event Name'}</Text>
      <Text style={styles.headerDate}>
        {formatDateFull(eventDate)} {venueName ? `• ${venueName}` : ''}
      </Text>
    </View>
  );
}
