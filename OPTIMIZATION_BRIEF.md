# MORE CALL SHEET - Performance Optimization Implementation Brief

## Mission Objective
You are tasked with implementing critical performance optimizations for the MORE CALL SHEET application, a React + TypeScript web app that generates PDF call sheets for bands and live events. The application currently has severe performance issues, with a 2.09MB bundle size and unnecessary re-renders causing poor user experience.

## Project Context

### Location
`/Users/janheirman/Desktop/more-call-sheet`

### Tech Stack
- React 18 + TypeScript
- Vite (build tool)
- Tailwind CSS
- @react-pdf/renderer (PDF generation)
- React-Leaflet + OpenStreetMap (maps)
- React Hook Form

### Current Performance Metrics
- **Bundle Size**: 2.09MB (666KB gzipped) - CRITICAL
- **Time to Interactive**: 4-6 seconds on 3G
- **Re-renders per keystroke**: 15-20 components
- **PDF Generation**: Blocks UI for 2-5 seconds

### Target Performance Metrics
- **Bundle Size**: <800KB (250KB gzipped)
- **Time to Interactive**: <2 seconds on 3G
- **Re-renders per keystroke**: 2-3 components
- **PDF Generation**: Non-blocking with progress indicator

---

## TASK IMPLEMENTATION GUIDE

### Prerequisites
Before starting, ensure:
1. Run `npm install` if needed
2. Test current app with `npm run dev`
3. Verify build works with `npm run build`
4. Create a git commit to preserve current state: `git add . && git commit -m "Before optimizations"`

---

## TASK 1: Fix Bundle Size with Code Splitting
**Priority: CRITICAL** | **Estimated Time: 30 minutes**

### Problem
The bundle is 2.09MB, which is 4x larger than the recommended 500KB. Main culprits:
- @react-pdf/renderer: ~1.2MB
- react-leaflet + leaflet: ~400KB
- No code splitting

### Implementation Steps

#### Step 1.1: Update vite.config.ts
Replace the entire file with:

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'pdf-renderer': ['@react-pdf/renderer'],
          'map-vendor': ['react-leaflet', 'leaflet'],
          'form-vendor': ['react-datepicker', 'date-fns'],
          'icons': ['lucide-react'],
        },
      },
    },
    chunkSizeWarningLimit: 1000,
  },
});
```

#### Step 1.2: Test the build
```bash
npm run build
```
Verify that multiple chunk files are created in the dist folder.

### Success Criteria
- [ ] Build creates multiple chunks (react-vendor, pdf-renderer, map-vendor, etc.)
- [ ] Main bundle is under 1MB
- [ ] No build errors

---

## TASK 2: Lazy Load PDF Component
**Priority: CRITICAL** | **Estimated Time: 20 minutes**

### Problem
PDF library loads immediately even though it's only needed when generating PDFs.

### Implementation Steps

#### Step 2.1: Update src/App.tsx
Find the import at the top (around line 7):
```typescript
import { CallSheetPDF } from './components/pdf/PDFDocument';
```

Replace with:
```typescript
import { lazy, Suspense } from 'react';

// Lazy load PDF component
const CallSheetPDF = lazy(() =>
  import('./components/pdf/PDFDocument').then(module => ({
    default: module.CallSheetPDF
  }))
);
```

#### Step 2.2: Update handleGeneratePDF function
Find the function (around lines 69-90) and replace with:

```typescript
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
```

#### Step 2.3: Update handlePreviewPDF function
Apply the same pattern to handlePreviewPDF (around lines 92-110).

### Success Criteria
- [ ] PDF library only loads when "Download PDF" or "Preview" is clicked
- [ ] First PDF generation might be slower, subsequent ones are normal
- [ ] No errors in console

---

## TASK 3: Lazy Load Map Components
**Priority: HIGH** | **Estimated Time: 15 minutes**

### Problem
Map libraries (400KB) load immediately even if user never enters an address.

### Implementation Steps

#### Step 3.1: Update src/components/form/AddressWithMap.tsx
Add imports at the top:
```typescript
import React, { lazy, Suspense } from 'react';
```

Replace the MapPreview import with:
```typescript
const MapPreview = lazy(() => import('../map/MapPreview').then(m => ({
  default: m.MapPreview
})));
```

Wrap MapPreview in Suspense in the return statement:
```typescript
export function AddressWithMap({ value, onChange, onCoordinatesChange, placeholder = 'Full street address' }: AddressWithMapProps) {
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
        <MapPreview address={value} onCoordinatesChange={onCoordinatesChange} />
      </Suspense>
    </div>
  );
}
```

Don't forget to import MapPin from lucide-react.

### Success Criteria
- [ ] Map component only loads when user starts typing an address
- [ ] Loading placeholder shows while map loads
- [ ] Map functionality works normally after loading

---

## TASK 4: Memoize Form Section Components
**Priority: HIGH** | **Estimated Time: 45 minutes**

### Problem
All 6 form sections re-render on every keystroke in any field.

### Implementation Steps

#### Step 4.1: Memoize ShowIdentification.tsx
At the top of the file, add:
```typescript
import React, { memo } from 'react';
```

Wrap the export with memo:
```typescript
export const ShowIdentification = memo(function ShowIdentification({
  data,
  updateField,
  visibility,
  toggleField
}: ShowIdentificationProps) {
  // ... existing component code
});
```

#### Step 4.2: Repeat for all other section components
Apply the same memo wrapper to:
- src/components/sections/ScheduleTimings.tsx
- src/components/sections/PersonnelContacts.tsx
- src/components/sections/TravelLogistics.tsx
- src/components/sections/HospitalityPayment.tsx
- src/components/sections/NotesInstructions.tsx

#### Step 4.3: Update imports in App.tsx
No changes needed if you keep the same export names.

### Success Criteria
- [ ] All 6 section components are wrapped with memo()
- [ ] Form still functions normally
- [ ] Typing in one section doesn't cause other sections to flash/re-render

---

## TASK 5: Fix MapPreview Infinite Re-render Risk
**Priority: HIGH** | **Estimated Time: 20 minutes**

### Problem
MapPreview can cause infinite re-renders if parent doesn't memoize onCoordinatesChange.

### Implementation Steps

#### Step 5.1: Update src/components/map/MapPreview.tsx
Add useRef import:
```typescript
import React, { useEffect, useState, useRef } from 'react';
```

Find the useEffect for coordinates (around lines 30-40) and update:
```typescript
// Add ref to store callback
const onCoordinatesChangeRef = useRef(onCoordinatesChange);

