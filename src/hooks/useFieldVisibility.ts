import { useState, useCallback } from 'react';
import type { FieldVisibility } from '../types/callsheet';

// All fields default to included
const createInitialVisibility = (): FieldVisibility => ({
  // Section 1
  showName: true,
  eventDate: true,
  venueName: true,
  venueAddress: true,
  venuePhone: true,
  promoter: true,

  // Section 2
  loadInTime: true,
  loadInAddress: true,
  getInTime: true,
  getInNotes: true,
  soundcheckTime: true,
  soundcheckNotes: true,
  doorsTime: true,
  showStartTime: true,
  setTimes: true,
  curfew: true,
  loadOutTime: true,

  // Section 3
  bandMembers: true,
  tourManager: true,
  productionManager: true,
  keyCrew: true,
  venueProductionManager: true,
  venueStageManager: true,
  venueSound: true,
  venueHospitality: true,
  localContact: true,

  // Section 4
  hotel: true,
  busParking: true,
  busCallTime: true,
  rentalVehicle: true,
  merchandise: true,

  // Section 5
  catering: true,
  rider: true,
  guestList: true,
  compTickets: true,
  settlement: true,

  // Section 6
  venueNotes: true,
  wifi: true,
  emergency: true,
  importantReminders: true,
  additionalNotes: true,
});

export function useFieldVisibility() {
  const [visibility, setVisibility] = useState<FieldVisibility>(createInitialVisibility());

  const toggleField = useCallback((field: string, value: boolean) => {
    setVisibility(prev => ({ ...prev, [field]: value }));
  }, []);

  const isFieldVisible = useCallback((field: string): boolean => {
    return visibility[field] ?? true;
  }, [visibility]);

  const resetVisibility = useCallback(() => {
    setVisibility(createInitialVisibility());
  }, []);

  // Toggle all fields in a section
  const toggleSection = useCallback((fields: string[], value: boolean) => {
    setVisibility(prev => {
      const updates: FieldVisibility = {};
      fields.forEach(field => {
        updates[field] = value;
      });
      return { ...prev, ...updates };
    });
  }, []);

  // Load visibility settings (for restoring saved call sheets)
  const loadVisibility = useCallback((newVisibility: FieldVisibility) => {
    setVisibility(newVisibility);
  }, []);

  return {
    visibility,
    toggleField,
    isFieldVisible,
    resetVisibility,
    toggleSection,
    loadVisibility,
  };
}
