import { memo } from 'react';
import { Car, Hotel, Truck, ShoppingBag } from 'lucide-react';
import { FormSection } from '../form/FormSection';
import { FieldWrapper } from '../form/FieldWrapper';
import { TextInput } from '../form/TextInput';
import { TextArea } from '../form/TextArea';
import { TimeInput } from '../form/TimeInput';
import type { CallSheetData } from '../../types/callsheet';

interface TravelLogisticsProps {
  data: CallSheetData;
  updateField: <K extends keyof CallSheetData>(field: K, value: CallSheetData[K]) => void;
  visibility: { [key: string]: boolean };
  toggleField: (field: string, value: boolean) => void;
}

export const TravelLogistics = memo(function TravelLogistics({
  data,
  updateField,
  visibility,
  toggleField
}: TravelLogisticsProps) {
  return (
    <FormSection title="Travel & Logistics" icon={<Car className="w-6 h-6" />}>
      <p className="text-lg text-callsheet-muted mb-4">The "Getting There & Staying"</p>

      {/* Hotel Information */}
      <FieldWrapper
        fieldKey="hotel"
        label="Hotel Information"
        included={visibility.hotel}
        onToggle={toggleField}
      >
        <div className="bg-gray-50 rounded-lg p-4 border border-callsheet-border space-y-3">
          <div className="flex items-center gap-2 mb-2">
            <Hotel className="w-5 h-5 text-callsheet-muted" />
            <span className="font-medium text-lg">Accommodation Details</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="text-base text-callsheet-muted mb-1 block">Hotel Name</label>
              <TextInput
                value={data.hotelName}
                onChange={(v) => updateField('hotelName', v)}
                placeholder="Hotel name"
              />
            </div>
            <div>
              <label className="text-base text-callsheet-muted mb-1 block">Phone</label>
              <TextInput
                value={data.hotelPhone}
                onChange={(v) => updateField('hotelPhone', v)}
                placeholder="Hotel phone"
                type="tel"
              />
            </div>
          </div>
          <div>
            <label className="text-base text-callsheet-muted mb-1 block">Address</label>
            <TextInput
              value={data.hotelAddress}
              onChange={(v) => updateField('hotelAddress', v)}
              placeholder="Full hotel address"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="text-base text-callsheet-muted mb-1 block">Confirmation #</label>
              <TextInput
                value={data.hotelConfirmation}
                onChange={(v) => updateField('hotelConfirmation', v)}
                placeholder="Confirmation number"
              />
            </div>
            <div>
              <label className="text-base text-callsheet-muted mb-1 block">Check-In</label>
              <TimeInput
                value={data.hotelCheckIn}
                onChange={(v) => updateField('hotelCheckIn', v)}
              />
            </div>
            <div>
              <label className="text-base text-callsheet-muted mb-1 block">Check-Out</label>
              <TimeInput
                value={data.hotelCheckOut}
                onChange={(v) => updateField('hotelCheckOut', v)}
              />
            </div>
          </div>
        </div>
      </FieldWrapper>

      {/* Bus/Truck Parking */}
      <FieldWrapper
        fieldKey="busParking"
        label="Bus/Truck Parking"
        included={visibility.busParking}
        onToggle={toggleField}
      >
        <div className="flex items-start gap-2">
          <Truck className="w-5 h-5 text-callsheet-muted mt-2" />
          <div className="flex-1">
            <TextArea
              value={data.busParking}
              onChange={(v) => updateField('busParking', v)}
              placeholder="Designated lot and address if different from venue"
              rows={2}
            />
          </div>
        </div>
      </FieldWrapper>

      {/* Bus Call Time */}
      <FieldWrapper
        fieldKey="busCallTime"
        label="Bus Call Time"
        included={visibility.busCallTime}
        onToggle={toggleField}
      >
        <div className="flex items-center gap-3">
          <TimeInput
            value={data.busCallTime}
            onChange={(v) => updateField('busCallTime', v)}
          />
          <span className="text-lg text-callsheet-muted">When the bus leaves hotel/for next city</span>
        </div>
      </FieldWrapper>

      {/* Rental Vehicle */}
      <FieldWrapper
        fieldKey="rentalVehicle"
        label="Rental Vehicle"
        included={visibility.rentalVehicle}
        onToggle={toggleField}
      >
        <div className="bg-gray-50 rounded-lg p-4 border border-callsheet-border space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="text-base text-callsheet-muted mb-1 block">Vehicle Type</label>
              <TextInput
                value={data.rentalVehicle}
                onChange={(v) => updateField('rentalVehicle', v)}
                placeholder="e.g., 15-passenger van"
              />
            </div>
            <div>
              <label className="text-base text-callsheet-muted mb-1 block">License Plate</label>
              <TextInput
                value={data.rentalPlate}
                onChange={(v) => updateField('rentalPlate', v)}
                placeholder="Plate number"
              />
            </div>
          </div>
          <div>
            <label className="text-base text-callsheet-muted mb-1 block">Parking Instructions</label>
            <TextArea
              value={data.parkingInstructions}
              onChange={(v) => updateField('parkingInstructions', v)}
              placeholder="Where to park, permits needed, etc."
              rows={2}
            />
          </div>
        </div>
      </FieldWrapper>

      {/* Merchandise */}
      <FieldWrapper
        fieldKey="merchandise"
        label="Merchandise"
        included={visibility.merchandise}
        onToggle={toggleField}
      >
        <div className="bg-gray-50 rounded-lg p-4 border border-callsheet-border space-y-3">
          <div className="flex items-center gap-2 mb-2">
            <ShoppingBag className="w-5 h-5 text-callsheet-muted" />
            <span className="font-medium text-lg">Merch Details</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="text-base text-callsheet-muted mb-1 block">Merch Contact</label>
              <TextInput
                value={data.merchContact}
                onChange={(v) => updateField('merchContact', v)}
                placeholder="Who is selling merch"
              />
            </div>
            <div>
              <label className="text-base text-callsheet-muted mb-1 block">Booth Location</label>
              <TextInput
                value={data.merchLocation}
                onChange={(v) => updateField('merchLocation', v)}
                placeholder="Where the booth is located"
              />
            </div>
          </div>
          <div>
            <label className="text-base text-callsheet-muted mb-1 block">Settlement Time</label>
            <TextInput
              value={data.merchSettlement}
              onChange={(v) => updateField('merchSettlement', v)}
              placeholder="When/where to settle with venue"
            />
          </div>
        </div>
      </FieldWrapper>
    </FormSection>
  );
});
