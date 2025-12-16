import { memo } from 'react';
import { Trash2, User } from 'lucide-react';
import { TextInput } from './TextInput';
import type { Contact } from '../../types/callsheet';

interface ContactCardProps {
  contact: Contact;
  onChange: (contact: Contact) => void;
  onRemove?: () => void;
  showRemove?: boolean;
  roleLabel?: string;
  rolePlaceholder?: string;
}

export const ContactCard = memo(function ContactCard({
  contact,
  onChange,
  onRemove,
  showRemove = false,
  roleLabel = 'Role',
  rolePlaceholder = 'e.g., Guitar Tech'
}: ContactCardProps) {
  const updateField = (field: keyof Contact, value: string) => {
    onChange({ ...contact, [field]: value });
  };

  return (
    <div className="bg-gray-50 rounded-lg p-4 border border-callsheet-border">
      <div className="flex items-start gap-3">
        <div className="bg-gray-200 rounded-full p-2 mt-1">
          <User className="w-4 h-4 text-gray-600" />
        </div>
        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-3">
          <div>
            <label className="text-base text-callsheet-muted mb-1 block">Name</label>
            <TextInput
              value={contact.name}
              onChange={(v) => updateField('name', v)}
              placeholder="Full name"
            />
          </div>
          <div>
            <label className="text-base text-callsheet-muted mb-1 block">{roleLabel}</label>
            <TextInput
              value={contact.role}
              onChange={(v) => updateField('role', v)}
              placeholder={rolePlaceholder}
            />
          </div>
          <div>
            <label className="text-base text-callsheet-muted mb-1 block">Phone</label>
            <TextInput
              value={contact.phone}
              onChange={(v) => updateField('phone', v)}
              placeholder="+1 (555) 000-0000"
              type="tel"
            />
          </div>
        </div>
        {showRemove && onRemove && (
          <button
            type="button"
            onClick={onRemove}
            className="text-gray-600 hover:text-gray-800 p-1 mt-1"
            aria-label="Remove contact"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
});
