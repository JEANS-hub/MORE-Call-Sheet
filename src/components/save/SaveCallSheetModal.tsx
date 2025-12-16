import React, { useState } from 'react';
import { X, Save, AlertCircle } from 'lucide-react';

interface SaveCallSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (name: string) => void;
  currentName?: string;
}

export function SaveCallSheetModal({ isOpen, onClose, onSave, currentName }: SaveCallSheetModalProps) {
  const [name, setName] = useState(currentName || '');
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  if (!isOpen) return null;

  const handleSave = async () => {
    setError(null);

    if (!name.trim()) {
      setError('Please enter a name for your call sheet');
      return;
    }

    setIsSaving(true);

    try {
      await onSave(name.trim());
      setName('');
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save call sheet');
    } finally {
      setIsSaving(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-md">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-callsheet-border">
          <h2 className="text-lg font-semibold text-callsheet-text">Save Call Sheet</h2>
          <button
            onClick={onClose}
            className="text-callsheet-muted hover:text-callsheet-text transition-colors"
            disabled={isSaving}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <label htmlFor="save-name" className="block text-lg font-medium text-callsheet-text mb-2">
            Call Sheet Name
          </label>
          <input
            id="save-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder='e.g., "Summer Tour 2024 - Chicago"'
            className="w-full px-3 py-2 border border-callsheet-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            disabled={isSaving}
            autoFocus
          />

          {error && (
            <div className="mt-3 flex items-start gap-2 text-lg text-red-600 bg-red-50 border border-red-200 rounded-md p-3">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <p className="mt-3 text-base text-callsheet-muted">
            This will save all your form data and field visibility settings.
          </p>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-4 border-t border-callsheet-border bg-gray-50">
          <button
            onClick={onClose}
            className="px-4 py-2 text-lg font-medium text-callsheet-text hover:bg-gray-100 rounded-md transition-colors"
            disabled={isSaving}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="flex items-center gap-2 px-4 py-2 text-lg font-medium text-white bg-primary-600 hover:bg-primary-700 rounded-md transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            <Save className="w-4 h-4" />
            {isSaving ? 'Saving...' : 'Save'}
          </button>
        </div>
      </div>
    </div>
  );
}
