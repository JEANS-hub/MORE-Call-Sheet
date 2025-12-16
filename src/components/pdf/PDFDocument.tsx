import { Document, Page, View, Text, Link, Image } from '@react-pdf/renderer';
import { styles } from './PDFStyles';
import { PDFHeader } from './PDFHeader';
import { PDFSection, PDFRow, PDFFullWidth, PDFContact } from './PDFSection';
import type { CallSheetData, FieldVisibility } from '../../types/callsheet';
import { formatDateFull, formatTime } from '../../utils/formatDate';
import { getGoogleMapsUrl } from '../../utils/geocoding';

interface PDFDocumentProps {
  data: CallSheetData;
  visibility: FieldVisibility;
}

export function CallSheetPDF({ data, visibility }: PDFDocumentProps) {
  const v = (key: string) => visibility[key] !== false;

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <PDFHeader
          showName={data.showName}
          eventDate={data.eventDate}
          venueName={data.venueName}
        />

        {/* Section 1: Show Identification */}
        <PDFSection title="SHOW IDENTIFICATION">
          {v('showName') && <PDFRow label="Show/Event" value={data.showName} />}
          {v('eventDate') && <PDFRow label="Date" value={formatDateFull(data.eventDate)} />}
          {v('venueName') && <PDFRow label="Venue" value={data.venueName} />}
          {v('venueAddress') && (
            <View style={styles.row}>
              <Text style={styles.label}>Address</Text>
              <View style={{ width: '65%' }}>
                <Text style={styles.value}>{data.venueAddress}</Text>
                {data.venueAddress && (
                  <Link src={getGoogleMapsUrl(data.venueAddress)} style={styles.mapLink}>
                    View on Google Maps
                  </Link>
                )}
              </View>
            </View>
          )}
          {v('venuePhone') && <PDFRow label="Venue Phone" value={data.venuePhone} />}
          {v('promoter') && <PDFRow label="Promoter" value={data.promoter} />}
        </PDFSection>

        {/* Section 2: Schedule & Timings */}
        <PDFSection title="SCHEDULE & TIMINGS (ALL TIMES LOCAL)">
          <View style={styles.warningBox}>
            <Text style={styles.warningText}>All times are LOCAL VENUE TIME</Text>
          </View>

          {v('loadInTime') && <PDFRow label="Load-In" value={formatTime(data.loadInTime)} />}
          {v('loadInAddress') && data.loadInAddress && (
            <PDFRow label="Load-In Address" value={data.loadInAddress} />
          )}
          {v('getInTime') && <PDFRow label="Get In" value={formatTime(data.getInTime)} />}
          {v('getInNotes') && data.getInNotes && (
            <PDFFullWidth label="Get In Notes" value={data.getInNotes} />
          )}
          {v('soundcheckTime') && <PDFRow label="Soundcheck" value={formatTime(data.soundcheckTime)} />}
          {v('soundcheckNotes') && data.soundcheckNotes && (
            <PDFFullWidth label="Soundcheck Notes" value={data.soundcheckNotes} />
          )}
          {v('doorsTime') && <PDFRow label="Doors" value={formatTime(data.doorsTime)} />}
          {v('showStartTime') && <PDFRow label="Show Start" value={formatTime(data.showStartTime)} />}

          {v('setTimes') && data.setTimes.length > 0 && data.setTimes.some(s => s.time || s.description) && (
            <View style={{ marginTop: 10, marginBottom: 10 }}>
              <Text style={styles.fullWidthLabel}>SET TIMES</Text>
              {data.setTimes.filter(s => s.time || s.description).map((set, idx) => (
                <View key={idx} style={styles.scheduleItem}>
                  <Text style={styles.scheduleTime}>{formatTime(set.time)}</Text>
                  <Text style={styles.scheduleDesc}>{set.description}</Text>
                </View>
              ))}
            </View>
          )}

          {v('curfew') && data.curfew && (
            <PDFRow label="Ending Show" value={formatTime(data.curfew)} />
          )}
          {v('loadOutTime') && <PDFRow label="Load-Out" value={formatTime(data.loadOutTime)} />}
        </PDFSection>

        {/* Section 3: Personnel & Contacts */}
        <PDFSection title="PERSONNEL & CONTACTS">
          {v('bandMembers') && data.bandMembers.some(m => m.name) && (
            <View style={{ marginBottom: 10 }}>
              <Text style={styles.fullWidthLabel}>BAND MEMBERS</Text>
              {data.bandMembers.filter(m => m.name).map((member, idx) => (
                <Text key={idx} style={{ marginBottom: 2 }}>
                  • {member.name}{member.role ? ` - ${member.role}` : ''}
                </Text>
              ))}
            </View>
          )}

          <View style={styles.twoColumn}>
            <View style={styles.column}>
              <Text style={styles.fullWidthLabel}>YOUR TEAM</Text>
              {v('tourManager') && <PDFContact {...data.tourManager} />}
              {v('productionManager') && <PDFContact {...data.productionManager} />}
              {v('keyCrew') && data.keyCrew.filter(c => c.name).map((crew, idx) => (
                <PDFContact key={idx} {...crew} />
              ))}
            </View>
            <View style={styles.column}>
              <Text style={styles.fullWidthLabel}>VENUE CONTACTS</Text>
              {v('venueProductionManager') && <PDFContact {...data.venueProductionManager} />}
              {v('venueStageManager') && <PDFContact {...data.venueStageManager} />}
              {v('venueSound') && <PDFContact {...data.venueSound} />}
              {v('venueHospitality') && <PDFContact {...data.venueHospitality} />}
            </View>
          </View>

          {v('localContact') && data.localContact.name && (
            <View style={{ marginTop: 10 }}>
              <Text style={styles.fullWidthLabel}>LOCAL CONTACT</Text>
              <PDFContact {...data.localContact} />
            </View>
          )}
        </PDFSection>

        {/* Section 4: Travel & Logistics */}
        <PDFSection title="TRAVEL & LOGISTICS">
          {v('hotel') && (data.hotelName || data.hotelAddress) && (
            <View style={styles.contactCard}>
              <Text style={styles.contactName}>Hotel: {data.hotelName}</Text>
              {data.hotelAddress && <Text style={styles.contactRole}>{data.hotelAddress}</Text>}
              {data.hotelPhone && <Text style={styles.contactPhone}>Phone: {data.hotelPhone}</Text>}
              {data.hotelConfirmation && (
                <Text style={{ fontSize: 9, marginTop: 4 }}>Confirmation: {data.hotelConfirmation}</Text>
              )}
              {(data.hotelCheckIn || data.hotelCheckOut) && (
                <Text style={{ fontSize: 9 }}>
                  Check-in: {formatTime(data.hotelCheckIn)} | Check-out: {formatTime(data.hotelCheckOut)}
                </Text>
              )}
            </View>
          )}

          {v('busParking') && <PDFFullWidth label="Bus/Truck Parking" value={data.busParking} />}
          {v('busCallTime') && <PDFRow label="Bus Call" value={formatTime(data.busCallTime)} />}

          {v('rentalVehicle') && (data.rentalVehicle || data.rentalPlate) && (
            <View style={{ marginTop: 8 }}>
              <PDFRow label="Rental Vehicle" value={data.rentalVehicle} />
              <PDFRow label="License Plate" value={data.rentalPlate} />
              {data.parkingInstructions && (
                <PDFFullWidth label="Parking Instructions" value={data.parkingInstructions} />
              )}
            </View>
          )}

          {v('merchandise') && (data.merchContact || data.merchLocation) && (
            <View style={{ marginTop: 8 }}>
              <Text style={styles.fullWidthLabel}>MERCHANDISE</Text>
              <PDFRow label="Contact" value={data.merchContact} />
              <PDFRow label="Location" value={data.merchLocation} />
              <PDFRow label="Settlement" value={data.merchSettlement} />
            </View>
          )}
        </PDFSection>

        {/* Section 5: Hospitality & Payment */}
        <PDFSection title="HOSPITALITY & PAYMENT">
          {v('catering') && <PDFFullWidth label="Catering/Meals" value={data.cateringDetails} />}
          {v('rider') && <PDFFullWidth label="Rider (Dressing Room)" value={data.riderNotes} />}

          {v('guestList') && (data.guestListCount || data.guestListProcedure) && (
            <View style={styles.row}>
              <Text style={styles.label}>Guest List</Text>
              <Text style={styles.value}>
                {data.guestListCount}{data.guestListProcedure ? ` - ${data.guestListProcedure}` : ''}
              </Text>
            </View>
          )}

          {v('compTickets') && <PDFRow label="Comp Tickets" value={data.compTickets} />}
          {v('settlement') && <PDFFullWidth label="Settlement" value={data.settlementDetails} />}
        </PDFSection>

        {/* Section 6: Notes & Special Instructions */}
        <PDFSection title="NOTES & SPECIAL INSTRUCTIONS">
          {v('venueNotes') && <PDFFullWidth label="Venue Notes" value={data.venueNotes} />}

          {v('wifi') && (data.wifiNetwork || data.wifiPassword) && (
            <View style={styles.row}>
              <Text style={styles.label}>WiFi</Text>
              <Text style={styles.value}>
                Network: {data.wifiNetwork || 'N/A'} | Password: {data.wifiPassword || 'N/A'}
              </Text>
            </View>
          )}

          {v('importantReminders') && (
            <PDFFullWidth label="Important Reminders" value={data.importantReminders} />
          )}
          {v('additionalNotes') && (
            <PDFFullWidth label="Additional Notes" value={data.additionalNotes} />
          )}

          {v('emergency') && (data.emergencyHospital || data.emergencyAddress) && (
            <View style={styles.emergencyBox}>
              <Text style={styles.emergencyTitle}>EMERGENCY - Nearest Hospital</Text>
              <Text>{data.emergencyHospital}</Text>
              <Text style={{ fontSize: 9 }}>{data.emergencyAddress}</Text>
              {data.emergencyPhone && (
                <Text style={{ fontSize: 9, marginTop: 2 }}>Phone: {data.emergencyPhone}</Text>
              )}
            </View>
          )}
        </PDFSection>

        {/* Footer */}
        <View style={styles.footer}>
          <View style={{ flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
            <Text>POWERED BY MORE IS MORE! AGENCY • {new Date().toLocaleDateString()}</Text>
            <Image
              src="/logo.png"
              style={{ width: 100, height: 100 }}
            />
          </View>
        </View>
      </Page>
    </Document>
  );
}
