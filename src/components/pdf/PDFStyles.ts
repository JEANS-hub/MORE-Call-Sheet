import { StyleSheet, Font } from '@react-pdf/renderer';

// Register Andada Pro font
Font.register({
  family: 'Andada Pro',
  src: '/fonts/AndadaPro-VariableFont_wght.ttf',
  fontWeight: 'normal',
});

Font.register({
  family: 'Andada Pro',
  src: '/fonts/AndadaPro-VariableFont_wght.ttf',
  fontWeight: 'bold',
});

export const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontFamily: 'Andada Pro',
    fontSize: 15,
    color: '#171717',
  },
  header: {
    marginBottom: 20,
    borderBottom: '2px solid #262626',
    paddingBottom: 15,
  },
  headerTitle: {
    fontSize: 29,
    fontFamily: 'Andada Pro',
    fontWeight: 'bold',
    color: '#262626',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 19,
    color: '#737373',
  },
  headerDate: {
    fontSize: 17,
    color: '#171717',
    marginTop: 8,
  },
  section: {
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 17,
    fontFamily: 'Andada Pro',
    fontWeight: 'bold',
    color: '#171717',
    backgroundColor: '#f5f5f5',
    padding: 8,
    marginBottom: 10,
    borderRadius: 4,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 6,
  },
  label: {
    width: '35%',
    fontFamily: 'Andada Pro',
    fontWeight: 'bold',
    color: '#737373',
    fontSize: 14,
  },
  value: {
    width: '65%',
    color: '#171717',
  },
  fullWidth: {
    marginBottom: 8,
  },
  fullWidthLabel: {
    fontFamily: 'Andada Pro',
    fontWeight: 'bold',
    color: '#737373',
    fontSize: 14,
    marginBottom: 3,
  },
  fullWidthValue: {
    color: '#171717',
    lineHeight: 1.4,
  },
  contactCard: {
    backgroundColor: '#fafafa',
    padding: 8,
    marginBottom: 6,
    borderRadius: 4,
    border: '1px solid #d4d4d4',
  },
  contactName: {
    fontFamily: 'Andada Pro',
    fontWeight: 'bold',
    marginBottom: 2,
  },
  contactRole: {
    color: '#737373',
    fontSize: 14,
  },
  contactPhone: {
    color: '#404040',
    fontSize: 14,
  },
  scheduleItem: {
    flexDirection: 'row',
    marginBottom: 4,
    paddingBottom: 4,
    borderBottom: '1px solid #d4d4d4',
  },
  scheduleTime: {
    width: '25%',
    fontFamily: 'Andada Pro',
    fontWeight: 'bold',
  },
  scheduleDesc: {
    width: '75%',
  },
  warningBox: {
    backgroundColor: '#f5f5f5',
    padding: 8,
    marginBottom: 10,
    borderRadius: 4,
    border: '1px solid #a3a3a3',
  },
  warningText: {
    color: '#404040',
    fontSize: 14,
  },
  emergencyBox: {
    backgroundColor: '#e5e5e5',
    padding: 8,
    marginTop: 10,
    borderRadius: 4,
    border: '1px solid #737373',
  },
  emergencyTitle: {
    fontFamily: 'Andada Pro',
    fontWeight: 'bold',
    color: '#262626',
    marginBottom: 4,
  },
  footer: {
    position: 'absolute',
    bottom: 30,
    left: 40,
    right: 40,
    textAlign: 'center',
    color: '#a3a3a3',
    fontSize: 13,
    borderTop: '1px solid #d4d4d4',
    paddingTop: 10,
  },
  twoColumn: {
    flexDirection: 'row',
    gap: 20,
  },
  column: {
    flex: 1,
  },
  mapLink: {
    color: '#404040',
    fontSize: 14,
    textDecoration: 'underline',
  },
  curfewHighlight: {
    backgroundColor: '#e5e5e5',
    padding: 4,
    borderRadius: 2,
  },
});
