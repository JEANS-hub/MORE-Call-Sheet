import { useState, useCallback, useRef, lazy, Suspense } from 'react';
import { FileDown, RotateCcw, Eye } from 'lucide-react';

import { Header } from './components/ui/Header';
import { Button } from './components/ui/Button';
import { ShowIdentification } from './components/sections/ShowIdentification';
import { ScheduleTimings } from './components/sections/ScheduleTimings';
import { PersonnelContacts } from './components/sections/PersonnelContacts';
import { TravelLogistics } from './components/sections/TravelLogistics';
import { HospitalityPayment } from './components/sections/HospitalityPayment';
import { NotesInstructions } from './components/sections/NotesInstructions';

// Lazy load PDF component
const CallSheetPDF = lazy(() =>
  import('./components/pdf/PDFDocument').then(module => ({
    default: module.CallSheetPDF
  }))
);
import { SaveStatusBar } from './components/save/SaveStatusBar';
import { SaveCallSheetModal } from './components/save/SaveCallSheetModal';
import { LoadCallSheetModal } from './components/save/LoadCallSheetModal';

import { useFormData } from './hooks/useFormData';
import { useFieldVisibility } from './hooks/useFieldVisibility';
import { useSaveManager } from './hooks/useSaveManager';
import { generateFileName } from './utils/generateFileName';
import type { CallSheetData, FieldVisibility } from './types/callsheet';

