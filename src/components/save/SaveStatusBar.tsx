import { Save, FolderOpen, Download, Upload, Clock } from 'lucide-react';

interface SaveStatusBarProps {
  currentSaveName: string | null;
  lastAutoSaveTime: Date | null;
  hasUnsavedChanges: boolean;
  onSave: () => void;
  onSaveAs: () => void;
  onLoad: () => void;
  onExport: () => void;
  onImport: () => void;
}

export function SaveStatusBar({
  currentSaveName,
  lastAutoSaveTime,
  hasUnsavedChanges,
  onSave,
  onSaveAs,
  onLoad,
  onExport,
  onImport,
}: SaveStatusBarProps) {
  const getAutoSaveText = () => {
    if (!lastAutoSaveTime) return 'Not saved yet';

    const secondsAgo = Math.floor((Date.now() - lastAutoSaveTime.getTime()) / 1000);

    if (secondsAgo < 60) return `Auto-saved ${secondsAgo}s ago`;
    if (secondsAgo < 3600) return `Auto-saved ${Math.floor(secondsAgo / 60)}m ago`;
    return `Auto-saved ${Math.floor(secondsAgo / 3600)}h ago`;
  };

  return (
    <div className="bg-white border border-callsheet-border rounded-lg p-4 mb-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Status Info */}
        <div className="flex items-center gap-4">
          <div>
            <div className="text-lg font-medium text-callsheet-text">
              {currentSaveName ? (
                <>
                  <span className="text-primary-600">{currentSaveName}</span>
                  {hasUnsavedChanges && <span className="text-amber-600 ml-2">*</span>}
                </>
              ) : (
                <span className="text-callsheet-muted">Unsaved Call Sheet</span>
              )}
            </div>
            <div className="text-base text-callsheet-muted flex items-center gap-1 mt-1">
              <Clock className="w-3 h-3" />
              {getAutoSaveText()}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-2">
          {currentSaveName && (
            <button
              onClick={onSave}
              className="flex items-center gap-2 px-3 py-2 text-lg font-medium text-white bg-primary-600 hover:bg-primary-700 rounded-md transition-colors"
            >
              <Save className="w-4 h-4" />
              Save
            </button>
          )}

          <button
            onClick={onSaveAs}
            className="flex items-center gap-2 px-3 py-2 text-lg font-medium text-primary-600 bg-white border border-primary-600 hover:bg-primary-50 rounded-md transition-colors"
          >
            <Save className="w-4 h-4" />
            Save As...
          </button>

          <button
            onClick={onLoad}
            className="flex items-center gap-2 px-3 py-2 text-lg font-medium text-callsheet-text bg-white border border-callsheet-border hover:bg-gray-50 rounded-md transition-colors"
          >
            <FolderOpen className="w-4 h-4" />
            Load
          </button>

          <button
            onClick={onExport}
            className="flex items-center gap-2 px-3 py-2 text-lg font-medium text-callsheet-text bg-white border border-callsheet-border hover:bg-gray-50 rounded-md transition-colors"
          >
            <Download className="w-4 h-4" />
            Export
          </button>

          <button
            onClick={onImport}
            className="flex items-center gap-2 px-3 py-2 text-lg font-medium text-callsheet-text bg-white border border-callsheet-border hover:bg-gray-50 rounded-md transition-colors"
          >
            <Upload className="w-4 h-4" />
            Import
          </button>
        </div>
      </div>
    </div>
  );
}
