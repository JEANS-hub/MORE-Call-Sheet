import { Check } from 'lucide-react';

interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  id: string;
}

export function Checkbox({ checked, onChange, label, id }: CheckboxProps) {
  return (
    <label htmlFor={id} className="flex items-center cursor-pointer group">
      <div className="relative">
        <input
          type="checkbox"
          id={id}
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="sr-only"
        />
        <div className={`w-5 h-5 border-2 rounded transition-colors duration-200
          ${checked
            ? 'bg-primary-600 border-primary-600'
            : 'border-callsheet-border group-hover:border-primary-400'
          }`}
        >
          {checked && <Check className="w-4 h-4 text-white absolute top-0.5 left-0.5" strokeWidth={3} />}
        </div>
      </div>
      {label && <span className="ml-2 text-lg text-callsheet-text">{label}</span>}
    </label>
  );
}