function App() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const {
    formData,
    updateField,
    addBandMember,
    removeBandMember,
    updateBandMember,
    addCrewMember,
    removeCrewMember,
    updateCrewMember,
    addSetTime,
    removeSetTime,
    updateSetTime,
    resetForm,
    loadFormData,
  } = useFormData();

  const {
    visibility,
    toggleField,
    resetVisibility,
    loadVisibility,
  } = useFieldVisibility();

  // Callback to handle loading saved call sheets
  const handleLoadCallback = useCallback((data: CallSheetData, vis: FieldVisibility) => {
    loadFormData(data);
    loadVisibility(vis);
  }, [loadFormData, loadVisibility]);

  // Save manager
  const saveManager = useSaveManager({
    formData,
    visibility,
    onLoad: handleLoadCallback,
  });

  // Modal states
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [showLoadModal, setShowLoadModal] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleGeneratePDF = async () => {
    setIsGenerating(true);
    try {
      // Dynamic import of pdf function
      const { pdf } = await import('@react-pdf/renderer');

      const blob = await pdf(
        <Suspense fallback={null}>
          <CallSheetPDF data={formData} visibility={visibility} />
        </Suspense>
      ).toBlob();

      const url = URL.createObjectURL(blob);
      const filename = generateFileName(formData.showName, formData.eventDate);

      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setTimeout(() => URL.revokeObjectURL(url), 100);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePreviewPDF = async () => {
    setIsGenerating(true);
    try {
      // Dynamic import of pdf function
      const { pdf } = await import('@react-pdf/renderer');

      const blob = await pdf(
        <Suspense fallback={null}>
          <CallSheetPDF data={formData} visibility={visibility} />
        </Suspense>
      ).toBlob();

      const url = URL.createObjectURL(blob);
      setPreviewUrl(url);
    } catch (error) {
      console.error('Error generating preview:', error);
      alert('Error generating preview. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all fields? This cannot be undone.')) {
      resetForm();
      resetVisibility();
      saveManager.startNew();
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
        setPreviewUrl(null);
      }
    }
  };

  const closePreview = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }
  };

  // Save handlers
  const handleSave = () => {
    try {
      saveManager.save();
      alert('Call sheet saved successfully!');
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Failed to save');
    }
  };

  const handleSaveAs = (name: string) => {
    saveManager.saveAs(name);
    alert('Call sheet saved successfully!');
  };

  const handleLoad = (id: string) => {
    try {
      saveManager.load(id);
      alert('Call sheet loaded successfully!');
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Failed to load');
    }
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this call sheet?')) {
      saveManager.deleteSave(id);
    }
  };

  const handleExport = () => {
    try {
      saveManager.exportCurrent();
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Failed to export');
    }
  };

  const handleExportSaved = (id: string) => {
    try {
      saveManager.exportSaved(id);
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Failed to export');
    }
  };

  const handleImport = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      await saveManager.importFromFile(file);
      alert('Call sheet imported successfully!');
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Failed to import file');
    }

    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="min-h-screen bg-callsheet-bg">
      <Header />

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Save Status Bar */}
        <SaveStatusBar
          currentSaveName={saveManager.currentSaveName}
          lastAutoSaveTime={saveManager.lastAutoSaveTime}
          hasUnsavedChanges={saveManager.hasUnsavedChanges}
          onSave={handleSave}
          onSaveAs={() => setShowSaveModal(true)}
          onLoad={() => setShowLoadModal(true)}
          onExport={handleExport}
          onImport={handleImport}
        />

        {/* Hidden file input for import */}
        <input
          ref={fileInputRef}
          type="file"
          accept=".json"
          onChange={handleFileChange}
          className="hidden"
        />

        {/* Action Buttons - Top */}
        <div className="sticky top-0 bg-callsheet-bg z-10 py-4 mb-6 border-b border-callsheet-border">
          <div className="flex flex-wrap gap-3 justify-between items-center">
            <div className="flex gap-3">
              <Button
                onClick={handlePreviewPDF}
                disabled={isGenerating}
                variant="secondary"
              >
                <Eye className="w-5 h-5 mr-2" />
                Preview
              </Button>
              <Button
                onClick={handleGeneratePDF}
                disabled={isGenerating}
              >
                <FileDown className="w-5 h-5 mr-2" />
                {isGenerating ? 'Generating...' : 'Download PDF'}
              </Button>
            </div>
            <Button
              onClick={handleReset}
              variant="secondary"
              className="text-gray-700 border-gray-400 hover:bg-gray-100"
            >
              <RotateCcw className="w-5 h-5 mr-2" />
              Reset Form
            </Button>
          </div>
        </div>

        {/* Info Banner */}
        <div className="bg-gray-100 border border-gray-400 rounded-lg p-4 mb-6">
          <p className="text-sm text-gray-800">
            <strong>Tip:</strong> Use the checkboxes next to each field to include/exclude it from the final PDF.
            Unchecked fields will be grayed out and won't appear in the generated call sheet.
          </p>
        </div>

        {/* Form Sections */}
        <form onSubmit={(e) => e.preventDefault()}>
          <ShowIdentification
            data={formData}
            updateField={updateField}
            visibility={visibility}
            toggleField={toggleField}
          />

          <ScheduleTimings
            data={formData}
            updateField={updateField}
            visibility={visibility}
            toggleField={toggleField}
            addSetTime={addSetTime}
            removeSetTime={removeSetTime}
            updateSetTime={updateSetTime}
          />

          <PersonnelContacts
            data={formData}
            updateField={updateField}
            visibility={visibility}
            toggleField={toggleField}
            addBandMember={addBandMember}
            removeBandMember={removeBandMember}
            updateBandMember={updateBandMember}
            addCrewMember={addCrewMember}
            removeCrewMember={removeCrewMember}
            updateCrewMember={updateCrewMember}
          />

          <TravelLogistics
            data={formData}
            updateField={updateField}
            visibility={visibility}
            toggleField={toggleField}
          />

          <HospitalityPayment
            data={formData}
            updateField={updateField}
            visibility={visibility}
            toggleField={toggleField}
          />

          <NotesInstructions
            data={formData}
            updateField={updateField}
            visibility={visibility}
            toggleField={toggleField}
          />
        </form>

        {/* Bottom Action Buttons */}
        <div className="flex gap-3 justify-center mt-8 pt-6 border-t border-callsheet-border">
          <Button
            onClick={handlePreviewPDF}
            disabled={isGenerating}
            variant="secondary"
            className="px-8"
          >
            <Eye className="w-5 h-5 mr-2" />
            Preview PDF
          </Button>
          <Button
            onClick={handleGeneratePDF}
            disabled={isGenerating}
            className="px-8"
          >
            <FileDown className="w-5 h-5 mr-2" />
            {isGenerating ? 'Generating...' : 'Download Call Sheet'}
          </Button>
        </div>
      </main>

      {/* PDF Preview Modal */}
      {previewUrl && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-2xl w-full max-w-4xl h-[90vh] flex flex-col">
            <div className="flex items-center justify-between p-4 border-b">
              <h2 className="text-lg font-semibold">PDF Preview</h2>
              <div className="flex gap-3">
                <Button onClick={handleGeneratePDF} disabled={isGenerating}>
                  <FileDown className="w-4 h-4 mr-2" />
                  Download
                </Button>
                <button
                  onClick={closePreview}
                  className="text-gray-500 hover:text-gray-700 text-2xl leading-none"
                >
                  ×
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-hidden">
              <iframe
                src={previewUrl}
                className="w-full h-full"
                title="PDF Preview"
              />
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="text-center py-6 text-sm text-callsheet-muted">
        <p>MORE CALL SHEET © {new Date().getFullYear()}</p>
      </footer>

      {/* Save Modal */}
      <SaveCallSheetModal
        isOpen={showSaveModal}
        onClose={() => setShowSaveModal(false)}
        onSave={handleSaveAs}
        currentName={saveManager.currentSaveName || undefined}
      />

      {/* Load Modal */}
      <LoadCallSheetModal
        isOpen={showLoadModal}
        onClose={() => setShowLoadModal(false)}
        savedSheets={saveManager.savedSheets}
        onLoad={handleLoad}
        onDelete={handleDelete}
        onExport={handleExportSaved}
      />
    </div>
  );
}

export default App;
