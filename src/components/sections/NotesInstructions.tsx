import { memo } from 'react';
import { FileText, Wifi, AlertTriangle, Lightbulb } from 'lucide-react';
import { FormSection } from '../form/FormSection';
import { FieldWrapper } from '../form/FieldWrapper';
import { TextInput } from '../form/TextInput';
import { TextArea } from '../form/TextArea';
import type { CallSheetData } from '../../types/callsheet';

interface NotesInstructionsProps {
  data: CallSheetData;
  updateField: <K extends keyof CallSheetData>(field: K, value: CallSheetData[K]) => void;
  visibility: { [key: string]: boolean };
  toggleField: (field: string, value: boolean) => void;
}

export const NotesInstructions = memo(function NotesInstructions({
  data,
  updateField,
  visibility,
  toggleField
}: NotesInstructionsProps) {
  return (
    <FormSection title="Notes & Special Instructions" icon={<FileText className="w-6 h-6" />}>
      <p className="text-lg text-callsheet-muted mb-4">The "Fine Print"</p>

      {/* Venue Notes */}
      <FieldWrapper
        fieldKey="venueNotes"
        label="Venue Peculiarities"
        included={visibility.venueNotes}
        onToggle={toggleField}
      >
        <TextArea
          value={data.venueNotes}
          onChange={(v) => updateField('venueNotes', v)}
          placeholder='"Load-in is down the alley on 5th St.", "No smoking backstage", "Dressing room is upstairs with no elevator"'
          rows={3}
        />
      </FieldWrapper>

      {/* WiFi */}
      <FieldWrapper
        fieldKey="wifi"
        label="WiFi Information"
        included={visibility.wifi}
        onToggle={toggleField}
      >
        <div className="bg-gray-50 rounded-lg p-4 border border-callsheet-border">
          <div className="flex items-center gap-2 mb-3">
            <Wifi className="w-5 h-5 text-callsheet-muted" />
            <span className="font-medium text-lg">Backstage/Venue WiFi</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="text-base text-callsheet-muted mb-1 block">Network Name</label>
              <TextInput
                value={data.wifiNetwork}
                onChange={(v) => updateField('wifiNetwork', v)}
                placeholder="WiFi network name"
              />
            </div>
            <div>
              <label className="text-base text-callsheet-muted mb-1 block">Password</label>
              <TextInput
                value={data.wifiPassword}
                onChange={(v) => updateField('wifiPassword', v)}
                placeholder="WiFi password"
              />
            </div>
          </div>
        </div>
      </FieldWrapper>

      {/* Emergency Info */}
      <FieldWrapper
        fieldKey="emergency"
        label="Emergency Information"
        included={visibility.emergency}
        onToggle={toggleField}
      >
        <div className="bg-gray-200 rounded-lg p-4 border border-gray-500">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="w-5 h-5 text-gray-800" />
            <span className="font-medium text-lg text-gray-900">Nearest Hospital/Clinic</span>
          </div>
          <div className="space-y-3">
            <div>
              <label className="text-base text-gray-700 mb-1 block">Hospital Name</label>
              <TextInput
                value={data.emergencyHospital}
                onChange={(v) => updateField('emergencyHospital', v)}
                placeholder="Hospital/clinic name"
              />
            </div>
            <div>
              <label className="text-base text-gray-700 mb-1 block">Address</label>
              <TextInput
                value={data.emergencyAddress}
                onChange={(v) => updateField('emergencyAddress', v)}
                placeholder="Full address"
              />
            </div>
            <div>
              <label className="text-base text-gray-700 mb-1 block">Phone</label>
              <TextInput
                value={data.emergencyPhone}
                onChange={(v) => updateField('emergencyPhone', v)}
                placeholder="Emergency contact number"
                type="tel"
              />
            </div>
          </div>
        </div>
      </FieldWrapper>

      {/* Important Reminders */}
      <FieldWrapper
        fieldKey="importantReminders"
        label="Important Reminders"
        included={visibility.importantReminders}
        onToggle={toggleField}
      >
        <div className="flex items-start gap-2">
          <Lightbulb className="w-5 h-5 text-gray-600 mt-2" />
          <TextArea
            value={data.importantReminders}
            onChange={(v) => updateField('importantReminders', v)}
            placeholder='"All band must have ID for guest list", "Save parking receipts for reimbursement", "Stage right power outlet is broken"'
            rows={3}
            className="flex-1"
          />
        </div>
      </FieldWrapper>

      {/* Additional Notes */}
      <FieldWrapper
        fieldKey="additionalNotes"
        label="Additional Notes"
        included={visibility.additionalNotes}
        onToggle={toggleField}
      >
        <TextArea
          value={data.additionalNotes}
          onChange={(v) => updateField('additionalNotes', v)}
          placeholder="Any other important information not covered above..."
          rows={4}
        />
      </FieldWrapper>
    </FormSection>
  );
});
