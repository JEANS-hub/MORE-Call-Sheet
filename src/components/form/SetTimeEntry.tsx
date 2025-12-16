import { Trash2, GripVertical } from 'lucide-react';
import { TimeInput } from './TimeInput';
import { TextInput } from './TextInput';
import type { SetTime } from '../../types/callsheet';

interface SetTimeEntryProps {
  entry: SetTime;
  onChange: (entry: SetTime) => void;
  onRemove: () => void;
}

export function SetTimeEntry({ entry, onChange, onRemove }: SetTimeEntryProps) {
  return (
    <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-3 border border-callsheet-border">
      <GripVertical className="w-5 h-5 text-callsheet-muted cursor-grab" />
      <div className="w-32">
        <TimeInput
          value={entry.time}
          onChange={(time) => onChange({ ...entry, time })}
        />
      </div>
      <div className="flex-1">
        <TextInput
          value={entry.description}
          onChange={(description) => onChange({ ...entry, description })}
          placeholder="e.g., Doors Open, Opening Act, YOUR BAND, Headliner"
        />
      </div>
      <button
        type="button"
        onClick={onRemove}
        className="text-gray-600 hover:text-gray-800 p-1"
        aria-label="Remove set time"
      >
        <Trash2 className="w-5 h-5" />
      </button>
    </div>
  );
}
