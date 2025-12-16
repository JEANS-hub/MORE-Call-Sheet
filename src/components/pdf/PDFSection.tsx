import { View, Text } from '@react-pdf/renderer';
import { styles } from './PDFStyles';

interface PDFSectionProps {
  title: string;
  children: React.ReactNode;
}

export function PDFSection({ title, children }: PDFSectionProps) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

interface PDFRowProps {
  label: string;
  value: string | undefined | null;
}

export function PDFRow({ label, value }: PDFRowProps) {
  if (!value) return null;
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

interface PDFFullWidthProps {
  label: string;
  value: string | undefined | null;
}

export function PDFFullWidth({ label, value }: PDFFullWidthProps) {
  if (!value) return null;
  return (
    <View style={styles.fullWidth}>
      <Text style={styles.fullWidthLabel}>{label}</Text>
      <Text style={styles.fullWidthValue}>{value}</Text>
    </View>
  );
}

interface PDFContactProps {
  name: string;
  role: string;
  phone: string;
}

export function PDFContact({ name, role, phone }: PDFContactProps) {
  if (!name && !role && !phone) return null;
  return (
    <View style={styles.contactCard}>
      <Text style={styles.contactName}>{name || 'TBD'}</Text>
      {role && <Text style={styles.contactRole}>{role}</Text>}
      {phone && <Text style={styles.contactPhone}>{phone}</Text>}
    </View>
  );
}
