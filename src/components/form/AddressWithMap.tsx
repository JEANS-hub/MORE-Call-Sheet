import { useCallback } from 'react';
import { TextInput } from './TextInput';
import { MapPreview } from '../map/MapPreview';

interface AddressWithMapProps {
  value: string;
  onChange: (value: string) => void;
  onCoordinatesChange?: (coords: { lat: number; lng: number } | null) => void;
  placeholder?: string;
}

export function AddressWithMap({
  value,
  onChange,
  onCoordinatesChange,
  placeholder = 'Full street address'
}: AddressWithMapProps) {
  // Memoize the callback so it has a stable reference
  // This prevents MapPreview from re-rendering unnecessarily
  const handleCoordinatesChange = useCallback(
    (coords: { lat: number; lng: number } | null) => {
      onCoordinatesChange?.(coords);
    },
    [onCoordinatesChange]
  );

  return (
    <div className="space-y-3">
      <TextInput
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />
      <MapPreview
        address={value}
        onCoordinatesChange={handleCoordinatesChange}
      />
    </div>
  );
}
