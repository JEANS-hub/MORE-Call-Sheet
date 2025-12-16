import { memo } from 'react';
import { Clock, Plus, AlertCircle } from 'lucide-react';
import { FormSection } from '../form/FormSection';
import { FieldWrapper } from '../form/FieldWrapper';
import { TextInput } from '../form/TextInput';
import { TextArea } from '../form/TextArea';
import { TimeInput } from '../form/TimeInput';
import { SetTimeEntry } from '../form/SetTimeEntry';
import type { CallSheetData, SetTime } from '../../types/callsheet';

interface ScheduleTimingsProps {
  data: CallSheetData;
  updateField: <K extends keyof CallSheetData>(field: K, value: CallSheetData[K]) => void;
  visibility: { [key: string]: boolean };
  toggleField: (field: string, value: boolean) => void;
  addSetTime: () => void;
  removeSetTime: (id: string) => void;
  updateSetTime: (id: string, entry: SetTime) => void;
}

export const ScheduleTimings = memo(function ScheduleTimings({
  data,
  updateField,
  visibility,
  toggleField,
  addSetTime,
  removeSetTime,
  updateSetTime,
}: ScheduleTimingsProps) {
  return (
    <FormSection title="Schedule & Timings" icon={<Clock className="w-6 h-6" />}>
      <div className="bg-gray-100 border border-gray-400 rounded-lg p-3 mb-4 flex items-start gap-2">
        <AlertCircle className="w-5 h-5 text-gray-700 flex-shrink-0 mt-0.5" />
        <p className="text-lg text-gray-800">
          <strong>All times are LOCAL VENUE TIME.</strong> This is the most critical section of the call sheet.
        </p>
      </div>

      <FieldWrapper
        fieldKey="loadInTime"
        label="Load-In Time"
        included={visibility.loadInTime}
        onToggle={toggleField}
      >
        <TimeInput
          value={data.loadInTime}
          onChange={(v) => updateField('loadInTime', v)}
        />
      </FieldWrapper>

      <FieldWrapper
        fieldKey="loadInAddress"
        label="Load-In Address (if different from venue)"
        included={visibility.loadInAddress}
        onToggle={toggleField}
      >
        <TextInput
          value={data.loadInAddress}
          onChange={(v) => updateField('loadInAddress', v)}
          placeholder="Specific loading dock address"
        />
      </FieldWrapper>

      <FieldWrapper
        fieldKey="getInTime"
        label="Get In Time"
        included={visibility.getInTime}
        onToggle={toggleField}
      >
        <TimeInput
          value={data.getInTime}
          onChange={(v) => updateField('getInTime', v)}
        />
      </FieldWrapper>

      <FieldWrapper
        fieldKey="getInNotes"
        label="Get In Notes"
        included={visibility.getInNotes}
        onToggle={toggleField}
      >
        <TextArea
          value={data.getInNotes}
          onChange={(v) => updateField('getInNotes', v)}
          placeholder="Details about get in requirements..."
          rows={2}
        />
      </FieldWrapper>

      <FieldWrapper
        fieldKey="soundcheckTime"
        label="Soundcheck Time"
        included={visibility.soundcheckTime}
        onToggle={toggleField}
      >
        <TimeInput
          value={data.soundcheckTime}
          onChange={(v) => updateField('soundcheckTime', v)}
        />
      </FieldWrapper>

      <FieldWrapper
        fieldKey="soundcheckNotes"
        label="Soundcheck Notes"
        included={visibility.soundcheckNotes}
        onToggle={toggleField}
      >
        <TextArea
          value={data.soundcheckNotes}
          onChange={(v) => updateField('soundcheckNotes', v)}
          placeholder="Which band goes first in multi-act show, special requirements..."
          rows={2}
        />
      </FieldWrapper>

      <FieldWrapper
        fieldKey="doorsTime"
        label="Doors Time"
        included={visibility.doorsTime}
        onToggle={toggleField}
      >
        <TimeInput
          value={data.doorsTime}
          onChange={(v) => updateField('doorsTime', v)}
        />
      </FieldWrapper>

      <FieldWrapper
        fieldKey="showStartTime"
        label="Show Start Time"
        included={visibility.showStartTime}
        onToggle={toggleField}
      >
        <TimeInput
          value={data.showStartTime}
          onChange={(v) => updateField('showStartTime', v)}
        />
      </FieldWrapper>

      <FieldWrapper
        fieldKey="setTimes"
        label="Set Times Schedule"
        included={visibility.setTimes}
        onToggle={toggleField}
      >
        <div className="space-y-2">
          {data.setTimes.map((entry) => (
            <SetTimeEntry
              key={entry.id}
              entry={entry}
              onChange={(updated) => updateSetTime(entry.id, updated)}
              onRemove={() => removeSetTime(entry.id)}
            />
          ))}
          <button
            type="button"
            onClick={addSetTime}
            className="flex items-center gap-2 text-gray-700 hover:text-gray-900 text-lg font-medium mt-2"
          >
            <Plus className="w-4 h-4" />
            Add Set Time
          </button>
        </div>
      </FieldWrapper>

      <FieldWrapper
        fieldKey="curfew"
        label="Ending Show"
        included={visibility.curfew}
        onToggle={toggleField}
      >
        <TimeInput
          value={data.curfew}
          onChange={(v) => updateField('curfew', v)}
        />
      </FieldWrapper>

      <FieldWrapper
        fieldKey="loadOutTime"
        label="Load-Out Time"
        included={visibility.loadOutTime}
        onToggle={toggleField}
      >
        <TimeInput
          value={data.loadOutTime}
          onChange={(v) => updateField('loadOutTime', v)}
        />
      </FieldWrapper>
    </FormSection>
  );
});
