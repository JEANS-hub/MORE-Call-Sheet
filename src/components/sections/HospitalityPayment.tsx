import { memo } from 'react';
import { Coffee, DollarSign, Ticket, ListChecks } from 'lucide-react';
import { FormSection } from '../form/FormSection';
import { FieldWrapper } from '../form/FieldWrapper';
import { TextInput } from '../form/TextInput';
import { TextArea } from '../form/TextArea';
import type { CallSheetData } from '../../types/callsheet';

interface HospitalityPaymentProps {
  data: CallSheetData;
  updateField: <K extends keyof CallSheetData>(field: K, value: CallSheetData[K]) => void;
  visibility: { [key: string]: boolean };
  toggleField: (field: string, value: boolean) => void;
}

export const HospitalityPayment = memo(function HospitalityPayment({
  data,
  updateField,
  visibility,
  toggleField
}: HospitalityPaymentProps) {
  return (
    <FormSection title="Hospitality & Payment" icon={<Coffee className="w-6 h-6" />}>
      <p className="text-lg text-callsheet-muted mb-4">The "Amenities & Money"</p>

      {/* Catering */}
      <FieldWrapper
        fieldKey="catering"
        label="Catering/Meals Provided"
        included={visibility.catering}
        onToggle={toggleField}
      >
        <TextArea
          value={data.cateringDetails}
          onChange={(v) => updateField('cateringDetails', v)}
          placeholder='What the venue is supplying (e.g., "Hot meal for 10 at 6 PM")'
          rows={2}
        />
      </FieldWrapper>

      {/* Rider */}
      <FieldWrapper
        fieldKey="rider"
        label="Rider (Dressing Room)"
        included={visibility.rider}
        onToggle={toggleField}
      >
        <TextArea
          value={data.riderNotes}
          onChange={(v) => updateField('riderNotes', v)}
          placeholder="Specific food/drink requests: water, beer, fruit, towels, etc."
          rows={3}
        />
      </FieldWrapper>

      {/* Guest List */}
      <FieldWrapper
        fieldKey="guestList"
        label="Guest List"
        included={visibility.guestList}
        onToggle={toggleField}
      >
        <div className="bg-gray-50 rounded-lg p-4 border border-callsheet-border space-y-3">
          <div className="flex items-center gap-2 mb-2">
            <ListChecks className="w-5 h-5 text-callsheet-muted" />
            <span className="font-medium text-lg">Guest List Details</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="text-base text-callsheet-muted mb-1 block">Number of Passes</label>
              <TextInput
                value={data.guestListCount}
                onChange={(v) => updateField('guestListCount', v)}
                placeholder="e.g., 10 passes"
              />
            </div>
            <div>
              <label className="text-base text-callsheet-muted mb-1 block">Pick-Up Procedure</label>
              <TextInput
                value={data.guestListProcedure}
                onChange={(v) => updateField('guestListProcedure', v)}
                placeholder='e.g., "At box office, under Band Name"'
              />
            </div>
          </div>
        </div>
      </FieldWrapper>

      {/* Comp Tickets */}
      <FieldWrapper
        fieldKey="compTickets"
        label="Comp Tickets"
        included={visibility.compTickets}
        onToggle={toggleField}
      >
        <div className="flex items-start gap-2">
          <Ticket className="w-5 h-5 text-callsheet-muted mt-2" />
          <TextInput
            value={data.compTickets}
            onChange={(v) => updateField('compTickets', v)}
            placeholder="Number and type of comp tickets for band/crew"
            className="flex-1"
          />
        </div>
      </FieldWrapper>

      {/* Settlement */}
      <FieldWrapper
        fieldKey="settlement"
        label="Settlement"
        included={visibility.settlement}
        onToggle={toggleField}
      >
        <div className="bg-gray-100 rounded-lg p-4 border border-gray-400">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="w-5 h-5 text-gray-700" />
            <span className="font-medium text-lg text-gray-800">Payment Details</span>
          </div>
          <TextArea
            value={data.settlementDetails}
            onChange={(v) => updateField('settlementDetails', v)}
            placeholder='When and where you get paid (e.g., "After show at box office with PM")'
            rows={2}
          />
        </div>
      </FieldWrapper>
    </FormSection>
  );
});
