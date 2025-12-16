// Contact type used throughout
export interface Contact {
  id: string;
  name: string;
  role: string;
  phone: string;
}

// Set time entry
export interface SetTime {
  id: string;
  time: string;
  description: string;
}

// Band member
export interface BandMember {
  id: string;
  name: string;
  role: string;
}

// Main form data structure
export interface CallSheetData {
  // Section 1: Show Identification
  showName: string;
  eventDate: Date | null;
  venueName: string;
  venueAddress: string;
  venueCoordinates: { lat: number; lng: number } | null;
  venuePhone: string;
  promoter: string;

  // Section 2: Schedule & Timings
  loadInTime: string;
  loadInAddress: string;
  getInTime: string;
  getInNotes: string;
  soundcheckTime: string;
  soundcheckNotes: string;
  doorsTime: string;
  showStartTime: string;
  setTimes: SetTime[];
  curfew: string;
  loadOutTime: string;

  // Section 3: Personnel & Contacts
  bandMembers: BandMember[];
  tourManager: Contact;
  productionManager: Contact;
  keyCrew: Contact[];
  venueProductionManager: Contact;
  venueStageManager: Contact;
  venueSound: Contact;
  venueHospitality: Contact;
  localContact: Contact;

  // Section 4: Travel & Logistics
  hotelName: string;
  hotelAddress: string;
  hotelPhone: string;
  hotelConfirmation: string;
  hotelCheckIn: string;
  hotelCheckOut: string;
  busParking: string;
  busCallTime: string;
  rentalVehicle: string;
  rentalPlate: string;
  parkingInstructions: string;
  merchContact: string;
  merchLocation: string;
  merchSettlement: string;

  // Section 5: Hospitality & Payment
  cateringDetails: string;
  riderNotes: string;
  guestListCount: string;
  guestListProcedure: string;
  compTickets: string;
  settlementDetails: string;

  // Section 6: Notes & Special Instructions
  venueNotes: string;
  wifiNetwork: string;
  wifiPassword: string;
  emergencyHospital: string;
  emergencyAddress: string;
  emergencyPhone: string;
  importantReminders: string;
  additionalNotes: string;
}

// Field visibility tracking
export interface FieldVisibility {
  [key: string]: boolean;
}

// Saved call sheet with metadata
export interface SavedCallSheet {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  data: CallSheetData;
  visibility: FieldVisibility;
}

// Metadata for listing saved call sheets
export interface SaveMetadata {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}
