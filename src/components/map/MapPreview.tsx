import { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet';
import L from 'leaflet';
import { MapPin, ExternalLink, Loader2 } from 'lucide-react';
import { getGoogleMapsUrl } from '../../utils/geocoding';
import { useGeocoding } from '../../hooks/useGeocoding';

// Fix for default marker icon in Leaflet
// @ts-ignore - Leaflet internals
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

interface MapPreviewProps {
  address: string;
  onCoordinatesChange?: (coords: { lat: number; lng: number } | null) => void;
}

// Component to update map center when coordinates change
function MapUpdater({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, 15);
  }, [center, map]);
  return null;
}

export function MapPreview({ address, onCoordinatesChange }: MapPreviewProps) {
  const { coordinates, loading, error } = useGeocoding(address);

  // Use ref to store callback to prevent re-render issues
  const onCoordinatesChangeRef = useRef(onCoordinatesChange);

  // Update ref when callback changes
  useEffect(() => {
    onCoordinatesChangeRef.current = onCoordinatesChange;
  }, [onCoordinatesChange]);

  // Notify parent when coordinates change - use ref to avoid infinite re-renders
  useEffect(() => {
    onCoordinatesChangeRef.current?.(coordinates);
  }, [coordinates]); // Remove onCoordinatesChange from dependencies

  if (!address || address.length < 5) {
    return (
      <div className="bg-gray-100 rounded-lg p-6 text-center text-callsheet-muted">
        <MapPin className="w-8 h-8 mx-auto mb-2 opacity-50" />
        <p className="text-lg">Enter an address to see map preview</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="bg-gray-100 rounded-lg p-6 text-center text-callsheet-muted">
        <Loader2 className="w-8 h-8 mx-auto mb-2 animate-spin" />
        <p className="text-lg">Finding location...</p>
      </div>
    );
  }

  if (error || !coordinates) {
    return (
      <div className="bg-gray-100 rounded-lg p-4">
        <div className="text-center text-callsheet-muted mb-3">
          <MapPin className="w-6 h-6 mx-auto mb-1 opacity-50" />
          <p className="text-lg">Could not find exact location</p>
        </div>
        <a
          href={getGoogleMapsUrl(address)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 text-gray-700 hover:text-gray-900 text-lg"
        >
          <ExternalLink className="w-4 h-4" />
          Open in Google Maps
        </a>
      </div>
    );
  }

  return (
    <div className="space-y-2 relative z-0">
      <div className="rounded-lg overflow-hidden border border-callsheet-border h-48 relative">
        <MapContainer
          center={[coordinates.lat, coordinates.lng]}
          zoom={15}
          style={{ height: '100%', width: '100%', position: 'relative', zIndex: 1 }}
          scrollWheelZoom={false}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={[coordinates.lat, coordinates.lng]} />
          <MapUpdater center={[coordinates.lat, coordinates.lng]} />
        </MapContainer>
      </div>
      <a
        href={getGoogleMapsUrl(address)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 text-gray-700 hover:text-gray-900 text-lg"
      >
        <ExternalLink className="w-4 h-4" />
        Open in Google Maps
      </a>
    </div>
  );
}
