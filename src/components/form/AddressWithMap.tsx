import { useCallback, lazy, Suspense } from 'react';
import { MapPin } from 'lucide-react';
import { TextInput } from './TextInput';

const MapPreview = lazy(() => import('../map/MapPreview').then(m => ({
  default: m.MapPreview
})));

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
      <Suspense fallback={
        <div className="bg-gray-100 rounded-lg p-6 text-center text-callsheet-muted">
          <MapPin className="w-8 h-8 mx-auto mb-2 opacity-50" />
          <p className="text-sm">Loading map...</p>
        </div>
      }>
        <MapPreview
          address={value}
          onCoordinatesChange={handleCoordinatesChange}
        />
      </Suspense>
    </div>
  );
}