// Update ref when callback changes
useEffect(() => {
  onCoordinatesChangeRef.current = onCoordinatesChange;
}, [onCoordinatesChange]);

// Use ref in the main effect
useEffect(() => {
  const fetchCoordinates = async () => {
    if (!address || address.length < 5) {
      setCoordinates(null);
      setError(null);
      onCoordinatesChangeRef.current?.(null);
      return;
    }

    setLoading(true);
    setError(null);

    const timeoutId = setTimeout(async () => {
      const result = await geocodeAddress(address);
      setLoading(false);

      if (result) {
        const coords = { lat: result.lat, lng: result.lng };
        setCoordinates(coords);
        setError(null);
        onCoordinatesChangeRef.current?.(coords);
      } else {
        setCoordinates(null);
        setError('Address not found');
        onCoordinatesChangeRef.current?.(null);
      }
    }, 800);

    return () => clearTimeout(timeoutId);
  };

  fetchCoordinates();
}, [address]); // Remove onCoordinatesChange from dependencies
```

### Success Criteria
- [ ] Map still updates when address changes
- [ ] No infinite re-render loops
- [ ] Console has no warning about maximum update depth

---

## TASK 6: Optimize Auto-save
**Priority: MEDIUM** | **Estimated Time: 25 minutes**

### Problem
Auto-save runs JSON.stringify on every render and has too many dependencies.

### Implementation Steps

#### Step 6.1: Open src/hooks/useSaveManager.ts
Find the auto-save useEffect (around lines 48-93).

#### Step 6.2: Replace the entire useEffect with:
```typescript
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
```

### Success Criteria
- [ ] Auto-save still works (check localStorage after 3 seconds)
- [ ] No excessive re-renders
- [ ] "Unsaved changes" indicator works correctly

---

## TASK 7: Fix TypeScript 'any' Types
**Priority: MEDIUM** | **Estimated Time: 15 minutes**

### Problem
Using 'any' type defeats TypeScript's purpose and can hide bugs.

### Implementation Steps

#### Step 7.1: Update src/utils/persistence.ts
Add type definition at the top (after imports):
```typescript
type SerializedCallSheetData = Omit<CallSheetData, 'eventDate'> & {
  eventDate: string | null;
};
```

Update the two functions:
```typescript
function serializeCallSheet(data: CallSheetData): SerializedCallSheetData {
  return {
    ...data,
    eventDate: data.eventDate ? data.eventDate.toISOString() : null,
  };
}

