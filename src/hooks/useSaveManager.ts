import { useState, useCallback, useEffect, useRef } from 'react';
import type { CallSheetData, FieldVisibility } from '../types/callsheet';
import type { SaveMetadata } from '../utils/persistence';
import {
  listSavedCallSheets,
  saveCallSheet as persistSaveCallSheet,
  loadCallSheet as persistLoadCallSheet,
  deleteCallSheet as persistDeleteCallSheet,
  exportCallSheet as persistExportCallSheet,
  exportCurrentCallSheet,
  importCallSheet,
  saveNameExists,
} from '../utils/persistence';

const AUTO_SAVE_NAME = 'Auto Save (Latest)';
const AUTO_SAVE_DELAY = 10000; // 10 seconds

interface UseSaveManagerProps {
  formData: CallSheetData;
  visibility: FieldVisibility;
  onLoad: (data: CallSheetData, visibility: FieldVisibility) => void;
}

export function useSaveManager({ formData, visibility, onLoad }: UseSaveManagerProps) {
  const [savedSheets, setSavedSheets] = useState<SaveMetadata[]>([]);
  const [currentSaveId, setCurrentSaveId] = useState<string | null>(null);
  const [currentSaveName, setCurrentSaveName] = useState<string | null>(null);
  const [lastAutoSaveTime, setLastAutoSaveTime] = useState<Date | null>(null);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  const autoSaveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastSavedDataRef = useRef<string>('');

  // Refresh the list of saved call sheets
  const refreshSavesList = useCallback(() => {
    const list = listSavedCallSheets();
    setSavedSheets(list.sort((a, b) =>
      new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    ));
  }, []);

  // Load saved sheets on mount
  useEffect(() => {
    refreshSavesList();
  }, [refreshSavesList]);

  // Auto-save functionality with debounce
  useEffect(() => {
    // Clear existing timeout
    if (autoSaveTimeoutRef.current) {
      clearTimeout(autoSaveTimeoutRef.current);
    }

    // Debounce and save
    autoSaveTimeoutRef.current = setTimeout(() => {
      const currentDataString = JSON.stringify({ formData, visibility });

      // Only save if data actually changed
      if (currentDataString !== lastSavedDataRef.current) {
        try {
          const metadata = listSavedCallSheets();
          const autoSaveMetadata = metadata.find(s => s.name === AUTO_SAVE_NAME);

          persistSaveCallSheet(
            AUTO_SAVE_NAME,
            formData,
            visibility,
            autoSaveMetadata?.id
          );

          lastSavedDataRef.current = currentDataString;
          setLastAutoSaveTime(new Date());
          setHasUnsavedChanges(false);

          // Only refresh list if this was a new auto-save
          if (!autoSaveMetadata) {
            setSavedSheets(listSavedCallSheets().sort((a, b) =>
              new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
            ));
          }
        } catch (error) {
          console.error('Auto-save failed:', error);
        }
      }
    }, AUTO_SAVE_DELAY);

    // Mark as having unsaved changes immediately
    const currentDataString = JSON.stringify({ formData, visibility });
    if (currentDataString !== lastSavedDataRef.current) {
      setHasUnsavedChanges(true);
    }

    return () => {
      if (autoSaveTimeoutRef.current) {
        clearTimeout(autoSaveTimeoutRef.current);
      }
    };
  }, [formData, visibility]); // Only depend on actual data

  // Save call sheet with a custom name
  const saveAs = useCallback((name: string): boolean => {
    try {
      if (!name.trim()) {
        throw new Error('Please provide a name for the call sheet');
      }

      // Check for duplicate names (excluding current save)
      if (saveNameExists(name, currentSaveId || undefined)) {
        throw new Error('A call sheet with this name already exists');
      }

      const saved = persistSaveCallSheet(name, formData, visibility);

      setCurrentSaveId(saved.id);
      setCurrentSaveName(saved.name);
      lastSavedDataRef.current = JSON.stringify({ formData, visibility });
      setHasUnsavedChanges(false);

      refreshSavesList();
      return true;
    } catch (error) {
      console.error('Save failed:', error);
      throw error;
    }
  }, [formData, visibility, currentSaveId, refreshSavesList]);

  // Update existing save
  const save = useCallback((): boolean => {
    try {
      if (!currentSaveId || !currentSaveName) {
        throw new Error('No active save. Use "Save As..." instead.');
      }

      persistSaveCallSheet(currentSaveName, formData, visibility, currentSaveId);

      lastSavedDataRef.current = JSON.stringify({ formData, visibility });
      setHasUnsavedChanges(false);

      refreshSavesList();
      return true;
    } catch (error) {
      console.error('Save failed:', error);
      throw error;
    }
  }, [currentSaveId, currentSaveName, formData, visibility, refreshSavesList]);

  // Load a saved call sheet
  const load = useCallback((id: string): boolean => {
    try {
      const saved = persistLoadCallSheet(id);

      if (!saved) {
        throw new Error('Call sheet not found');
      }

      onLoad(saved.data, saved.visibility);

      setCurrentSaveId(saved.id);
      setCurrentSaveName(saved.name);
      lastSavedDataRef.current = JSON.stringify({ formData: saved.data, visibility: saved.visibility });
      setHasUnsavedChanges(false);

      return true;
    } catch (error) {
      console.error('Load failed:', error);
      throw error;
    }
  }, [onLoad]);

  // Delete a saved call sheet
  const deleteSave = useCallback((id: string): boolean => {
    try {
      const success = persistDeleteCallSheet(id);

      if (success) {
        // If we deleted the currently active save, clear it
        if (id === currentSaveId) {
          setCurrentSaveId(null);
          setCurrentSaveName(null);
        }

        refreshSavesList();
      }

      return success;
    } catch (error) {
      console.error('Delete failed:', error);
      return false;
    }
  }, [currentSaveId, refreshSavesList]);

  // Export a saved call sheet as file
  const exportSaved = useCallback((id: string): void => {
    try {
      persistExportCallSheet(id);
    } catch (error) {
      console.error('Export failed:', error);
      throw error;
    }
  }, []);

  // Export current (possibly unsaved) call sheet
  const exportCurrent = useCallback((name?: string): void => {
    try {
      const exportName = name || currentSaveName || 'Call Sheet';
      exportCurrentCallSheet(exportName, formData, visibility);
    } catch (error) {
      console.error('Export failed:', error);
      throw error;
    }
  }, [formData, visibility, currentSaveName]);

  // Import call sheet from file
  const importFromFile = useCallback(async (file: File): Promise<void> => {
    try {
      const imported = await importCallSheet(file);

      onLoad(imported.data, imported.visibility);

      // Don't set as current save - user should save it with a new name
      setCurrentSaveId(null);
      setCurrentSaveName(null);
      setHasUnsavedChanges(true);
    } catch (error) {
      console.error('Import failed:', error);
      throw error;
    }
  }, [onLoad]);

  // Start a new call sheet (clear current save reference)
  const startNew = useCallback(() => {
    setCurrentSaveId(null);
    setCurrentSaveName(null);
    setHasUnsavedChanges(false);
  }, []);

  return {
    savedSheets,
    currentSaveId,
    currentSaveName,
    lastAutoSaveTime,
    hasUnsavedChanges,
    save,
    saveAs,
    load,
    deleteSave,
    exportSaved,
    exportCurrent,
    importFromFile,
    startNew,
    refreshSavesList,
  };
}
