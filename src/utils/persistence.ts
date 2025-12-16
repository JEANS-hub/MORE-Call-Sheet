import type { CallSheetData, FieldVisibility } from '../types/callsheet';

// Type for serialized CallSheetData (Date converted to string)
type SerializedCallSheetData = Omit<CallSheetData, 'eventDate'> & {
  eventDate: string | null;
};

export interface SavedCallSheet {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  data: CallSheetData;
  visibility: FieldVisibility;
}

export interface SaveMetadata {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

const STORAGE_PREFIX = 'callsheet_';
const METADATA_KEY = 'callsheet_metadata';

// Generate unique ID
function generateId(): string {
  return `${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
}

// Serialize CallSheetData (convert Date objects to ISO strings)
function serializeCallSheet(data: CallSheetData): SerializedCallSheetData {
  return {
    ...data,
    eventDate: data.eventDate ? data.eventDate.toISOString() : null,
  };
}

// Deserialize CallSheetData (convert ISO strings back to Date objects)
function deserializeCallSheet(data: SerializedCallSheetData): CallSheetData {
  return {
    ...data,
    eventDate: data.eventDate ? new Date(data.eventDate) : null,
  };
}

// Get all saved call sheets metadata
export function listSavedCallSheets(): SaveMetadata[] {
  try {
    const metadataJson = localStorage.getItem(METADATA_KEY);
    if (!metadataJson) return [];
    return JSON.parse(metadataJson);
  } catch (error) {
    console.error('Error listing saved call sheets:', error);
    return [];
  }
}

// Save call sheet to localStorage
export function saveCallSheet(
  name: string,
  data: CallSheetData,
  visibility: FieldVisibility,
  existingId?: string
): SavedCallSheet {
  try {
    const id = existingId || generateId();
    const now = new Date().toISOString();

    // Get existing metadata
    const metadata = listSavedCallSheets();
    const existingIndex = metadata.findIndex(m => m.id === id);

    const savedSheet = {
      id,
      name,
      createdAt: existingIndex >= 0 ? metadata[existingIndex].createdAt : now,
      updatedAt: now,
      data: serializeCallSheet(data),
      visibility,
    };

    // Save the full call sheet
    localStorage.setItem(STORAGE_PREFIX + id, JSON.stringify(savedSheet));

    // Update metadata
    if (existingIndex >= 0) {
      metadata[existingIndex] = {
        id,
        name,
        createdAt: metadata[existingIndex].createdAt,
        updatedAt: now,
      };
    } else {
      metadata.push({
        id,
        name,
        createdAt: now,
        updatedAt: now,
      });
    }

    localStorage.setItem(METADATA_KEY, JSON.stringify(metadata));

    return {
      ...savedSheet,
      data: data, // Return the original unserialized data for the return type
    };
  } catch (error) {
    console.error('Error saving call sheet:', error);
    throw new Error('Failed to save call sheet. Storage may be full.');
  }
}

// Load call sheet from localStorage
export function loadCallSheet(id: string): SavedCallSheet | null {
  try {
    const json = localStorage.getItem(STORAGE_PREFIX + id);
    if (!json) return null;

    const saved: SavedCallSheet = JSON.parse(json);

    // Deserialize the data (convert date strings back to Date objects)
    return {
      ...saved,
      data: deserializeCallSheet(saved.data as SerializedCallSheetData),
    };
  } catch (error) {
    console.error('Error loading call sheet:', error);
    return null;
  }
}

// Delete call sheet from localStorage
export function deleteCallSheet(id: string): boolean {
  try {
    // Remove the call sheet data
    localStorage.removeItem(STORAGE_PREFIX + id);

    // Update metadata
    const metadata = listSavedCallSheets();
    const filtered = metadata.filter(m => m.id !== id);
    localStorage.setItem(METADATA_KEY, JSON.stringify(filtered));

    return true;
  } catch (error) {
    console.error('Error deleting call sheet:', error);
    return false;
  }
}

// Export call sheet as downloadable JSON file
export function exportCallSheet(id: string): void {
  const saved = loadCallSheet(id);
  if (!saved) {
    throw new Error('Call sheet not found');
  }

  const json = JSON.stringify(saved, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);

  const sanitizedName = saved.name
    .replace(/[^a-zA-Z0-9\s]/g, '')
    .replace(/\s+/g, '_')
    .substring(0, 50) || 'CallSheet';

  const filename = `${sanitizedName}_${new Date().toISOString().split('T')[0]}.json`;

  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  setTimeout(() => URL.revokeObjectURL(url), 100);
}

// Export current call sheet data (not yet saved)
export function exportCurrentCallSheet(
  name: string,
  data: CallSheetData,
  visibility: FieldVisibility
): void {
  const saved: SavedCallSheet = {
    id: generateId(),
    name,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    data: serializeCallSheet(data) as CallSheetData,
    visibility,
  };

  const json = JSON.stringify(saved, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);

  const sanitizedName = name
    .replace(/[^a-zA-Z0-9\s]/g, '')
    .replace(/\s+/g, '_')
    .substring(0, 50) || 'CallSheet';

  const filename = `${sanitizedName}_${new Date().toISOString().split('T')[0]}.json`;

  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  setTimeout(() => URL.revokeObjectURL(url), 100);
}

// Import call sheet from JSON file
export async function importCallSheet(file: File): Promise<SavedCallSheet> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const json = e.target?.result as string;
        const saved: SavedCallSheet = JSON.parse(json);

        // Validate structure
        if (!saved.id || !saved.name || !saved.data || !saved.visibility) {
          throw new Error('Invalid call sheet file format');
        }

        // Deserialize dates
        const deserialized: SavedCallSheet = {
          ...saved,
          data: deserializeCallSheet(saved.data as SerializedCallSheetData),
        };

        resolve(deserialized);
      } catch (error) {
        reject(new Error('Failed to parse call sheet file'));
      }
    };

    reader.onerror = () => {
      reject(new Error('Failed to read file'));
    };

    reader.readAsText(file);
  });
}

// Check if a save name already exists
export function saveNameExists(name: string, excludeId?: string): boolean {
  const metadata = listSavedCallSheets();
  return metadata.some(m => m.name === name && m.id !== excludeId);
}
