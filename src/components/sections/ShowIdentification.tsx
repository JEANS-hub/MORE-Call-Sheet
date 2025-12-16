import { memo } from 'react';
import { Music } from 'lucide-react';
import { FormSection } from '../form/FormSection';
import { FieldWrapper } from '../form/FieldWrapper';
import { TextInput } from '../form/TextInput';
import { DatePickerInput } from '../form/DatePickerInput';
import { AddressWithMap } from '../form/AddressWithMap';
import type { CallSheetData } from '../../types/callsheet';

interface ShowIdentificationProps {
  data: CallSheetData;
  updateField: <K extends keyof CallSheetData>(field: K, value: CallSheetData[K]) => void;
  visibility: { [key: string]: boolean };
  toggleField: (field: string, value: boolean) => void;
}

export const ShowIdentification = memo(function ShowIdentification({
  data,
  updateField,
  visibility,
  toggleField
}: ShowIdentificationProps) {
  return (
    <FormSection title="Show Identification" icon={<Music className="w-6 h-6" />}>
      <p className="text-lg text-callsheet-muted mb-4">The "What & Where"</p>

      <FieldWrapper
        fieldKey="showName"
        label="Show/Event Name"
        included={visibility.showName}
        onToggle={toggleField}
        required
      >
        <TextInput
          value={data.showName}
          onChange={(v) => updateField('showName', v)}
          placeholder='e.g., "Summer Fest 2024", "Album Release Tour"'
        />
      </FieldWrapper>

      <FieldWrapper
        fieldKey="eventDate"
        label="Date"
        included={visibility.eventDate}
        onToggle={toggleField}
        required
      >
        <DatePickerInput
          selected={data.eventDate}
          onChange={(date) => updateField('eventDate', date)}
          placeholder="Click to select date"
        />
      </FieldWrapper>

      <FieldWrapper
        fieldKey="venueName"
        label="Venue Name"
        included={visibility.venueName}
        onToggle={toggleField}
        required
      >
        <TextInput
          value={data.venueName}
          onChange={(v) => updateField('venueName', v)}
          placeholder="Official venue name"
        />
      </FieldWrapper>

      <FieldWrapper
        fieldKey="venueAddress"
        label="Venue Address"
        included={visibility.venueAddress}
        onToggle={toggleField}
      >
        <AddressWithMap
          value={data.venueAddress}
          onChange={(v) => updateField('venueAddress', v)}
          onCoordinatesChange={(coords) => updateField('venueCoordinates', coords)}
          placeholder="Full street address (including loading dock if applicable)"
        />
      </FieldWrapper>

      <FieldWrapper
        fieldKey="venuePhone"
        label="Venue Phone"
        included={visibility.venuePhone}
        onToggle={toggleField}
      >
        <TextInput
          value={data.venuePhone}
          onChange={(v) => updateField('venuePhone', v)}
          placeholder="Box office or main line"
          type="tel"
        />
      </FieldWrapper>

      <FieldWrapper
        fieldKey="promoter"
        label="Promoter"
        included={visibility.promoter}
        onToggle={toggleField}
      >
        <TextInput
          value={data.promoter}
          onChange={(v) => updateField('promoter', v)}
          placeholder="Company/person who booked the show"
        />
      </FieldWrapper>
    </FormSection>
  );
});
