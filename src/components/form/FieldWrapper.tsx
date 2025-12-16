import React from 'react';
import { Checkbox } from '../ui/Checkbox';

interface FieldWrapperProps {
  fieldKey: string;
  label: string;
  included: boolean;
  onToggle: (key: string, value: boolean) => void;
  children: React.ReactNode;
  required?: boolean;
}

export function FieldWrapper({
  fieldKey,
  label,
  included,
  onToggle,
  children,
  required = false
}: FieldWrapperProps) {
  return (
    <div className={`mb-4 ${!included ? 'field-disabled' : ''}`}>
      <div className="flex items-center justify-between mb-2">
        <label className="form-label">
          {label}
          {required && <span className="text-gray-700 ml-1">*</span>}
        </label>
        <Checkbox
          id={`include-${fieldKey}`}
          checked={included}
          onChange={(checked) => onToggle(fieldKey, checked)}
        />
      </div>
      <div className={!included ? 'pointer-events-none' : ''}>
        {children}
      </div>
    </div>
  );
}
