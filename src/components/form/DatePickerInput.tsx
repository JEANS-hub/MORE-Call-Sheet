import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { Calendar } from 'lucide-react';

interface DatePickerInputProps {
  selected: Date | null;
  onChange: (date: Date | null) => void;
  placeholder?: string;
}

export function DatePickerInput({ selected, onChange, placeholder = 'Select date' }: DatePickerInputProps) {
  return (
    <div className="relative">
      <DatePicker
        selected={selected}
        onChange={onChange}
        dateFormat="EEEE, MMMM d, yyyy"
        placeholderText={placeholder}
        className="form-input w-full pr-10"
        calendarClassName="shadow-lg border border-callsheet-border rounded-lg"
        showPopperArrow={false}
      />
      <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-callsheet-muted pointer-events-none" />
    </div>
  );
}
