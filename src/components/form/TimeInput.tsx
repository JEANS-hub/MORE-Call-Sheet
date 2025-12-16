import { Clock } from 'lucide-react';

interface TimeInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function TimeInput({ value, onChange, placeholder = 'HH:MM' }: TimeInputProps) {
  return (
    <div className="relative">
      <input
        type="time"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="form-input pr-10"
      />
      <Clock className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-callsheet-muted pointer-events-none" />
    </div>
  );
}
