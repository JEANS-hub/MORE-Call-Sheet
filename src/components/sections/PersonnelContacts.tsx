import { memo } from 'react';
import { Users, Plus, UserCircle } from 'lucide-react';
import { FormSection } from '../form/FormSection';
import { FieldWrapper } from '../form/FieldWrapper';
import { TextInput } from '../form/TextInput';
import { ContactCard } from '../form/ContactCard';
import type { CallSheetData, Contact, BandMember } from '../../types/callsheet';

interface PersonnelContactsProps {
  data: CallSheetData;
  updateField: <K extends keyof CallSheetData>(field: K, value: CallSheetData[K]) => void;
  visibility: { [key: string]: boolean };
  toggleField: (field: string, value: boolean) => void;
  addBandMember: () => void;
  removeBandMember: (id: string) => void;
  updateBandMember: (id: string, member: BandMember) => void;
  addCrewMember: () => void;
  removeCrewMember: (id: string) => void;
  updateCrewMember: (id: string, contact: Contact) => void;
}

export const PersonnelContacts = memo(function PersonnelContacts({
  data,
  updateField,
  visibility,
  toggleField,
  addBandMember,
  removeBandMember,
  updateBandMember,
  addCrewMember,
  removeCrewMember,
  updateCrewMember,
}: PersonnelContactsProps) {
  return (
    <FormSection title="Personnel & Contacts" icon={<Users className="w-6 h-6" />}>
      <p className="text-lg text-callsheet-muted mb-4">The "Who" - Names, roles, and cell phone numbers</p>

      {/* Band Members */}
      <FieldWrapper
        fieldKey="bandMembers"
        label="Band Members"
        included={visibility.bandMembers}
        onToggle={toggleField}
      >
        <div className="space-y-2">
          {data.bandMembers.map((member) => (
            <div key={member.id} className="flex items-center gap-3 bg-gray-50 rounded-lg p-3 border border-callsheet-border">
              <UserCircle className="w-5 h-5 text-callsheet-muted" />
              <div className="flex-1 grid grid-cols-2 gap-3">
                <TextInput
                  value={member.name}
                  onChange={(name) => updateBandMember(member.id, { ...member, name })}
                  placeholder="Full name"
                />
                <TextInput
                  value={member.role}
                  onChange={(role) => updateBandMember(member.id, { ...member, role })}
                  placeholder="e.g., Vocals/Guitar"
                />
              </div>
              {data.bandMembers.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeBandMember(member.id)}
                  className="text-gray-600 hover:text-gray-800 p-1"
                >
                  ×
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={addBandMember}
            className="flex items-center gap-2 text-gray-700 hover:text-gray-900 text-lg font-medium"
          >
            <Plus className="w-4 h-4" />
            Add Band Member
          </button>
        </div>
      </FieldWrapper>

      {/* Tour/Production Manager */}
      <FieldWrapper
        fieldKey="tourManager"
        label="Tour/Production Manager"
        included={visibility.tourManager}
        onToggle={toggleField}
      >
        <ContactCard
          contact={data.tourManager}
          onChange={(contact) => updateField('tourManager', contact)}
          roleLabel="Title"
          rolePlaceholder="Tour Manager"
        />
      </FieldWrapper>

      {/* Production Manager */}
      <FieldWrapper
        fieldKey="productionManager"
        label="Production Manager"
        included={visibility.productionManager}
        onToggle={toggleField}
      >
        <ContactCard
          contact={data.productionManager}
          onChange={(contact) => updateField('productionManager', contact)}
          roleLabel="Title"
          rolePlaceholder="Production Manager"
        />
      </FieldWrapper>

      {/* Key Crew */}
      <FieldWrapper
        fieldKey="keyCrew"
        label="Key Crew"
        included={visibility.keyCrew}
        onToggle={toggleField}
      >
        <div className="space-y-2">
          {data.keyCrew.map((crew) => (
            <ContactCard
              key={crew.id}
              contact={crew}
              onChange={(contact) => updateCrewMember(crew.id, contact)}
              onRemove={() => removeCrewMember(crew.id)}
              showRemove={data.keyCrew.length > 1}
              rolePlaceholder="Sound Engineer, Lighting, Guitar Tech..."
            />
          ))}
          <button
            type="button"
            onClick={addCrewMember}
            className="flex items-center gap-2 text-gray-700 hover:text-gray-900 text-lg font-medium"
          >
            <Plus className="w-4 h-4" />
            Add Crew Member
          </button>
        </div>
      </FieldWrapper>

      {/* Venue Contacts Section */}
      <div className="border-t border-callsheet-border pt-4 mt-6">
        <h3 className="text-md font-semibold text-callsheet-text mb-4">Venue Contacts</h3>

        <FieldWrapper
          fieldKey="venueProductionManager"
          label="Venue Production Manager"
          included={visibility.venueProductionManager}
          onToggle={toggleField}
        >
          <ContactCard
            contact={data.venueProductionManager}
            onChange={(contact) => updateField('venueProductionManager', contact)}
            roleLabel="Title"
            rolePlaceholder="Production Manager"
          />
        </FieldWrapper>

        <FieldWrapper
          fieldKey="venueStageManager"
          label="Venue Stage Manager"
          included={visibility.venueStageManager}
          onToggle={toggleField}
        >
          <ContactCard
            contact={data.venueStageManager}
            onChange={(contact) => updateField('venueStageManager', contact)}
            roleLabel="Title"
            rolePlaceholder="Stage Manager"
          />
        </FieldWrapper>

        <FieldWrapper
          fieldKey="venueSound"
          label="House Sound Engineer"
          included={visibility.venueSound}
          onToggle={toggleField}
        >
          <ContactCard
            contact={data.venueSound}
            onChange={(contact) => updateField('venueSound', contact)}
            roleLabel="Title"
            rolePlaceholder="FOH/Monitor Engineer"
          />
        </FieldWrapper>

        <FieldWrapper
          fieldKey="venueHospitality"
          label="Hospitality/Catering Contact"
          included={visibility.venueHospitality}
          onToggle={toggleField}
        >
          <ContactCard
            contact={data.venueHospitality}
            onChange={(contact) => updateField('venueHospitality', contact)}
            roleLabel="Title"
            rolePlaceholder="Hospitality Coordinator"
          />
        </FieldWrapper>
      </div>

      {/* Local Contact */}
      <FieldWrapper
        fieldKey="localContact"
        label="Local Contact"
        included={visibility.localContact}
        onToggle={toggleField}
      >
        <ContactCard
          contact={data.localContact}
          onChange={(contact) => updateField('localContact', contact)}
          rolePlaceholder="Driver, local crew, friend helping out"
        />
      </FieldWrapper>
    </FormSection>
  );
});
