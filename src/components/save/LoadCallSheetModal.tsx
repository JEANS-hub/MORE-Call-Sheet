import { useState } from 'react';
import { X, FolderOpen, Trash2, Download, AlertCircle } from 'lucide-react';
import type { SaveMetadata } from '../../types/callsheet';

interface LoadCallSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
  savedSheets: SaveMetadata[];
  onLoad: (id: string) => void;
  onDelete: (id: string) => void;
  onExport: (id: string) => void;
}

export function LoadCallSheetModal({
  isOpen,
  onClose,
  savedSheets,
  onLoad,
  onDelete,
  onExport,
}: LoadCallSheetModalProps) {
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleLoad = (id: string) => {
    try {
      onLoad(id);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load call sheet');
    }
  };

  const handleDelete = (id: string) => {
    try {
      onDelete(id);
      setDeleteConfirmId(null);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete call sheet');
    }
  };

  const handleExport = (id: string) => {
    try {
      onExport(id);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to export call sheet');
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-3xl max-h-[80vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-callsheet-border">
          <h2 className="text-lg font-semibold text-callsheet-text">Load Call Sheet</h2>
          <button
            onClick={onClose}
            className="text-callsheet-muted hover:text-callsheet-text transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4">
          {error && (
            <div className="mb-4 flex items-start gap-2 text-lg text-red-600 bg-red-50 border border-red-200 rounded-md p-3">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {savedSheets.length === 0 ? (
            <div className="text-center py-12">
              <FolderOpen className="w-12 h-12 mx-auto text-callsheet-muted opacity-50 mb-3" />
              <p className="text-callsheet-muted">No saved call sheets yet</p>
              <p className="text-lg text-callsheet-muted mt-1">
                Click "Save As..." to save your current call sheet
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {savedSheets.map((sheet) => (
                <div
                  key={sheet.id}
                  className="bg-gray-50 border border-callsheet-border rounded-lg p-4 hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-callsheet-text truncate">
                        {sheet.name}
                      </h3>
                      <div className="mt-1 text-base text-callsheet-muted">
                        <div>Created: {formatDate(sheet.createdAt)}</div>
                        <div>Updated: {formatDate(sheet.updatedAt)}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleExport(sheet.id)}
                        className="p-2 text-callsheet-muted hover:text-primary-600 hover:bg-primary-50 rounded-md transition-colors"
                        title="Export as file"
                      >
                        <Download className="w-4 h-4" />
                      </button>

                      {deleteConfirmId === sheet.id ? (
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleDelete(sheet.id)}
                            className="px-2 py-1 text-base font-medium text-white bg-red-600 hover:bg-red-700 rounded transition-colors"
                          >
                            Confirm
                          </button>
                          <button
                            onClick={() => setDeleteConfirmId(null)}
                            className="px-2 py-1 text-base font-medium text-callsheet-text hover:bg-gray-200 rounded transition-colors"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setDeleteConfirmId(sheet.id)}
                          className="p-2 text-callsheet-muted hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}

                      <button
                        onClick={() => handleLoad(sheet.id)}
                        className="px-4 py-2 text-lg font-medium text-white bg-primary-600 hover:bg-primary-700 rounded-md transition-colors"
                      >
                        Load
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-4 border-t border-callsheet-border bg-gray-50">
          <button
            onClick={onClose}
            className="px-4 py-2 text-lg font-medium text-callsheet-text hover:bg-gray-100 rounded-md transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