function deserializeCallSheet(data: SerializedCallSheetData): CallSheetData {
  return {
    ...data,
    eventDate: data.eventDate ? new Date(data.eventDate) : null,
  };
}
```

### Success Criteria
- [ ] No TypeScript errors
- [ ] Save/load functionality still works
- [ ] No 'any' types remain in the codebase

---

## TASK 8: Memoize ContactCard Component
**Priority: MEDIUM** | **Estimated Time: 10 minutes**

### Problem
Every ContactCard re-renders when any form field changes.

### Implementation Steps

#### Step 8.1: Update src/components/form/ContactCard.tsx
Add memo import:
```typescript
import React, { memo } from 'react';
```

Wrap the component:
```typescript
export const ContactCard = memo(function ContactCard({
  contact,
  onChange,
  onRemove,
  showRemove = false,
  roleLabel = 'Role',
  rolePlaceholder = 'e.g., Guitar Tech'
}: ContactCardProps) {
  // ... existing component code
});
```

### Success Criteria
- [ ] Contact cards don't re-render unnecessarily
- [ ] Adding/editing contacts still works

---

## TASK 9: Add Error Boundary
**Priority: LOW** | **Estimated Time: 15 minutes**

### Problem
No error boundaries to catch React errors gracefully.

### Implementation Steps

#### Step 9.1: Create src/components/ErrorBoundary.tsx
```typescript
import { Component, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center p-8 bg-white rounded-lg shadow-lg max-w-md">
            <h2 className="text-2xl font-bold mb-4 text-red-600">Something went wrong</h2>
            <p className="text-gray-600 mb-6">
              The application encountered an error. Please refresh the page to try again.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700"
            >
              Refresh Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
```

#### Step 9.2: Update src/main.tsx
Import and wrap the App:
```typescript
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { ErrorBoundary } from './components/ErrorBoundary';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);
```

### Success Criteria
- [ ] App still loads normally
- [ ] Errors show user-friendly message instead of white screen

---

## TESTING CHECKLIST

After completing all tasks, verify:

### Performance Tests
1. **Bundle Size**
   ```bash
   npm run build
   ```
   - [ ] Main bundle is under 1MB
   - [ ] Multiple chunk files created
   - [ ] Build completes without warnings

2. **Initial Load**
   - [ ] Open Network tab in DevTools
   - [ ] Hard refresh the page (Cmd+Shift+R)
   - [ ] Map and PDF chunks NOT loaded initially
   - [ ] Total transferred < 300KB

3. **Lazy Loading**
   - [ ] Enter an address → map chunk loads
   - [ ] Click "Download PDF" → pdf chunk loads
   - [ ] Subsequent uses don't reload chunks

4. **Re-render Test**
   - [ ] Open React DevTools
   - [ ] Enable "Highlight updates"
   - [ ] Type in Show Name field
   - [ ] Only current section highlights, not others

### Functionality Tests
1. **Form Input**
   - [ ] All text fields accept input
   - [ ] Date pickers work
   - [ ] Add/remove contacts works
   - [ ] Field visibility toggles work

2. **PDF Generation**
   - [ ] Download PDF works
   - [ ] Preview PDF works
   - [ ] PDF contains correct data
   - [ ] Excluded fields don't appear in PDF

3. **Map Features**
   - [ ] Address geocoding works
   - [ ] Map displays correctly
   - [ ] Google Maps link works

4. **Auto-save**
   - [ ] Changes auto-save after 3 seconds
   - [ ] Can load saved sheets
   - [ ] Manual save works

---

## ROLLBACK PROCEDURE

If something breaks:
```bash
git stash  # Save current changes
git checkout .  # Revert all files
npm install  # Ensure dependencies are correct
npm run dev  # Test that app works
```

---

## SUCCESS METRICS

### Before Optimization
- Bundle: 2.09MB
- Time to Interactive: 4-6s
- Re-renders per keystroke: 15-20

### Target After Optimization
- Bundle: <800KB (62% reduction)
- Time to Interactive: <2s (66% improvement)
- Re-renders per keystroke: 2-3 (85% reduction)

### How to Measure
1. Bundle size: Check build output
2. Time to Interactive: Chrome DevTools → Lighthouse → Performance
3. Re-renders: React DevTools → Profiler → Start recording → Type in form

---

## COMPLETION REPORT

After implementing all tasks, provide a summary:

```markdown
## Optimization Complete

### Implemented Tasks
- [x] Task 1: Code splitting
- [x] Task 2: Lazy load PDF
- [x] Task 3: Lazy load maps
- [x] Task 4: Memoize sections
- [x] Task 5: Fix re-render risk
- [x] Task 6: Optimize auto-save
- [x] Task 7: Fix TypeScript types
- [x] Task 8: Memoize ContactCard
- [x] Task 9: Add error boundary

### Results
- Initial bundle: [SIZE]
- Time to Interactive: [TIME]
- Build time: [TIME]

### Issues Encountered
[List any problems or deviations]

### Additional Notes
[Any observations or recommendations]
```

---

## IMPORTANT NOTES

1. **Test after each task** - Don't wait until the end
2. **Commit after each successful task** - Easy rollback if needed
3. **Check DevTools Console** - Look for new errors/warnings
4. **Performance varies by machine** - Focus on relative improvements
5. **If stuck** - Move to next task and document the issue

## Questions to Ask User

If you encounter issues, ask:
- "Should I proceed with the alternative approach for [TASK]?"
- "The build shows [ERROR]. Should I rollback this change?"
- "Task X might affect feature Y. Should I skip it?"

---

Good luck! These optimizations will dramatically improve the app's performance and user experience.