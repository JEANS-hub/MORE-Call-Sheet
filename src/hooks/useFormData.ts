import { useState, useCallback } from 'react';
import type { CallSheetData, Contact, BandMember, SetTime } from '../types/callsheet';

// Generate unique IDs
const generateId = () => Math.random().toString(36).substring(2, 9);

// Create empty contact
const createEmptyContact = (): Contact => ({
  id: generateId(),
  name: '',
  role: '',
  phone: '',
});

// Create empty band member
const createEmptyBandMember = (): BandMember => ({
  id: generateId(),
  name: '',
  role: '',
});

// Create empty set time
const createEmptySetTime = (): SetTime => ({
  id: generateId(),
  time: '',
  description: '',
});

// Initial form state
const initialFormData: CallSheetData = {
  // Section 1
  showName: '',
  eventDate: null,
  venueName: '',
  venueAddress: '',
  venueCoordinates: null,
  venuePhone: '',
  promoter: '',

  // Section 2
  loadInTime: '',
  loadInAddress: '',
  getInTime: '',
  getInNotes: '',
  soundcheckTime: '',
  soundcheckNotes: '',
  doorsTime: '',
  showStartTime: '',
  setTimes: [createEmptySetTime()],
  curfew: '',
  loadOutTime: '',

  // Section 3
  bandMembers: [createEmptyBandMember()],
  tourManager: createEmptyContact(),
  productionManager: createEmptyContact(),
  keyCrew: [createEmptyContact()],
  venueProductionManager: createEmptyContact(),
  venueStageManager: createEmptyContact(),
  venueSound: createEmptyContact(),
  venueHospitality: createEmptyContact(),
  localContact: createEmptyContact(),

  // Section 4
  hotelName: '',
  hotelAddress: '',
  hotelPhone: '',
  hotelConfirmation: '',
  hotelCheckIn: '',
  hotelCheckOut: '',
  busParking: '',
  busCallTime: '',
  rentalVehicle: '',
  rentalPlate: '',
  parkingInstructions: '',
  merchContact: '',
  merchLocation: '',
  merchSettlement: '',

  // Section 5
  cateringDetails: '',
  riderNotes: '',
  guestListCount: '',
  guestListProcedure: '',
  compTickets: '',
  settlementDetails: '',

  // Section 6
  venueNotes: '',
  wifiNetwork: '',
  wifiPassword: '',
  emergencyHospital: '',
  emergencyAddress: '',
  emergencyPhone: '',
  importantReminders: '',
  additionalNotes: '',
};

export function useFormData() {
  const [formData, setFormData] = useState<CallSheetData>(initialFormData);

  // Update a single field
  const updateField = useCallback(<K extends keyof CallSheetData>(
    field: K,
    value: CallSheetData[K]
  ) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  }, []);

  // Band members management
  const addBandMember = useCallback(() => {
    setFormData(prev => ({
      ...prev,
      bandMembers: [...prev.bandMembers, createEmptyBandMember()],
    }));
  }, []);

  const removeBandMember = useCallback((id: string) => {
    setFormData(prev => ({
      ...prev,
      bandMembers: prev.bandMembers.filter(m => m.id !== id),
    }));
  }, []);

  const updateBandMember = useCallback((id: string, member: BandMember) => {
    setFormData(prev => ({
      ...prev,
      bandMembers: prev.bandMembers.map(m => m.id === id ? member : m),
    }));
  }, []);

  // Key crew management
  const addCrewMember = useCallback(() => {
    setFormData(prev => ({
      ...prev,
      keyCrew: [...prev.keyCrew, createEmptyContact()],
    }));
  }, []);

  const removeCrewMember = useCallback((id: string) => {
    setFormData(prev => ({
      ...prev,
      keyCrew: prev.keyCrew.filter(c => c.id !== id),
    }));
  }, []);

  const updateCrewMember = useCallback((id: string, contact: Contact) => {
    setFormData(prev => ({
      ...prev,
      keyCrew: prev.keyCrew.map(c => c.id === id ? contact : c),
    }));
  }, []);

  // Set times management
  const addSetTime = useCallback(() => {
    setFormData(prev => ({
      ...prev,
      setTimes: [...prev.setTimes, createEmptySetTime()],
    }));
  }, []);

  const removeSetTime = useCallback((id: string) => {
    setFormData(prev => ({
      ...prev,
      setTimes: prev.setTimes.filter(s => s.id !== id),
    }));
  }, []);

  const updateSetTime = useCallback((id: string, entry: SetTime) => {
    setFormData(prev => ({
      ...prev,
      setTimes: prev.setTimes.map(s => s.id === id ? entry : s),
    }));
  }, []);

  // Reset form
  const resetForm = useCallback(() => {
    setFormData(initialFormData);
  }, []);

  // Load form data (for restoring saved call sheets)
  const loadFormData = useCallback((data: CallSheetData) => {
    setFormData(data);
  }, []);

  return {
    formData,
    updateField,
    addBandMember,
    removeBandMember,
    updateBandMember,
    addCrewMember,
    removeCrewMember,
    updateCrewMember,
    addSetTime,
    removeSetTime,
    updateSetTime,
    resetForm,
    loadFormData,
  };
}
