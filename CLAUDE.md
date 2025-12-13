# CLAUDE.md — MORE CALL SHEET Generator

## AGENT INSTRUCTIONS

### Critical Rules for AI Coding Agent

1. **TASK ISOLATION**: Complete ONE task fully before moving to the next. After each task completion, clear context and start fresh.

2. **TASK COMPLETION PROTOCOL**:
   - Read the task requirements
   - Implement the task
   - Test the implementation
   - Confirm completion with: `✅ TASK [X] COMPLETE`
   - **STOP. CLEAR CONTEXT. AWAIT NEXT TASK.**

3. **DO NOT**:
   - Skip ahead to future tasks
   - Combine multiple tasks
   - Assume context from previous tasks
   - Make architectural decisions not specified in this document

4. **FILE CREATION RULES**:
   - Follow the exact folder structure specified
   - Use the exact file names specified
   - Include all imports at the top of each file
   - Add comments for complex logic only

5. **CODE STYLE**:
   - Use functional components with hooks
   - Use TypeScript
   - Use Tailwind CSS for styling
   - Keep components under 200 lines; split if larger

6. **ERROR HANDLING**:
   - If a task is unclear, STOP and ask for clarification
   - If a dependency is missing, note it and proceed with installation command

---

## PROJECT OVERVIEW

### Product Name
**MORE CALL SHEET** — Professional Call Sheet Generator for Live Events & Tours

### Purpose
A web application that generates professional PDF call sheets for bands, tours, and live events. Users fill out a comprehensive form, toggle which sections to include, and download a formatted PDF.

### Core Features
1. Multi-section form with all event details
2. Checkbox system to include/exclude any field from final PDF
3. Google Maps alternative using OpenStreetMap (free)
4. Automatic PDF generation with professional formatting
5. Auto-naming: `Call Sheet - [Band Name] - [Date].pdf`

---

## TECH STACK

| Purpose | Technology |
|---------|------------|
| Framework | React 18 + TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| PDF Generation | @react-pdf/renderer |
| Maps | Leaflet + React-Leaflet + OpenStreetMap |
| Date Picker | react-datepicker |
| Icons | lucide-react |
| Form State | React Hook Form |
| Deployment (Dev) | Vercel |
| Deployment (Prod) | Infomaniak (static build) |

### Package.json Dependencies
```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-hook-form": "^7.49.0",
    "@react-pdf/renderer": "^3.1.14",
    "react-leaflet": "^4.2.1",
    "leaflet": "^1.9.4",
    "react-datepicker": "^4.24.0",
    "lucide-react": "^0.294.0",
    "date-fns": "^2.30.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "@types/leaflet": "^1.9.8",
    "typescript": "^5.3.0",
    "vite": "^5.0.0",
    "@vitejs/plugin-react": "^4.2.0",
    "tailwindcss": "^3.4.0",
    "postcss": "^8.4.0",
    "autoprefixer": "^10.4.0"
  }
}
```

---

## FOLDER STRUCTURE

```
more-call-sheet/
├── public/
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── form/
│   │   │   ├── FormSection.tsx
│   │   │   ├── FieldWrapper.tsx
│   │   │   ├── TextInput.tsx
│   │   │   ├── TextArea.tsx
│   │   │   ├── DatePickerInput.tsx
│   │   │   ├── TimeInput.tsx
│   │   │   ├── ContactCard.tsx
│   │   │   ├── SetTimeEntry.tsx
│   │   │   └── AddressWithMap.tsx
│   │   ├── sections/
│   │   │   ├── ShowIdentification.tsx
│   │   │   ├── ScheduleTimings.tsx
│   │   │   ├── PersonnelContacts.tsx
│   │   │   ├── TravelLogistics.tsx
│   │   │   ├── HospitalityPayment.tsx
│   │   │   └── NotesInstructions.tsx
│   │   ├── pdf/
│   │   │   ├── PDFDocument.tsx
│   │   │   ├── PDFHeader.tsx
│   │   │   ├── PDFSection.tsx
│   │   │   └── PDFStyles.ts
│   │   ├── map/
│   │   │   └── MapPreview.tsx
│   │   └── ui/
│   │       ├── Button.tsx
│   │       ├── Checkbox.tsx
│   │       └── Header.tsx
│   ├── hooks/
│   │   ├── useFormData.ts
│   │   └── useFieldVisibility.ts
│   ├── types/
│   │   └── callsheet.ts
│   ├── utils/
│   │   ├── formatDate.ts
│   │   ├── generateFileName.ts
│   │   └── geocoding.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── .gitignore
├── index.html
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.ts
├── vercel.json
└── CLAUDE.md
```

---

## DATA TYPES

### File: src/types/callsheet.ts

```typescript
// Contact type used throughout
export interface Contact {
  id: string;
  name: string;
  role: string;
  phone: string;
}

// Set time entry
export interface SetTime {
  id: string;
  time: string;
  description: string;
}

// Band member
export interface BandMember {
  id: string;
  name: string;
  role: string;
}

// Main form data structure
export interface CallSheetData {
  // Section 1: Show Identification
  showName: string;
  eventDate: Date | null;
  venueName: string;
  venueAddress: string;
  venueCoordinates: { lat: number; lng: number } | null;
  venuePhone: string;
  promoter: string;

  // Section 2: Schedule & Timings
  loadInTime: string;
  loadInAddress: string;
  soundcheckTime: string;
  soundcheckNotes: string;
  doorsTime: string;
  showStartTime: string;
  setTimes: SetTime[];
  curfew: string;
  loadOutTime: string;

  // Section 3: Personnel & Contacts
  bandMembers: BandMember[];
  tourManager: Contact;
  productionManager: Contact;
  keyCrew: Contact[];
  venueProductionManager: Contact;
  venueStageManager: Contact;
  venueSound: Contact;
  venueHospitality: Contact;
  localContact: Contact;

  // Section 4: Travel & Logistics
  hotelName: string;
  hotelAddress: string;
  hotelPhone: string;
  hotelConfirmation: string;
  hotelCheckIn: string;
  hotelCheckOut: string;
  busParking: string;
  busCallTime: string;
  rentalVehicle: string;
  rentalPlate: string;
  parkingInstructions: string;
  merchContact: string;
  merchLocation: string;
  merchSettlement: string;

  // Section 5: Hospitality & Payment
  cateringDetails: string;
  riderNotes: string;
  guestListCount: string;
  guestListProcedure: string;
  compTickets: string;
  settlementDetails: string;

  // Section 6: Notes & Special Instructions
  venueNotes: string;
  wifiNetwork: string;
  wifiPassword: string;
  emergencyHospital: string;
  emergencyAddress: string;
  emergencyPhone: string;
  importantReminders: string;
  additionalNotes: string;
}

// Field visibility tracking
export interface FieldVisibility {
  [key: string]: boolean;
}
```

---

## TASK BREAKDOWN

### PHASE 1: PROJECT SETUP

---

#### TASK 1: Initialize Project

**Objective**: Create new Vite + React + TypeScript project with all dependencies.

**Steps**:
1. Run: `npm create vite@latest more-call-sheet -- --template react-ts`
2. Navigate: `cd more-call-sheet`
3. Install dependencies:
```bash
npm install react-hook-form @react-pdf/renderer react-leaflet leaflet react-datepicker lucide-react date-fns
npm install -D @types/leaflet tailwindcss postcss autoprefixer
```
4. Initialize Tailwind: `npx tailwindcss init -p`

**Files to create/modify**:
- Verify `package.json` has all dependencies
- Create `.gitignore` with node_modules, dist, .env

**Acceptance Criteria**:
- [ ] `npm run dev` starts without errors
- [ ] All dependencies installed
- [ ] Project opens in browser at localhost

✅ TASK 1 COMPLETE → CLEAR CONTEXT → PROCEED TO TASK 2

---

#### TASK 2: Configure Tailwind CSS

**Objective**: Set up Tailwind with custom configuration.

**File: tailwind.config.js**
```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        },
        callsheet: {
          bg: '#f8fafc',
          section: '#ffffff',
          border: '#e2e8f0',
          text: '#1e293b',
          muted: '#64748b',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
```

**File: src/index.css**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

/* Leaflet CSS import */
@import 'leaflet/dist/leaflet.css';

/* Custom base styles */
@layer base {
  body {
    @apply bg-callsheet-bg text-callsheet-text font-sans;
  }
}

/* Custom component styles */
@layer components {
  .form-section {
    @apply bg-callsheet-section rounded-lg border border-callsheet-border p-6 mb-6 shadow-sm;
  }
  
  .form-label {
    @apply block text-sm font-medium text-callsheet-text mb-1;
  }
  
  .form-input {
    @apply w-full px-3 py-2 border border-callsheet-border rounded-md 
           focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
           disabled:bg-gray-100 disabled:text-callsheet-muted;
  }
  
  .field-disabled {
    @apply opacity-50;
  }
  
  .btn-primary {
    @apply bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold
           hover:bg-primary-700 transition-colors duration-200
           disabled:bg-gray-400 disabled:cursor-not-allowed;
  }
  
  .btn-secondary {
    @apply bg-white text-primary-600 px-6 py-3 rounded-lg font-semibold
           border-2 border-primary-600 hover:bg-primary-50 transition-colors duration-200;
  }
}
```

**Acceptance Criteria**:
- [ ] Tailwind classes work in components
- [ ] Custom colors available
- [ ] Font loads correctly

✅ TASK 2 COMPLETE → CLEAR CONTEXT → PROCEED TO TASK 3

---

#### TASK 3: Create Type Definitions

**Objective**: Create the TypeScript types file.

**File: src/types/callsheet.ts**

Copy the exact types from the DATA TYPES section above.

**Acceptance Criteria**:
- [ ] File compiles without TypeScript errors
- [ ] All interfaces exported

✅ TASK 3 COMPLETE → CLEAR CONTEXT → PROCEED TO TASK 4

---

#### TASK 4: Create Utility Functions

**Objective**: Create helper functions for date formatting, file naming, and geocoding.

**File: src/utils/formatDate.ts**
```typescript
import { format } from 'date-fns';

export function formatDateFull(date: Date | null): string {
  if (!date) return '';
  return format(date, 'EEEE, MMMM d, yyyy');
}

export function formatDateShort(date: Date | null): string {
  if (!date) return '';
  return format(date, 'yyyy-MM-dd');
}

export function formatTime(time: string): string {
  if (!time) return '';
  // Convert 24h to 12h format
  const [hours, minutes] = time.split(':');
  const h = parseInt(hours);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 || 12;
  return `${hour12}:${minutes} ${ampm}`;
}
```

**File: src/utils/generateFileName.ts**
```typescript
import { formatDateShort } from './formatDate';

export function generateFileName(showName: string, date: Date | null): string {
  const sanitizedName = showName
    .replace(/[^a-zA-Z0-9\s]/g, '')
    .replace(/\s+/g, '_')
    .substring(0, 50) || 'Event';
  
  const dateStr = date ? formatDateShort(date) : 'NoDate';
  
  return `Call_Sheet_${sanitizedName}_${dateStr}.pdf`;
}
```

**File: src/utils/geocoding.ts**
```typescript
// Using Nominatim (OpenStreetMap's free geocoding service)
const NOMINATIM_URL = 'https://nominatim.openstreetmap.org/search';

export interface GeocodingResult {
  lat: number;
  lng: number;
  displayName: string;
}

export async function geocodeAddress(address: string): Promise<GeocodingResult | null> {
  if (!address.trim()) return null;
  
  try {
    const params = new URLSearchParams({
      q: address,
      format: 'json',
      limit: '1',
    });
    
    const response = await fetch(`${NOMINATIM_URL}?${params}`, {
      headers: {
        'User-Agent': 'MoreCallSheet/1.0',
      },
    });
    
    if (!response.ok) return null;
    
    const data = await response.json();
    
    if (data.length === 0) return null;
    
    return {
      lat: parseFloat(data[0].lat),
      lng: parseFloat(data[0].lon),
      displayName: data[0].display_name,
    };
  } catch (error) {
    console.error('Geocoding error:', error);
    return null;
  }
}

export function getGoogleMapsUrl(address: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

export function getOpenStreetMapUrl(lat: number, lng: number): string {
  return `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=16/${lat}/${lng}`;
}
```

**Acceptance Criteria**:
- [ ] All utility functions work correctly
- [ ] No TypeScript errors

✅ TASK 4 COMPLETE → CLEAR CONTEXT → PROCEED TO TASK 5

---

### PHASE 2: UI COMPONENTS

---

#### TASK 5: Create Base UI Components

**Objective**: Create reusable UI components.

**File: src/components/ui/Button.tsx**
```typescript
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
}

export function Button({ variant = 'primary', children, className = '', ...props }: ButtonProps) {
  const baseClass = variant === 'primary' ? 'btn-primary' : 'btn-secondary';
  return (
    <button className={`${baseClass} ${className}`} {...props}>
      {children}
    </button>
  );
}
```

**File: src/components/ui/Checkbox.tsx**
```typescript
import React from 'react';
import { Check } from 'lucide-react';

interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  id: string;
}

export function Checkbox({ checked, onChange, label, id }: CheckboxProps) {
  return (
    <label htmlFor={id} className="flex items-center cursor-pointer group">
      <div className="relative">
        <input
          type="checkbox"
          id={id}
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="sr-only"
        />
        <div className={`w-5 h-5 border-2 rounded transition-colors duration-200
          ${checked 
            ? 'bg-primary-600 border-primary-600' 
            : 'border-callsheet-border group-hover:border-primary-400'
          }`}
        >
          {checked && <Check className="w-4 h-4 text-white absolute top-0.5 left-0.5" strokeWidth={3} />}
        </div>
      </div>
      {label && <span className="ml-2 text-sm text-callsheet-text">{label}</span>}
    </label>
  );
}
```

**File: src/components/ui/Header.tsx**
```typescript
import React from 'react';
import { FileText } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-primary-800 text-white py-6 px-4 shadow-lg">
      <div className="max-w-5xl mx-auto flex items-center gap-3">
        <FileText className="w-10 h-10" />
        <div>
          <h1 className="text-2xl font-bold tracking-tight">MORE CALL SHEET</h1>
          <p className="text-primary-200 text-sm">Professional Call Sheet Generator</p>
        </div>
      </div>
    </header>
  );
}
```

**Acceptance Criteria**:
- [ ] All components render without errors
- [ ] Checkbox toggles correctly
- [ ] Button variants display correctly

✅ TASK 5 COMPLETE → CLEAR CONTEXT → PROCEED TO TASK 6

---

#### TASK 6: Create Form Field Components

**Objective**: Create form input wrapper and field components.

**File: src/components/form/FieldWrapper.tsx**
```typescript
import React from 'react';
import { Checkbox } from '../ui/Checkbox';

interface FieldWrapperProps {
  fieldKey: string;
  label: string;
  included: boolean;
  onToggle: (key: string, value: boolean) => void;
  children: React.ReactNode;
  required?: boolean;
}

export function FieldWrapper({ 
  fieldKey, 
  label, 
  included, 
  onToggle, 
  children,
  required = false 
}: FieldWrapperProps) {
  return (
    <div className={`mb-4 ${!included ? 'field-disabled' : ''}`}>
      <div className="flex items-center justify-between mb-2">
        <label className="form-label">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
        <Checkbox
          id={`include-${fieldKey}`}
          checked={included}
          onChange={(checked) => onToggle(fieldKey, checked)}
        />
      </div>
      <div className={!included ? 'pointer-events-none' : ''}>
        {children}
      </div>
    </div>
  );
}
```

**File: src/components/form/TextInput.tsx**
```typescript
import React from 'react';

interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  value: string;
  onChange: (value: string) => void;
}

export function TextInput({ value, onChange, className = '', ...props }: TextInputProps) {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`form-input ${className}`}
      {...props}
    />
  );
}
```

**File: src/components/form/TextArea.tsx**
```typescript
import React from 'react';

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  value: string;
  onChange: (value: string) => void;
}

export function TextArea({ value, onChange, className = '', rows = 3, ...props }: TextAreaProps) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      rows={rows}
      className={`form-input resize-none ${className}`}
      {...props}
    />
  );
}
```

**File: src/components/form/TimeInput.tsx**
```typescript
import React from 'react';
import { Clock } from 'lucide-react';

interface TimeInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function TimeInput({ value, onChange, placeholder = 'HH:MM' }: TimeInputProps) {
  return (
    <div className="relative">
      <input
        type="time"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="form-input pr-10"
      />
      <Clock className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-callsheet-muted pointer-events-none" />
    </div>
  );
}
```

**File: src/components/form/DatePickerInput.tsx**
```typescript
import React from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { Calendar } from 'lucide-react';

interface DatePickerInputProps {
  selected: Date | null;
  onChange: (date: Date | null) => void;
  placeholder?: string;
}

export function DatePickerInput({ selected, onChange, placeholder = 'Select date' }: DatePickerInputProps) {
  return (
    <div className="relative">
      <DatePicker
        selected={selected}
        onChange={onChange}
        dateFormat="EEEE, MMMM d, yyyy"
        placeholderText={placeholder}
        className="form-input w-full pr-10"
        calendarClassName="shadow-lg border border-callsheet-border rounded-lg"
        showPopperArrow={false}
      />
      <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-callsheet-muted pointer-events-none" />
    </div>
  );
}
```

**Acceptance Criteria**:
- [ ] FieldWrapper correctly shows/hides include checkbox
- [ ] Grayed out fields are visually distinct
- [ ] Date picker opens calendar popup
- [ ] Time input works correctly

✅ TASK 6 COMPLETE → CLEAR CONTEXT → PROCEED TO TASK 7

---

#### TASK 7: Create Contact and Set Time Components

**Objective**: Create reusable components for contacts and set times.

**File: src/components/form/ContactCard.tsx**
```typescript
import React from 'react';
import { Trash2, User } from 'lucide-react';
import { TextInput } from './TextInput';
import { Contact } from '../../types/callsheet';

interface ContactCardProps {
  contact: Contact;
  onChange: (contact: Contact) => void;
  onRemove?: () => void;
  showRemove?: boolean;
  roleLabel?: string;
  rolePlaceholder?: string;
}

export function ContactCard({ 
  contact, 
  onChange, 
  onRemove, 
  showRemove = false,
  roleLabel = 'Role',
  rolePlaceholder = 'e.g., Guitar Tech'
}: ContactCardProps) {
  const updateField = (field: keyof Contact, value: string) => {
    onChange({ ...contact, [field]: value });
  };

  return (
    <div className="bg-gray-50 rounded-lg p-4 border border-callsheet-border">
      <div className="flex items-start gap-3">
        <div className="bg-primary-100 rounded-full p-2 mt-1">
          <User className="w-4 h-4 text-primary-600" />
        </div>
        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-3">
          <div>
            <label className="text-xs text-callsheet-muted mb-1 block">Name</label>
            <TextInput
              value={contact.name}
              onChange={(v) => updateField('name', v)}
              placeholder="Full name"
            />
          </div>
          <div>
            <label className="text-xs text-callsheet-muted mb-1 block">{roleLabel}</label>
            <TextInput
              value={contact.role}
              onChange={(v) => updateField('role', v)}
              placeholder={rolePlaceholder}
            />
          </div>
          <div>
            <label className="text-xs text-callsheet-muted mb-1 block">Phone</label>
            <TextInput
              value={contact.phone}
              onChange={(v) => updateField('phone', v)}
              placeholder="+1 (555) 000-0000"
              type="tel"
            />
          </div>
        </div>
        {showRemove && onRemove && (
          <button
            type="button"
            onClick={onRemove}
            className="text-red-500 hover:text-red-700 p-1 mt-1"
            aria-label="Remove contact"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
}
```

**File: src/components/form/SetTimeEntry.tsx**
```typescript
import React from 'react';
import { Trash2, GripVertical } from 'lucide-react';
import { TimeInput } from './TimeInput';
import { TextInput } from './TextInput';
import { SetTime } from '../../types/callsheet';

interface SetTimeEntryProps {
  entry: SetTime;
  onChange: (entry: SetTime) => void;
  onRemove: () => void;
}

export function SetTimeEntry({ entry, onChange, onRemove }: SetTimeEntryProps) {
  return (
    <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-3 border border-callsheet-border">
      <GripVertical className="w-5 h-5 text-callsheet-muted cursor-grab" />
      <div className="w-32">
        <TimeInput
          value={entry.time}
          onChange={(time) => onChange({ ...entry, time })}
        />
      </div>
      <div className="flex-1">
        <TextInput
          value={entry.description}
          onChange={(description) => onChange({ ...entry, description })}
          placeholder="e.g., Doors Open, Opening Act, YOUR BAND, Headliner"
        />
      </div>
      <button
        type="button"
        onClick={onRemove}
        className="text-red-500 hover:text-red-700 p-1"
        aria-label="Remove set time"
      >
        <Trash2 className="w-5 h-5" />
      </button>
    </div>
  );
}
```

**File: src/components/form/FormSection.tsx**
```typescript
import React from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FormSectionProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export function FormSection({ title, icon, children, defaultOpen = true }: FormSectionProps) {
  const [isOpen, setIsOpen] = React.useState(defaultOpen);

  return (
    <section className="form-section">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between mb-4 group"
      >
        <div className="flex items-center gap-3">
          <div className="text-primary-600">{icon}</div>
          <h2 className="text-lg font-semibold text-callsheet-text">{title}</h2>
        </div>
        <div className="text-callsheet-muted group-hover:text-primary-600 transition-colors">
          {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </div>
      </button>
      {isOpen && <div className="space-y-4">{children}</div>}
    </section>
  );
}
```

**Acceptance Criteria**:
- [ ] ContactCard displays and updates all fields
- [ ] SetTimeEntry displays time and description
- [ ] FormSection collapses and expands
- [ ] Remove buttons work correctly

✅ TASK 7 COMPLETE → CLEAR CONTEXT → PROCEED TO TASK 8

---

#### TASK 8: Create Map Component

**Objective**: Create OpenStreetMap preview component.

**File: src/components/map/MapPreview.tsx**
```typescript
import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet';
import L from 'leaflet';
import { MapPin, ExternalLink, Loader2 } from 'lucide-react';
import { geocodeAddress, getGoogleMapsUrl } from '../../utils/geocoding';

// Fix for default marker icon in Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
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
  const [coordinates, setCoordinates] = useState<{ lat: number; lng: number } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCoordinates = async () => {
      if (!address || address.length < 5) {
        setCoordinates(null);
        setError(null);
        onCoordinatesChange?.(null);
        return;
      }

      setLoading(true);
      setError(null);

      // Debounce the geocoding request
      const timeoutId = setTimeout(async () => {
        const result = await geocodeAddress(address);
        setLoading(false);

        if (result) {
          const coords = { lat: result.lat, lng: result.lng };
          setCoordinates(coords);
          setError(null);
          onCoordinatesChange?.(coords);
        } else {
          setCoordinates(null);
          setError('Address not found');
          onCoordinatesChange?.(null);
        }
      }, 800);

      return () => clearTimeout(timeoutId);
    };

    fetchCoordinates();
  }, [address, onCoordinatesChange]);

  if (!address || address.length < 5) {
    return (
      <div className="bg-gray-100 rounded-lg p-6 text-center text-callsheet-muted">
        <MapPin className="w-8 h-8 mx-auto mb-2 opacity-50" />
        <p className="text-sm">Enter an address to see map preview</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="bg-gray-100 rounded-lg p-6 text-center text-callsheet-muted">
        <Loader2 className="w-8 h-8 mx-auto mb-2 animate-spin" />
        <p className="text-sm">Finding location...</p>
      </div>
    );
  }

  if (error || !coordinates) {
    return (
      <div className="bg-gray-100 rounded-lg p-4">
        <div className="text-center text-callsheet-muted mb-3">
          <MapPin className="w-6 h-6 mx-auto mb-1 opacity-50" />
          <p className="text-sm">Could not find exact location</p>
        </div>
        <a
          href={getGoogleMapsUrl(address)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 text-primary-600 hover:text-primary-700 text-sm"
        >
          <ExternalLink className="w-4 h-4" />
          Open in Google Maps
        </a>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="rounded-lg overflow-hidden border border-callsheet-border h-48">
        <MapContainer
          center={[coordinates.lat, coordinates.lng]}
          zoom={15}
          style={{ height: '100%', width: '100%' }}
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
        className="flex items-center justify-center gap-2 text-primary-600 hover:text-primary-700 text-sm"
      >
        <ExternalLink className="w-4 h-4" />
        Open in Google Maps
      </a>
    </div>
  );
}
```

**File: src/components/form/AddressWithMap.tsx**
```typescript
import React from 'react';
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
  return (
    <div className="space-y-3">
      <TextInput
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />
      <MapPreview address={value} onCoordinatesChange={onCoordinatesChange} />
    </div>
  );
}
```

**Acceptance Criteria**:
- [ ] Map renders with OpenStreetMap tiles
- [ ] Address geocoding works
- [ ] Marker displays at correct location
- [ ] Google Maps link works
- [ ] Loading and error states display correctly

✅ TASK 8 COMPLETE → CLEAR CONTEXT → PROCEED TO TASK 9

---

### PHASE 3: FORM SECTIONS

---

#### TASK 9: Create Custom Hooks

**Objective**: Create hooks for form data and field visibility management.

**File: src/hooks/useFormData.ts**
```typescript
import { useState, useCallback } from 'react';
import { CallSheetData, Contact, BandMember, SetTime } from '../types/callsheet';

// Generate unique IDs
const generateId = () => Math.random().toString(36).substring(2, 9);

// Create empty contact
const createEmptyContact = (): Contact => ({
  id: generateId(),
  name: '',
  role: '',
  phone: '',
});

// Create empty band member
const createEmptyBandMember = (): BandMember => ({
  id: generateId(),
  name: '',
  role: '',
});

// Create empty set time
const createEmptySetTime = (): SetTime => ({
  id: generateId(),
  time: '',
  description: '',
});

// Initial form state
const initialFormData: CallSheetData = {
  // Section 1
  showName: '',
  eventDate: null,
  venueName: '',
  venueAddress: '',
  venueCoordinates: null,
  venuePhone: '',
  promoter: '',

  // Section 2
  loadInTime: '',
  loadInAddress: '',
  soundcheckTime: '',
  soundcheckNotes: '',
  doorsTime: '',
  showStartTime: '',
  setTimes: [createEmptySetTime()],
  curfew: '',
  loadOutTime: '',

  // Section 3
  bandMembers: [createEmptyBandMember()],
  tourManager: createEmptyContact(),
  productionManager: createEmptyContact(),
  keyCrew: [createEmptyContact()],
  venueProductionManager: createEmptyContact(),
  venueStageManager: createEmptyContact(),
  venueSound: createEmptyContact(),
  venueHospitality: createEmptyContact(),
  localContact: createEmptyContact(),

  // Section 4
  hotelName: '',
  hotelAddress: '',
  hotelPhone: '',
  hotelConfirmation: '',
  hotelCheckIn: '',
  hotelCheckOut: '',
  busParking: '',
  busCallTime: '',
  rentalVehicle: '',
  rentalPlate: '',
  parkingInstructions: '',
  merchContact: '',
  merchLocation: '',
  merchSettlement: '',

  // Section 5
  cateringDetails: '',
  riderNotes: '',
  guestListCount: '',
  guestListProcedure: '',
  compTickets: '',
  settlementDetails: '',

  // Section 6
  venueNotes: '',
  wifiNetwork: '',
  wifiPassword: '',
  emergencyHospital: '',
  emergencyAddress: '',
  emergencyPhone: '',
  importantReminders: '',
  additionalNotes: '',
};

export function useFormData() {
  const [formData, setFormData] = useState<CallSheetData>(initialFormData);

  // Update a single field
  const updateField = useCallback(<K extends keyof CallSheetData>(
    field: K,
    value: CallSheetData[K]
  ) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  }, []);

  // Band members management
  const addBandMember = useCallback(() => {
    setFormData(prev => ({
      ...prev,
      bandMembers: [...prev.bandMembers, createEmptyBandMember()],
    }));
  }, []);

  const removeBandMember = useCallback((id: string) => {
    setFormData(prev => ({
      ...prev,
      bandMembers: prev.bandMembers.filter(m => m.id !== id),
    }));
  }, []);

  const updateBandMember = useCallback((id: string, member: BandMember) => {
    setFormData(prev => ({
      ...prev,
      bandMembers: prev.bandMembers.map(m => m.id === id ? member : m),
    }));
  }, []);

  // Key crew management
  const addCrewMember = useCallback(() => {
    setFormData(prev => ({
      ...prev,
      keyCrew: [...prev.keyCrew, createEmptyContact()],
    }));
  }, []);

  const removeCrewMember = useCallback((id: string) => {
    setFormData(prev => ({
      ...prev,
      keyCrew: prev.keyCrew.filter(c => c.id !== id),
    }));
  }, []);

  const updateCrewMember = useCallback((id: string, contact: Contact) => {
    setFormData(prev => ({
      ...prev,
      keyCrew: prev.keyCrew.map(c => c.id === id ? contact : c),
    }));
  }, []);

  // Set times management
  const addSetTime = useCallback(() => {
    setFormData(prev => ({
      ...prev,
      setTimes: [...prev.setTimes, createEmptySetTime()],
    }));
  }, []);

  const removeSetTime = useCallback((id: string) => {
    setFormData(prev => ({
      ...prev,
      setTimes: prev.setTimes.filter(s => s.id !== id),
    }));
  }, []);

  const updateSetTime = useCallback((id: string, entry: SetTime) => {
    setFormData(prev => ({
      ...prev,
      setTimes: prev.setTimes.map(s => s.id === id ? entry : s),
    }));
  }, []);

  // Reset form
  const resetForm = useCallback(() => {
    setFormData(initialFormData);
  }, []);

  return {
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
  };
}
```

**File: src/hooks/useFieldVisibility.ts**
```typescript
import { useState, useCallback } from 'react';
import { FieldVisibility } from '../types/callsheet';

// All fields default to included
const createInitialVisibility = (): FieldVisibility => ({
  // Section 1
  showName: true,
  eventDate: true,
  venueName: true,
  venueAddress: true,
  venuePhone: true,
  promoter: true,

  // Section 2
  loadInTime: true,
  loadInAddress: true,
  soundcheckTime: true,
  soundcheckNotes: true,
  doorsTime: true,
  showStartTime: true,
  setTimes: true,
  curfew: true,
  loadOutTime: true,

  // Section 3
  bandMembers: true,
  tourManager: true,
  productionManager: true,
  keyCrew: true,
  venueProductionManager: true,
  venueStageManager: true,
  venueSound: true,
  venueHospitality: true,
  localContact: true,

  // Section 4
  hotel: true,
  busParking: true,
  busCallTime: true,
  rentalVehicle: true,
  merchandise: true,

  // Section 5
  catering: true,
  rider: true,
  guestList: true,
  compTickets: true,
  settlement: true,

  // Section 6
  venueNotes: true,
  wifi: true,
  emergency: true,
  importantReminders: true,
  additionalNotes: true,
});

export function useFieldVisibility() {
  const [visibility, setVisibility] = useState<FieldVisibility>(createInitialVisibility());

  const toggleField = useCallback((field: string, value: boolean) => {
    setVisibility(prev => ({ ...prev, [field]: value }));
  }, []);

  const isFieldVisible = useCallback((field: string): boolean => {
    return visibility[field] ?? true;
  }, [visibility]);

  const resetVisibility = useCallback(() => {
    setVisibility(createInitialVisibility());
  }, []);

  // Toggle all fields in a section
  const toggleSection = useCallback((fields: string[], value: boolean) => {
    setVisibility(prev => {
      const updates: FieldVisibility = {};
      fields.forEach(field => {
        updates[field] = value;
      });
      return { ...prev, ...updates };
    });
  }, []);

  return {
    visibility,
    toggleField,
    isFieldVisible,
    resetVisibility,
    toggleSection,
  };
}
```

**Acceptance Criteria**:
- [ ] useFormData manages all form state correctly
- [ ] Array fields (bandMembers, keyCrew, setTimes) add/remove/update correctly
- [ ] useFieldVisibility toggles work
- [ ] Reset functions work

✅ TASK 9 COMPLETE → CLEAR CONTEXT → PROCEED TO TASK 10

---

#### TASK 10: Create Section 1 - Show Identification

**Objective**: Create the Show Identification form section.

**File: src/components/sections/ShowIdentification.tsx**
```typescript
import React from 'react';
import { Music, MapPin, Phone, Users } from 'lucide-react';
import { FormSection } from '../form/FormSection';
import { FieldWrapper } from '../form/FieldWrapper';
import { TextInput } from '../form/TextInput';
import { DatePickerInput } from '../form/DatePickerInput';
import { AddressWithMap } from '../form/AddressWithMap';
import { CallSheetData } from '../../types/callsheet';

interface ShowIdentificationProps {
  data: CallSheetData;
  updateField: <K extends keyof CallSheetData>(field: K, value: CallSheetData[K]) => void;
  visibility: { [key: string]: boolean };
  toggleField: (field: string, value: boolean) => void;
}

export function ShowIdentification({ 
  data, 
  updateField, 
  visibility, 
  toggleField 
}: ShowIdentificationProps) {
  return (
    <FormSection title="Show Identification" icon={<Music className="w-6 h-6" />}>
      <p className="text-sm text-callsheet-muted mb-4">The "What & Where"</p>
      
      <FieldWrapper
        fieldKey="showName"
        label="Show/Event Name"
        included={visibility.showName}
        onToggle={toggleField}
        required
      >
        <TextInput
          value={data.showName}
          onChange={(v) => updateField('showName', v)}
          placeholder='e.g., "Summer Fest 2024", "Album Release Tour"'
        />
      </FieldWrapper>

      <FieldWrapper
        fieldKey="eventDate"
        label="Date"
        included={visibility.eventDate}
        onToggle={toggleField}
        required
      >
        <DatePickerInput
          selected={data.eventDate}
          onChange={(date) => updateField('eventDate', date)}
          placeholder="Click to select date"
        />
      </FieldWrapper>

      <FieldWrapper
        fieldKey="venueName"
        label="Venue Name"
        included={visibility.venueName}
        onToggle={toggleField}
        required
      >
        <TextInput
          value={data.venueName}
          onChange={(v) => updateField('venueName', v)}
          placeholder="Official venue name"
        />
      </FieldWrapper>

      <FieldWrapper
        fieldKey="venueAddress"
        label="Venue Address"
        included={visibility.venueAddress}
        onToggle={toggleField}
      >
        <AddressWithMap
          value={data.venueAddress}
          onChange={(v) => updateField('venueAddress', v)}
          onCoordinatesChange={(coords) => updateField('venueCoordinates', coords)}
          placeholder="Full street address (including loading dock if applicable)"
        />
      </FieldWrapper>

      <FieldWrapper
        fieldKey="venuePhone"
        label="Venue Phone"
        included={visibility.venuePhone}
        onToggle={toggleField}
      >
        <TextInput
          value={data.venuePhone}
          onChange={(v) => updateField('venuePhone', v)}
          placeholder="Box office or main line"
          type="tel"
        />
      </FieldWrapper>

      <FieldWrapper
        fieldKey="promoter"
        label="Promoter"
        included={visibility.promoter}
        onToggle={toggleField}
      >
        <TextInput
          value={data.promoter}
          onChange={(v) => updateField('promoter', v)}
          placeholder="Company/person who booked the show"
        />
      </FieldWrapper>
    </FormSection>
  );
}
```

**Acceptance Criteria**:
- [ ] All fields render correctly
- [ ] Date picker opens calendar
- [ ] Map preview shows for address
- [ ] Toggle checkboxes work
- [ ] Grayed out state works

✅ TASK 10 COMPLETE → CLEAR CONTEXT → PROCEED TO TASK 11

---

#### TASK 11: Create Section 2 - Schedule & Timings

**Objective**: Create the Schedule & Timings form section.

**File: src/components/sections/ScheduleTimings.tsx**
```typescript
import React from 'react';
import { Clock, Plus, AlertCircle } from 'lucide-react';
import { FormSection } from '../form/FormSection';
import { FieldWrapper } from '../form/FieldWrapper';
import { TextInput } from '../form/TextInput';
import { TextArea } from '../form/TextArea';
import { TimeInput } from '../form/TimeInput';
import { SetTimeEntry } from '../form/SetTimeEntry';
import { CallSheetData, SetTime } from '../../types/callsheet';

interface ScheduleTimingsProps {
  data: CallSheetData;
  updateField: <K extends keyof CallSheetData>(field: K, value: CallSheetData[K]) => void;
  visibility: { [key: string]: boolean };
  toggleField: (field: string, value: boolean) => void;
  addSetTime: () => void;
  removeSetTime: (id: string) => void;
  updateSetTime: (id: string, entry: SetTime) => void;
}

export function ScheduleTimings({ 
  data, 
  updateField, 
  visibility, 
  toggleField,
  addSetTime,
  removeSetTime,
  updateSetTime,
}: ScheduleTimingsProps) {
  return (
    <FormSection title="Schedule & Timings" icon={<Clock className="w-6 h-6" />}>
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 mb-4 flex items-start gap-2">
        <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
        <p className="text-sm text-amber-800">
          <strong>All times are LOCAL VENUE TIME.</strong> This is the most critical section of the call sheet.
        </p>
      </div>

      <FieldWrapper
        fieldKey="loadInTime"
        label="Load-In Time"
        included={visibility.loadInTime}
        onToggle={toggleField}
      >
        <TimeInput
          value={data.loadInTime}
          onChange={(v) => updateField('loadInTime', v)}
        />
      </FieldWrapper>

      <FieldWrapper
        fieldKey="loadInAddress"
        label="Load-In Address (if different from venue)"
        included={visibility.loadInAddress}
        onToggle={toggleField}
      >
        <TextInput
          value={data.loadInAddress}
          onChange={(v) => updateField('loadInAddress', v)}
          placeholder="Specific loading dock address"
        />
      </FieldWrapper>

      <FieldWrapper
        fieldKey="soundcheckTime"
        label="Soundcheck Time"
        included={visibility.soundcheckTime}
        onToggle={toggleField}
      >
        <TimeInput
          value={data.soundcheckTime}
          onChange={(v) => updateField('soundcheckTime', v)}
        />
      </FieldWrapper>

      <FieldWrapper
        fieldKey="soundcheckNotes"
        label="Soundcheck Notes"
        included={visibility.soundcheckNotes}
        onToggle={toggleField}
      >
        <TextArea
          value={data.soundcheckNotes}
          onChange={(v) => updateField('soundcheckNotes', v)}
          placeholder="Which band goes first in multi-act show, special requirements..."
          rows={2}
        />
      </FieldWrapper>

      <FieldWrapper
        fieldKey="doorsTime"
        label="Doors Time"
        included={visibility.doorsTime}
        onToggle={toggleField}
      >
        <TimeInput
          value={data.doorsTime}
          onChange={(v) => updateField('doorsTime', v)}
        />
      </FieldWrapper>

      <FieldWrapper
        fieldKey="showStartTime"
        label="Show Start Time"
        included={visibility.showStartTime}
        onToggle={toggleField}
      >
        <TimeInput
          value={data.showStartTime}
          onChange={(v) => updateField('showStartTime', v)}
        />
      </FieldWrapper>

      <FieldWrapper
        fieldKey="setTimes"
        label="Set Times Schedule"
        included={visibility.setTimes}
        onToggle={toggleField}
      >
        <div className="space-y-2">
          {data.setTimes.map((entry) => (
            <SetTimeEntry
              key={entry.id}
              entry={entry}
              onChange={(updated) => updateSetTime(entry.id, updated)}
              onRemove={() => removeSetTime(entry.id)}
            />
          ))}
          <button
            type="button"
            onClick={addSetTime}
            className="flex items-center gap-2 text-primary-600 hover:text-primary-700 text-sm font-medium mt-2"
          >
            <Plus className="w-4 h-4" />
            Add Set Time
          </button>
        </div>
      </FieldWrapper>

      <FieldWrapper
        fieldKey="curfew"
        label="Curfew"
        included={visibility.curfew}
        onToggle={toggleField}
      >
        <div className="flex items-center gap-3">
          <div className="flex-1">
            <TimeInput
              value={data.curfew}
              onChange={(v) => updateField('curfew', v)}
            />
          </div>
          <span className="text-sm text-red-600 font-medium">NON-NEGOTIABLE</span>
        </div>
      </FieldWrapper>

      <FieldWrapper
        fieldKey="loadOutTime"
        label="Load-Out Time"
        included={visibility.loadOutTime}
        onToggle={toggleField}
      >
        <TimeInput
          value={data.loadOutTime}
          onChange={(v) => updateField('loadOutTime', v)}
        />
      </FieldWrapper>
    </FormSection>
  );
}
```

**Acceptance Criteria**:
- [ ] All time inputs work correctly
- [ ] Set times can be added/removed
- [ ] Warning banner displays
- [ ] Curfew shows "NON-NEGOTIABLE" label

✅ TASK 11 COMPLETE → CLEAR CONTEXT → PROCEED TO TASK 12

---

#### TASK 12: Create Section 3 - Personnel & Contacts

**Objective**: Create the Personnel & Contacts form section.

**File: src/components/sections/PersonnelContacts.tsx**
```typescript
import React from 'react';
import { Users, Plus, UserCircle } from 'lucide-react';
import { FormSection } from '../form/FormSection';
import { FieldWrapper } from '../form/FieldWrapper';
import { TextInput } from '../form/TextInput';
import { ContactCard } from '../form/ContactCard';
import { CallSheetData, Contact, BandMember } from '../../types/callsheet';

interface PersonnelContactsProps {
  data: CallSheetData;
  updateField: <K extends keyof CallSheetData>(field: K, value: CallSheetData[K]) => void;
  visibility: { [key: string]: boolean };
  toggleField: (field: string, value: boolean) => void;
  addBandMember: () => void;
  removeBandMember: (id: string) => void;
  updateBandMember: (id: string, member: BandMember) => void;
  addCrewMember: () => void;
  removeCrewMember: (id: string) => void;
  updateCrewMember: (id: string, contact: Contact) => void;
}

export function PersonnelContacts({ 
  data, 
  updateField, 
  visibility, 
  toggleField,
  addBandMember,
  removeBandMember,
  updateBandMember,
  addCrewMember,
  removeCrewMember,
  updateCrewMember,
}: PersonnelContactsProps) {
  return (
    <FormSection title="Personnel & Contacts" icon={<Users className="w-6 h-6" />}>
      <p className="text-sm text-callsheet-muted mb-4">The "Who" - Names, roles, and cell phone numbers</p>
      
      {/* Band Members */}
      <FieldWrapper
        fieldKey="bandMembers"
        label="Band Members"
        included={visibility.bandMembers}
        onToggle={toggleField}
      >
        <div className="space-y-2">
          {data.bandMembers.map((member) => (
            <div key={member.id} className="flex items-center gap-3 bg-gray-50 rounded-lg p-3 border border-callsheet-border">
              <UserCircle className="w-5 h-5 text-callsheet-muted" />
              <div className="flex-1 grid grid-cols-2 gap-3">
                <TextInput
                  value={member.name}
                  onChange={(name) => updateBandMember(member.id, { ...member, name })}
                  placeholder="Full name"
                />
                <TextInput
                  value={member.role}
                  onChange={(role) => updateBandMember(member.id, { ...member, role })}
                  placeholder="e.g., Vocals/Guitar"
                />
              </div>
              {data.bandMembers.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeBandMember(member.id)}
                  className="text-red-500 hover:text-red-700 p-1"
                >
                  ×
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={addBandMember}
            className="flex items-center gap-2 text-primary-600 hover:text-primary-700 text-sm font-medium"
          >
            <Plus className="w-4 h-4" />
            Add Band Member
          </button>
        </div>
      </FieldWrapper>

      {/* Tour/Production Manager */}
      <FieldWrapper
        fieldKey="tourManager"
        label="Tour/Production Manager"
        included={visibility.tourManager}
        onToggle={toggleField}
      >
        <ContactCard
          contact={data.tourManager}
          onChange={(contact) => updateField('tourManager', contact)}
          roleLabel="Title"
          rolePlaceholder="Tour Manager"
        />
      </FieldWrapper>

      {/* Production Manager */}
      <FieldWrapper
        fieldKey="productionManager"
        label="Production Manager"
        included={visibility.productionManager}
        onToggle={toggleField}
      >
        <ContactCard
          contact={data.productionManager}
          onChange={(contact) => updateField('productionManager', contact)}
          roleLabel="Title"
          rolePlaceholder="Production Manager"
        />
      </FieldWrapper>

      {/* Key Crew */}
      <FieldWrapper
        fieldKey="keyCrew"
        label="Key Crew"
        included={visibility.keyCrew}
        onToggle={toggleField}
      >
        <div className="space-y-2">
          {data.keyCrew.map((crew) => (
            <ContactCard
              key={crew.id}
              contact={crew}
              onChange={(contact) => updateCrewMember(crew.id, contact)}
              onRemove={() => removeCrewMember(crew.id)}
              showRemove={data.keyCrew.length > 1}
              rolePlaceholder="Sound Engineer, Lighting, Guitar Tech..."
            />
          ))}
          <button
            type="button"
            onClick={addCrewMember}
            className="flex items-center gap-2 text-primary-600 hover:text-primary-700 text-sm font-medium"
          >
            <Plus className="w-4 h-4" />
            Add Crew Member
          </button>
        </div>
      </FieldWrapper>

      {/* Venue Contacts Section */}
      <div className="border-t border-callsheet-border pt-4 mt-6">
        <h3 className="text-md font-semibold text-callsheet-text mb-4">Venue Contacts</h3>

        <FieldWrapper
          fieldKey="venueProductionManager"
          label="Venue Production Manager"
          included={visibility.venueProductionManager}
          onToggle={toggleField}
        >
          <ContactCard
            contact={data.venueProductionManager}
            onChange={(contact) => updateField('venueProductionManager', contact)}
            roleLabel="Title"
            rolePlaceholder="Production Manager"
          />
        </FieldWrapper>

        <FieldWrapper
          fieldKey="venueStageManager"
          label="Venue Stage Manager"
          included={visibility.venueStageManager}
          onToggle={toggleField}
        >
          <ContactCard
            contact={data.venueStageManager}
            onChange={(contact) => updateField('venueStageManager', contact)}
            roleLabel="Title"
            rolePlaceholder="Stage Manager"
          />
        </FieldWrapper>

        <FieldWrapper
          fieldKey="venueSound"
          label="House Sound Engineer"
          included={visibility.venueSound}
          onToggle={toggleField}
        >
          <ContactCard
            contact={data.venueSound}
            onChange={(contact) => updateField('venueSound', contact)}
            roleLabel="Title"
            rolePlaceholder="FOH/Monitor Engineer"
          />
        </FieldWrapper>

        <FieldWrapper
          fieldKey="venueHospitality"
          label="Hospitality/Catering Contact"
          included={visibility.venueHospitality}
          onToggle={toggleField}
        >
          <ContactCard
            contact={data.venueHospitality}
            onChange={(contact) => updateField('venueHospitality', contact)}
            roleLabel="Title"
            rolePlaceholder="Hospitality Coordinator"
          />
        </FieldWrapper>
      </div>

      {/* Local Contact */}
      <FieldWrapper
        fieldKey="localContact"
        label="Local Contact"
        included={visibility.localContact}
        onToggle={toggleField}
      >
        <ContactCard
          contact={data.localContact}
          onChange={(contact) => updateField('localContact', contact)}
          rolePlaceholder="Driver, local crew, friend helping out"
        />
      </FieldWrapper>
    </FormSection>
  );
}
```

**Acceptance Criteria**:
- [ ] Band members can be added/removed/edited
- [ ] Key crew can be added/removed/edited
- [ ] All contact cards display correctly
- [ ] Venue contacts section separated visually

✅ TASK 12 COMPLETE → CLEAR CONTEXT → PROCEED TO TASK 13

---

#### TASK 13: Create Section 4 - Travel & Logistics

**Objective**: Create the Travel & Logistics form section.

**File: src/components/sections/TravelLogistics.tsx**
```typescript
import React from 'react';
import { Car, Hotel, Truck, ShoppingBag } from 'lucide-react';
import { FormSection } from '../form/FormSection';
import { FieldWrapper } from '../form/FieldWrapper';
import { TextInput } from '../form/TextInput';
import { TextArea } from '../form/TextArea';
import { TimeInput } from '../form/TimeInput';
import { CallSheetData } from '../../types/callsheet';

interface TravelLogisticsProps {
  data: CallSheetData;
  updateField: <K extends keyof CallSheetData>(field: K, value: CallSheetData[K]) => void;
  visibility: { [key: string]: boolean };
  toggleField: (field: string, value: boolean) => void;
}

export function TravelLogistics({ 
  data, 
  updateField, 
  visibility, 
  toggleField 
}: TravelLogisticsProps) {
  return (
    <FormSection title="Travel & Logistics" icon={<Car className="w-6 h-6" />}>
      <p className="text-sm text-callsheet-muted mb-4">The "Getting There & Staying"</p>
      
      {/* Hotel Information */}
      <FieldWrapper
        fieldKey="hotel"
        label="Hotel Information"
        included={visibility.hotel}
        onToggle={toggleField}
      >
        <div className="bg-gray-50 rounded-lg p-4 border border-callsheet-border space-y-3">
          <div className="flex items-center gap-2 mb-2">
            <Hotel className="w-5 h-5 text-callsheet-muted" />
            <span className="font-medium text-sm">Accommodation Details</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-callsheet-muted mb-1 block">Hotel Name</label>
              <TextInput
                value={data.hotelName}
                onChange={(v) => updateField('hotelName', v)}
                placeholder="Hotel name"
              />
            </div>
            <div>
              <label className="text-xs text-callsheet-muted mb-1 block">Phone</label>
              <TextInput
                value={data.hotelPhone}
                onChange={(v) => updateField('hotelPhone', v)}
                placeholder="Hotel phone"
                type="tel"
              />
            </div>
          </div>
          <div>
            <label className="text-xs text-callsheet-muted mb-1 block">Address</label>
            <TextInput
              value={data.hotelAddress}
              onChange={(v) => updateField('hotelAddress', v)}
              placeholder="Full hotel address"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="text-xs text-callsheet-muted mb-1 block">Confirmation #</label>
              <TextInput
                value={data.hotelConfirmation}
                onChange={(v) => updateField('hotelConfirmation', v)}
                placeholder="Confirmation number"
              />
            </div>
            <div>
              <label className="text-xs text-callsheet-muted mb-1 block">Check-In</label>
              <TimeInput
                value={data.hotelCheckIn}
                onChange={(v) => updateField('hotelCheckIn', v)}
              />
            </div>
            <div>
              <label className="text-xs text-callsheet-muted mb-1 block">Check-Out</label>
              <TimeInput
                value={data.hotelCheckOut}
                onChange={(v) => updateField('hotelCheckOut', v)}
              />
            </div>
          </div>
        </div>
      </FieldWrapper>

      {/* Bus/Truck Parking */}
      <FieldWrapper
        fieldKey="busParking"
        label="Bus/Truck Parking"
        included={visibility.busParking}
        onToggle={toggleField}
      >
        <div className="flex items-start gap-2">
          <Truck className="w-5 h-5 text-callsheet-muted mt-2" />
          <div className="flex-1">
            <TextArea
              value={data.busParking}
              onChange={(v) => updateField('busParking', v)}
              placeholder="Designated lot and address if different from venue"
              rows={2}
            />
          </div>
        </div>
      </FieldWrapper>

      {/* Bus Call Time */}
      <FieldWrapper
        fieldKey="busCallTime"
        label="Bus Call Time"
        included={visibility.busCallTime}
        onToggle={toggleField}
      >
        <div className="flex items-center gap-3">
          <TimeInput
            value={data.busCallTime}
            onChange={(v) => updateField('busCallTime', v)}
          />
          <span className="text-sm text-callsheet-muted">When the bus leaves hotel/for next city</span>
        </div>
      </FieldWrapper>

      {/* Rental Vehicle */}
      <FieldWrapper
        fieldKey="rentalVehicle"
        label="Rental Vehicle"
        included={visibility.rentalVehicle}
        onToggle={toggleField}
      >
        <div className="bg-gray-50 rounded-lg p-4 border border-callsheet-border space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-callsheet-muted mb-1 block">Vehicle Type</label>
              <TextInput
                value={data.rentalVehicle}
                onChange={(v) => updateField('rentalVehicle', v)}
                placeholder="e.g., 15-passenger van"
              />
            </div>
            <div>
              <label className="text-xs text-callsheet-muted mb-1 block">License Plate</label>
              <TextInput
                value={data.rentalPlate}
                onChange={(v) => updateField('rentalPlate', v)}
                placeholder="Plate number"
              />
            </div>
          </div>
          <div>
            <label className="text-xs text-callsheet-muted mb-1 block">Parking Instructions</label>
            <TextArea
              value={data.parkingInstructions}
              onChange={(v) => updateField('parkingInstructions', v)}
              placeholder="Where to park, permits needed, etc."
              rows={2}
            />
          </div>
        </div>
      </FieldWrapper>

      {/* Merchandise */}
      <FieldWrapper
        fieldKey="merchandise"
        label="Merchandise"
        included={visibility.merchandise}
        onToggle={toggleField}
      >
        <div className="bg-gray-50 rounded-lg p-4 border border-callsheet-border space-y-3">
          <div className="flex items-center gap-2 mb-2">
            <ShoppingBag className="w-5 h-5 text-callsheet-muted" />
            <span className="font-medium text-sm">Merch Details</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-callsheet-muted mb-1 block">Merch Contact</label>
              <TextInput
                value={data.merchContact}
                onChange={(v) => updateField('merchContact', v)}
                placeholder="Who is selling merch"
              />
            </div>
            <div>
              <label className="text-xs text-callsheet-muted mb-1 block">Booth Location</label>
              <TextInput
                value={data.merchLocation}
                onChange={(v) => updateField('merchLocation', v)}
                placeholder="Where the booth is located"
              />
            </div>
          </div>
          <div>
            <label className="text-xs text-callsheet-muted mb-1 block">Settlement Time</label>
            <TextInput
              value={data.merchSettlement}
              onChange={(v) => updateField('merchSettlement', v)}
              placeholder="When/where to settle with venue"
            />
          </div>
        </div>
      </FieldWrapper>
    </FormSection>
  );
}
```

**Acceptance Criteria**:
- [ ] Hotel section displays all fields
- [ ] Bus parking and call time work
- [ ] Rental vehicle section complete
- [ ] Merchandise section complete

✅ TASK 13 COMPLETE → CLEAR CONTEXT → PROCEED TO TASK 14

---

#### TASK 14: Create Section 5 - Hospitality & Payment

**Objective**: Create the Hospitality & Payment form section.

**File: src/components/sections/HospitalityPayment.tsx**
```typescript
import React from 'react';
import { Coffee, DollarSign, Ticket, ListChecks } from 'lucide-react';
import { FormSection } from '../form/FormSection';
import { FieldWrapper } from '../form/FieldWrapper';
import { TextInput } from '../form/TextInput';
import { TextArea } from '../form/TextArea';
import { CallSheetData } from '../../types/callsheet';

interface HospitalityPaymentProps {
  data: CallSheetData;
  updateField: <K extends keyof CallSheetData>(field: K, value: CallSheetData[K]) => void;
  visibility: { [key: string]: boolean };
  toggleField: (field: string, value: boolean) => void;
}

export function HospitalityPayment({ 
  data, 
  updateField, 
  visibility, 
  toggleField 
}: HospitalityPaymentProps) {
  return (
    <FormSection title="Hospitality & Payment" icon={<Coffee className="w-6 h-6" />}>
      <p className="text-sm text-callsheet-muted mb-4">The "Amenities & Money"</p>
      
      {/* Catering */}
      <FieldWrapper
        fieldKey="catering"
        label="Catering/Meals Provided"
        included={visibility.catering}
        onToggle={toggleField}
      >
        <TextArea
          value={data.cateringDetails}
          onChange={(v) => updateField('cateringDetails', v)}
          placeholder='What the venue is supplying (e.g., "Hot meal for 10 at 6 PM")'
          rows={2}
        />
      </FieldWrapper>

      {/* Rider */}
      <FieldWrapper
        fieldKey="rider"
        label="Rider (Dressing Room)"
        included={visibility.rider}
        onToggle={toggleField}
      >
        <TextArea
          value={data.riderNotes}
          onChange={(v) => updateField('riderNotes', v)}
          placeholder="Specific food/drink requests: water, beer, fruit, towels, etc."
          rows={3}
        />
      </FieldWrapper>

      {/* Guest List */}
      <FieldWrapper
        fieldKey="guestList"
        label="Guest List"
        included={visibility.guestList}
        onToggle={toggleField}
      >
        <div className="bg-gray-50 rounded-lg p-4 border border-callsheet-border space-y-3">
          <div className="flex items-center gap-2 mb-2">
            <ListChecks className="w-5 h-5 text-callsheet-muted" />
            <span className="font-medium text-sm">Guest List Details</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-callsheet-muted mb-1 block">Number of Passes</label>
              <TextInput
                value={data.guestListCount}
                onChange={(v) => updateField('guestListCount', v)}
                placeholder="e.g., 10 passes"
              />
            </div>
            <div>
              <label className="text-xs text-callsheet-muted mb-1 block">Pick-Up Procedure</label>
              <TextInput
                value={data.guestListProcedure}
                onChange={(v) => updateField('guestListProcedure', v)}
                placeholder='e.g., "At box office, under Band Name"'
              />
            </div>
          </div>
        </div>
      </FieldWrapper>

      {/* Comp Tickets */}
      <FieldWrapper
        fieldKey="compTickets"
        label="Comp Tickets"
        included={visibility.compTickets}
        onToggle={toggleField}
      >
        <div className="flex items-start gap-2">
          <Ticket className="w-5 h-5 text-callsheet-muted mt-2" />
          <TextInput
            value={data.compTickets}
            onChange={(v) => updateField('compTickets', v)}
            placeholder="Number and type of comp tickets for band/crew"
            className="flex-1"
          />
        </div>
      </FieldWrapper>

      {/* Settlement */}
      <FieldWrapper
        fieldKey="settlement"
        label="Settlement"
        included={visibility.settlement}
        onToggle={toggleField}
      >
        <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="w-5 h-5 text-amber-600" />
            <span className="font-medium text-sm text-amber-800">Payment Details</span>
          </div>
          <TextArea
            value={data.settlementDetails}
            onChange={(v) => updateField('settlementDetails', v)}
            placeholder='When and where you get paid (e.g., "After show at box office with PM")'
            rows={2}
          />
        </div>
      </FieldWrapper>
    </FormSection>
  );
}
```

**Acceptance Criteria**:
- [ ] Catering section works
- [ ] Rider notes textarea works
- [ ] Guest list shows count and procedure
- [ ] Settlement has highlighted styling

✅ TASK 14 COMPLETE → CLEAR CONTEXT → PROCEED TO TASK 15

---

#### TASK 15: Create Section 6 - Notes & Special Instructions

**Objective**: Create the Notes & Special Instructions form section.

**File: src/components/sections/NotesInstructions.tsx**
```typescript
import React from 'react';
import { FileText, Wifi, AlertTriangle, Lightbulb } from 'lucide-react';
import { FormSection } from '../form/FormSection';
import { FieldWrapper } from '../form/FieldWrapper';
import { TextInput } from '../form/TextInput';
import { TextArea } from '../form/TextArea';
import { CallSheetData } from '../../types/callsheet';

interface NotesInstructionsProps {
  data: CallSheetData;
  updateField: <K extends keyof CallSheetData>(field: K, value: CallSheetData[K]) => void;
  visibility: { [key: string]: boolean };
  toggleField: (field: string, value: boolean) => void;
}

export function NotesInstructions({ 
  data, 
  updateField, 
  visibility, 
  toggleField 
}: NotesInstructionsProps) {
  return (
    <FormSection title="Notes & Special Instructions" icon={<FileText className="w-6 h-6" />}>
      <p className="text-sm text-callsheet-muted mb-4">The "Fine Print"</p>
      
      {/* Venue Notes */}
      <FieldWrapper
        fieldKey="venueNotes"
        label="Venue Peculiarities"
        included={visibility.venueNotes}
        onToggle={toggleField}
      >
        <TextArea
          value={data.venueNotes}
          onChange={(v) => updateField('venueNotes', v)}
          placeholder='"Load-in is down the alley on 5th St.", "No smoking backstage", "Dressing room is upstairs with no elevator"'
          rows={3}
        />
      </FieldWrapper>

      {/* WiFi */}
      <FieldWrapper
        fieldKey="wifi"
        label="WiFi Information"
        included={visibility.wifi}
        onToggle={toggleField}
      >
        <div className="bg-gray-50 rounded-lg p-4 border border-callsheet-border">
          <div className="flex items-center gap-2 mb-3">
            <Wifi className="w-5 h-5 text-callsheet-muted" />
            <span className="font-medium text-sm">Backstage/Venue WiFi</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-callsheet-muted mb-1 block">Network Name</label>
              <TextInput
                value={data.wifiNetwork}
                onChange={(v) => updateField('wifiNetwork', v)}
                placeholder="WiFi network name"
              />
            </div>
            <div>
              <label className="text-xs text-callsheet-muted mb-1 block">Password</label>
              <TextInput
                value={data.wifiPassword}
                onChange={(v) => updateField('wifiPassword', v)}
                placeholder="WiFi password"
              />
            </div>
          </div>
        </div>
      </FieldWrapper>

      {/* Emergency Info */}
      <FieldWrapper
        fieldKey="emergency"
        label="Emergency Information"
        included={visibility.emergency}
        onToggle={toggleField}
      >
        <div className="bg-red-50 rounded-lg p-4 border border-red-200">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            <span className="font-medium text-sm text-red-800">Nearest Hospital/Clinic</span>
          </div>
          <div className="space-y-3">
            <div>
              <label className="text-xs text-red-700 mb-1 block">Hospital Name</label>
              <TextInput
                value={data.emergencyHospital}
                onChange={(v) => updateField('emergencyHospital', v)}
                placeholder="Hospital/clinic name"
              />
            </div>
            <div>
              <label className="text-xs text-red-700 mb-1 block">Address</label>
              <TextInput
                value={data.emergencyAddress}
                onChange={(v) => updateField('emergencyAddress', v)}
                placeholder="Full address"
              />
            </div>
            <div>
              <label className="text-xs text-red-700 mb-1 block">Phone</label>
              <TextInput
                value={data.emergencyPhone}
                onChange={(v) => updateField('emergencyPhone', v)}
                placeholder="Emergency contact number"
                type="tel"
              />
            </div>
          </div>
        </div>
      </FieldWrapper>

      {/* Important Reminders */}
      <FieldWrapper
        fieldKey="importantReminders"
        label="Important Reminders"
        included={visibility.importantReminders}
        onToggle={toggleField}
      >
        <div className="flex items-start gap-2">
          <Lightbulb className="w-5 h-5 text-amber-500 mt-2" />
          <TextArea
            value={data.importantReminders}
            onChange={(v) => updateField('importantReminders', v)}
            placeholder='"All band must have ID for guest list", "Save parking receipts for reimbursement", "Stage right power outlet is broken"'
            rows={3}
            className="flex-1"
          />
        </div>
      </FieldWrapper>

      {/* Additional Notes */}
      <FieldWrapper
        fieldKey="additionalNotes"
        label="Additional Notes"
        included={visibility.additionalNotes}
        onToggle={toggleField}
      >
        <TextArea
          value={data.additionalNotes}
          onChange={(v) => updateField('additionalNotes', v)}
          placeholder="Any other important information not covered above..."
          rows={4}
        />
      </FieldWrapper>
    </FormSection>
  );
}
```

**Acceptance Criteria**:
- [ ] Venue notes textarea works
- [ ] WiFi shows network and password fields
- [ ] Emergency section has red styling
- [ ] Important reminders and additional notes work

✅ TASK 15 COMPLETE → CLEAR CONTEXT → PROCEED TO TASK 16

---

### PHASE 4: PDF GENERATION

---

#### TASK 16: Create PDF Styles

**Objective**: Define styles for the PDF document.

**File: src/components/pdf/PDFStyles.ts**
```typescript
import { StyleSheet } from '@react-pdf/renderer';

export const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontFamily: 'Helvetica',
    fontSize: 10,
    color: '#1e293b',
  },
  header: {
    marginBottom: 20,
    borderBottom: '2px solid #0284c7',
    paddingBottom: 15,
  },
  headerTitle: {
    fontSize: 24,
    fontFamily: 'Helvetica-Bold',
    color: '#0284c7',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#64748b',
  },
  headerDate: {
    fontSize: 12,
    color: '#1e293b',
    marginTop: 8,
  },
  section: {
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 12,
    fontFamily: 'Helvetica-Bold',
    color: '#0284c7',
    backgroundColor: '#f0f9ff',
    padding: 8,
    marginBottom: 10,
    borderRadius: 4,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 6,
  },
  label: {
    width: '35%',
    fontFamily: 'Helvetica-Bold',
    color: '#64748b',
    fontSize: 9,
  },
  value: {
    width: '65%',
    color: '#1e293b',
  },
  fullWidth: {
    marginBottom: 8,
  },
  fullWidthLabel: {
    fontFamily: 'Helvetica-Bold',
    color: '#64748b',
    fontSize: 9,
    marginBottom: 3,
  },
  fullWidthValue: {
    color: '#1e293b',
    lineHeight: 1.4,
  },
  contactCard: {
    backgroundColor: '#f8fafc',
    padding: 8,
    marginBottom: 6,
    borderRadius: 4,
    border: '1px solid #e2e8f0',
  },
  contactName: {
    fontFamily: 'Helvetica-Bold',
    marginBottom: 2,
  },
  contactRole: {
    color: '#64748b',
    fontSize: 9,
  },
  contactPhone: {
    color: '#0284c7',
    fontSize: 9,
  },
  scheduleItem: {
    flexDirection: 'row',
    marginBottom: 4,
    paddingBottom: 4,
    borderBottom: '1px solid #e2e8f0',
  },
  scheduleTime: {
    width: '25%',
    fontFamily: 'Helvetica-Bold',
  },
  scheduleDesc: {
    width: '75%',
  },
  warningBox: {
    backgroundColor: '#fef3c7',
    padding: 8,
    marginBottom: 10,
    borderRadius: 4,
    border: '1px solid #f59e0b',
  },
  warningText: {
    color: '#92400e',
    fontSize: 9,
  },
  emergencyBox: {
    backgroundColor: '#fef2f2',
    padding: 8,
    marginTop: 10,
    borderRadius: 4,
    border: '1px solid #ef4444',
  },
  emergencyTitle: {
    fontFamily: 'Helvetica-Bold',
    color: '#b91c1c',
    marginBottom: 4,
  },
  footer: {
    position: 'absolute',
    bottom: 30,
    left: 40,
    right: 40,
    textAlign: 'center',
    color: '#94a3b8',
    fontSize: 8,
    borderTop: '1px solid #e2e8f0',
    paddingTop: 10,
  },
  twoColumn: {
    flexDirection: 'row',
    gap: 20,
  },
  column: {
    flex: 1,
  },
  mapLink: {
    color: '#0284c7',
    fontSize: 9,
    textDecoration: 'underline',
  },
  curfewHighlight: {
    backgroundColor: '#fee2e2',
    padding: 4,
    borderRadius: 2,
  },
});
```

**Acceptance Criteria**:
- [ ] All styles defined correctly
- [ ] Color scheme matches web app
- [ ] Styles export without errors

✅ TASK 16 COMPLETE → CLEAR CONTEXT → PROCEED TO TASK 17

---

#### TASK 17: Create PDF Section Components

**Objective**: Create reusable PDF section components.

**File: src/components/pdf/PDFSection.tsx**
```typescript
import React from 'react';
import { View, Text } from '@react-pdf/renderer';
import { styles } from './PDFStyles';

interface PDFSectionProps {
  title: string;
  children: React.ReactNode;
}

export function PDFSection({ title, children }: PDFSectionProps) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

interface PDFRowProps {
  label: string;
  value: string | undefined | null;
}

export function PDFRow({ label, value }: PDFRowProps) {
  if (!value) return null;
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

interface PDFFullWidthProps {
  label: string;
  value: string | undefined | null;
}

export function PDFFullWidth({ label, value }: PDFFullWidthProps) {
  if (!value) return null;
  return (
    <View style={styles.fullWidth}>
      <Text style={styles.fullWidthLabel}>{label}</Text>
      <Text style={styles.fullWidthValue}>{value}</Text>
    </View>
  );
}

interface PDFContactProps {
  name: string;
  role: string;
  phone: string;
}

export function PDFContact({ name, role, phone }: PDFContactProps) {
  if (!name && !role && !phone) return null;
  return (
    <View style={styles.contactCard}>
      <Text style={styles.contactName}>{name || 'TBD'}</Text>
      {role && <Text style={styles.contactRole}>{role}</Text>}
      {phone && <Text style={styles.contactPhone}>{phone}</Text>}
    </View>
  );
}
```

**File: src/components/pdf/PDFHeader.tsx**
```typescript
import React from 'react';
import { View, Text } from '@react-pdf/renderer';
import { styles } from './PDFStyles';
import { formatDateFull } from '../../utils/formatDate';

interface PDFHeaderProps {
  showName: string;
  eventDate: Date | null;
  venueName: string;
}

export function PDFHeader({ showName, eventDate, venueName }: PDFHeaderProps) {
  return (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>MORE CALL SHEET</Text>
      <Text style={styles.headerSubtitle}>{showName || 'Event Name'}</Text>
      <Text style={styles.headerDate}>
        {formatDateFull(eventDate)} {venueName ? `• ${venueName}` : ''}
      </Text>
    </View>
  );
}
```

**Acceptance Criteria**:
- [ ] PDFSection renders title and children
- [ ] PDFRow handles null/undefined values
- [ ] PDFContact displays all info
- [ ] PDFHeader shows event info

✅ TASK 17 COMPLETE → CLEAR CONTEXT → PROCEED TO TASK 18

---

#### TASK 18: Create Main PDF Document

**Objective**: Create the complete PDF document component.

**File: src/components/pdf/PDFDocument.tsx**
```typescript
import React from 'react';
import { Document, Page, View, Text, Link } from '@react-pdf/renderer';
import { styles } from './PDFStyles';
import { PDFHeader } from './PDFHeader';
import { PDFSection, PDFRow, PDFFullWidth, PDFContact } from './PDFSection';
import { CallSheetData, FieldVisibility } from '../../types/callsheet';
import { formatDateFull, formatTime } from '../../utils/formatDate';
import { getGoogleMapsUrl } from '../../utils/geocoding';

interface PDFDocumentProps {
  data: CallSheetData;
  visibility: FieldVisibility;
}

export function CallSheetPDF({ data, visibility }: PDFDocumentProps) {
  const v = (key: string) => visibility[key] !== false;

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <PDFHeader 
          showName={data.showName} 
          eventDate={data.eventDate} 
          venueName={data.venueName} 
        />

        {/* Section 1: Show Identification */}
        <PDFSection title="SHOW IDENTIFICATION">
          {v('showName') && <PDFRow label="Show/Event" value={data.showName} />}
          {v('eventDate') && <PDFRow label="Date" value={formatDateFull(data.eventDate)} />}
          {v('venueName') && <PDFRow label="Venue" value={data.venueName} />}
          {v('venueAddress') && (
            <View style={styles.row}>
              <Text style={styles.label}>Address</Text>
              <View style={{ width: '65%' }}>
                <Text style={styles.value}>{data.venueAddress}</Text>
                {data.venueAddress && (
                  <Link src={getGoogleMapsUrl(data.venueAddress)} style={styles.mapLink}>
                    View on Google Maps
                  </Link>
                )}
              </View>
            </View>
          )}
          {v('venuePhone') && <PDFRow label="Venue Phone" value={data.venuePhone} />}
          {v('promoter') && <PDFRow label="Promoter" value={data.promoter} />}
        </PDFSection>

        {/* Section 2: Schedule & Timings */}
        <PDFSection title="SCHEDULE & TIMINGS (ALL TIMES LOCAL)">
          <View style={styles.warningBox}>
            <Text style={styles.warningText}>⚠️ All times are LOCAL VENUE TIME</Text>
          </View>
          
          {v('loadInTime') && <PDFRow label="Load-In" value={formatTime(data.loadInTime)} />}
          {v('loadInAddress') && data.loadInAddress && (
            <PDFRow label="Load-In Address" value={data.loadInAddress} />
          )}
          {v('soundcheckTime') && <PDFRow label="Soundcheck" value={formatTime(data.soundcheckTime)} />}
          {v('soundcheckNotes') && data.soundcheckNotes && (
            <PDFFullWidth label="Soundcheck Notes" value={data.soundcheckNotes} />
          )}
          {v('doorsTime') && <PDFRow label="Doors" value={formatTime(data.doorsTime)} />}
          {v('showStartTime') && <PDFRow label="Show Start" value={formatTime(data.showStartTime)} />}
          
          {v('setTimes') && data.setTimes.length > 0 && data.setTimes.some(s => s.time || s.description) && (
            <View style={{ marginTop: 10, marginBottom: 10 }}>
              <Text style={styles.fullWidthLabel}>SET TIMES</Text>
              {data.setTimes.filter(s => s.time || s.description).map((set, idx) => (
                <View key={idx} style={styles.scheduleItem}>
                  <Text style={styles.scheduleTime}>{formatTime(set.time)}</Text>
                  <Text style={styles.scheduleDesc}>{set.description}</Text>
                </View>
              ))}
            </View>
          )}
          
          {v('curfew') && data.curfew && (
            <View style={[styles.row, styles.curfewHighlight]}>
              <Text style={styles.label}>CURFEW</Text>
              <Text style={[styles.value, { fontFamily: 'Helvetica-Bold' }]}>
                {formatTime(data.curfew)} (NON-NEGOTIABLE)
              </Text>
            </View>
          )}
          {v('loadOutTime') && <PDFRow label="Load-Out" value={formatTime(data.loadOutTime)} />}
        </PDFSection>

        {/* Section 3: Personnel & Contacts */}
        <PDFSection title="PERSONNEL & CONTACTS">
          {v('bandMembers') && data.bandMembers.some(m => m.name) && (
            <View style={{ marginBottom: 10 }}>
              <Text style={styles.fullWidthLabel}>BAND MEMBERS</Text>
              {data.bandMembers.filter(m => m.name).map((member, idx) => (
                <Text key={idx} style={{ marginBottom: 2 }}>
                  • {member.name}{member.role ? ` - ${member.role}` : ''}
                </Text>
              ))}
            </View>
          )}
          
          <View style={styles.twoColumn}>
            <View style={styles.column}>
              <Text style={styles.fullWidthLabel}>YOUR TEAM</Text>
              {v('tourManager') && <PDFContact {...data.tourManager} />}
              {v('productionManager') && <PDFContact {...data.productionManager} />}
              {v('keyCrew') && data.keyCrew.filter(c => c.name).map((crew, idx) => (
                <PDFContact key={idx} {...crew} />
              ))}
            </View>
            <View style={styles.column}>
              <Text style={styles.fullWidthLabel}>VENUE CONTACTS</Text>
              {v('venueProductionManager') && <PDFContact {...data.venueProductionManager} />}
              {v('venueStageManager') && <PDFContact {...data.venueStageManager} />}
              {v('venueSound') && <PDFContact {...data.venueSound} />}
              {v('venueHospitality') && <PDFContact {...data.venueHospitality} />}
            </View>
          </View>
          
          {v('localContact') && data.localContact.name && (
            <View style={{ marginTop: 10 }}>
              <Text style={styles.fullWidthLabel}>LOCAL CONTACT</Text>
              <PDFContact {...data.localContact} />
            </View>
          )}
        </PDFSection>

        {/* Section 4: Travel & Logistics */}
        <PDFSection title="TRAVEL & LOGISTICS">
          {v('hotel') && (data.hotelName || data.hotelAddress) && (
            <View style={styles.contactCard}>
              <Text style={styles.contactName}>🏨 {data.hotelName}</Text>
              {data.hotelAddress && <Text style={styles.contactRole}>{data.hotelAddress}</Text>}
              {data.hotelPhone && <Text style={styles.contactPhone}>📞 {data.hotelPhone}</Text>}
              {data.hotelConfirmation && (
                <Text style={{ fontSize: 9, marginTop: 4 }}>Confirmation: {data.hotelConfirmation}</Text>
              )}
              {(data.hotelCheckIn || data.hotelCheckOut) && (
                <Text style={{ fontSize: 9 }}>
                  Check-in: {formatTime(data.hotelCheckIn)} | Check-out: {formatTime(data.hotelCheckOut)}
                </Text>
              )}
            </View>
          )}
          
          {v('busParking') && <PDFFullWidth label="Bus/Truck Parking" value={data.busParking} />}
          {v('busCallTime') && <PDFRow label="Bus Call" value={formatTime(data.busCallTime)} />}
          
          {v('rentalVehicle') && (data.rentalVehicle || data.rentalPlate) && (
            <View style={{ marginTop: 8 }}>
              <PDFRow label="Rental Vehicle" value={data.rentalVehicle} />
              <PDFRow label="License Plate" value={data.rentalPlate} />
              {data.parkingInstructions && (
                <PDFFullWidth label="Parking Instructions" value={data.parkingInstructions} />
              )}
            </View>
          )}
          
          {v('merchandise') && (data.merchContact || data.merchLocation) && (
            <View style={{ marginTop: 8 }}>
              <Text style={styles.fullWidthLabel}>MERCHANDISE</Text>
              <PDFRow label="Contact" value={data.merchContact} />
              <PDFRow label="Location" value={data.merchLocation} />
              <PDFRow label="Settlement" value={data.merchSettlement} />
            </View>
          )}
        </PDFSection>

        {/* Section 5: Hospitality & Payment */}
        <PDFSection title="HOSPITALITY & PAYMENT">
          {v('catering') && <PDFFullWidth label="Catering/Meals" value={data.cateringDetails} />}
          {v('rider') && <PDFFullWidth label="Rider (Dressing Room)" value={data.riderNotes} />}
          
          {v('guestList') && (data.guestListCount || data.guestListProcedure) && (
            <View style={styles.row}>
              <Text style={styles.label}>Guest List</Text>
              <Text style={styles.value}>
                {data.guestListCount}{data.guestListProcedure ? ` - ${data.guestListProcedure}` : ''}
              </Text>
            </View>
          )}
          
          {v('compTickets') && <PDFRow label="Comp Tickets" value={data.compTickets} />}
          {v('settlement') && <PDFFullWidth label="Settlement" value={data.settlementDetails} />}
        </PDFSection>

        {/* Section 6: Notes & Special Instructions */}
        <PDFSection title="NOTES & SPECIAL INSTRUCTIONS">
          {v('venueNotes') && <PDFFullWidth label="Venue Notes" value={data.venueNotes} />}
          
          {v('wifi') && (data.wifiNetwork || data.wifiPassword) && (
            <View style={styles.row}>
              <Text style={styles.label}>WiFi</Text>
              <Text style={styles.value}>
                Network: {data.wifiNetwork || 'N/A'} | Password: {data.wifiPassword || 'N/A'}
              </Text>
            </View>
          )}
          
          {v('importantReminders') && (
            <PDFFullWidth label="Important Reminders" value={data.importantReminders} />
          )}
          {v('additionalNotes') && (
            <PDFFullWidth label="Additional Notes" value={data.additionalNotes} />
          )}
          
          {v('emergency') && (data.emergencyHospital || data.emergencyAddress) && (
            <View style={styles.emergencyBox}>
              <Text style={styles.emergencyTitle}>🏥 EMERGENCY - Nearest Hospital</Text>
              <Text>{data.emergencyHospital}</Text>
              <Text style={{ fontSize: 9 }}>{data.emergencyAddress}</Text>
              {data.emergencyPhone && (
                <Text style={{ fontSize: 9, marginTop: 2 }}>📞 {data.emergencyPhone}</Text>
              )}
            </View>
          )}
        </PDFSection>

        {/* Footer */}
        <Text style={styles.footer}>
          Generated by MORE CALL SHEET • {new Date().toLocaleDateString()}
        </Text>
      </Page>
    </Document>
  );
}
```

**Acceptance Criteria**:
- [ ] PDF renders all sections
- [ ] Visibility toggles respected
- [ ] Empty fields hidden
- [ ] Google Maps links work
- [ ] Formatting matches design

✅ TASK 18 COMPLETE → CLEAR CONTEXT → PROCEED TO TASK 19

---

### PHASE 5: MAIN APPLICATION

---

#### TASK 19: Create Main App Component

**Objective**: Assemble the complete application.

**File: src/App.tsx**
```typescript
import React, { useState } from 'react';
import { pdf } from '@react-pdf/renderer';
import { FileDown, RotateCcw, Eye } from 'lucide-react';

import { Header } from './components/ui/Header';
import { Button } from './components/ui/Button';
import { ShowIdentification } from './components/sections/ShowIdentification';
import { ScheduleTimings } from './components/sections/ScheduleTimings';
import { PersonnelContacts } from './components/sections/PersonnelContacts';
import { TravelLogistics } from './components/sections/TravelLogistics';
import { HospitalityPayment } from './components/sections/HospitalityPayment';
import { NotesInstructions } from './components/sections/NotesInstructions';
import { CallSheetPDF } from './components/pdf/PDFDocument';

import { useFormData } from './hooks/useFormData';
import { useFieldVisibility } from './hooks/useFieldVisibility';
import { generateFileName } from './utils/generateFileName';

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
  } = useFormData();

  const {
    visibility,
    toggleField,
    resetVisibility,
  } = useFieldVisibility();

  const handleGeneratePDF = async () => {
    setIsGenerating(true);
    try {
      const blob = await pdf(
        <CallSheetPDF data={formData} visibility={visibility} />
      ).toBlob();
      
      const url = URL.createObjectURL(blob);
      const filename = generateFileName(formData.showName, formData.eventDate);
      
      // Create download link
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Cleanup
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
      const blob = await pdf(
        <CallSheetPDF data={formData} visibility={visibility} />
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

  return (
    <div className="min-h-screen bg-callsheet-bg">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 py-8">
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
              className="text-red-600 border-red-300 hover:bg-red-50"
            >
              <RotateCcw className="w-5 h-5 mr-2" />
              Reset Form
            </Button>
          </div>
        </div>

        {/* Info Banner */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <p className="text-sm text-blue-800">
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
    </div>
  );
}

export default App;
```

**Acceptance Criteria**:
- [ ] All sections render
- [ ] PDF download works
- [ ] Preview modal works
- [ ] Reset form works
- [ ] Sticky header with actions

✅ TASK 19 COMPLETE → CLEAR CONTEXT → PROCEED TO TASK 20

---

#### TASK 20: Create Entry Point and Config Files

**Objective**: Set up main entry point and configuration.

**File: src/main.tsx**
```typescript
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

**File: index.html**
```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.ico" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="Professional call sheet generator for bands, tours, and live events" />
    <title>MORE CALL SHEET - Professional Call Sheet Generator</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

**File: vite.config.ts**
```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
```

**File: tsconfig.json**
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

**File: tsconfig.node.json**
```json
{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true
  },
  "include": ["vite.config.ts"]
}
```

**File: vercel.json**
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [
    { "source": "/(.*)", "destination": "/" }
  ]
}
```

**File: .gitignore**
```
# Dependencies
node_modules
.pnp
.pnp.js

# Build
dist
dist-ssr
*.local

# Editor
.vscode/*
!.vscode/extensions.json
.idea
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?

# OS
.DS_Store
Thumbs.db

# Environment
.env
.env.local
.env.*.local

# Logs
npm-debug.log*
yarn-debug.log*
yarn-error.log*
```

**Acceptance Criteria**:
- [ ] `npm run dev` works
- [ ] `npm run build` creates dist folder
- [ ] No TypeScript errors
- [ ] Vercel deployment config ready

✅ TASK 20 COMPLETE → CLEAR CONTEXT → PROCEED TO TASK 21

---

### PHASE 6: TESTING & DEPLOYMENT

---

#### TASK 21: Final Testing & Fixes

**Objective**: Test complete application and fix any issues.

**Testing Checklist**:

1. **Run Development Server**
   ```bash
   npm run dev
   ```
   - [ ] App loads without errors
   - [ ] All 6 sections visible

2. **Test Form Inputs**
   - [ ] Text inputs work
   - [ ] Date picker opens and selects date
   - [ ] Time inputs work
   - [ ] Textareas work

3. **Test Dynamic Lists**
   - [ ] Add/remove band members
   - [ ] Add/remove crew members
   - [ ] Add/remove set times

4. **Test Map**
   - [ ] Enter address
   - [ ] Map preview loads
   - [ ] Google Maps link works

5. **Test Visibility Toggles**
   - [ ] Uncheck a field
   - [ ] Field becomes grayed out
   - [ ] PDF excludes unchecked fields

6. **Test PDF Generation**
   - [ ] Click "Download PDF"
   - [ ] PDF downloads with correct filename
   - [ ] PDF contains all checked fields
   - [ ] PDF formatting looks professional

7. **Test Preview**
   - [ ] Click "Preview"
   - [ ] Modal opens with PDF
   - [ ] Can download from preview

8. **Test Reset**
   - [ ] Click "Reset Form"
   - [ ] Confirm dialog appears
   - [ ] All fields cleared

9. **Build Test**
   ```bash
   npm run build
   ```
   - [ ] Build completes without errors
   - [ ] dist folder created

**If any test fails**: Document the issue, identify the file/component, and fix it.

✅ TASK 21 COMPLETE → CLEAR CONTEXT → PROCEED TO TASK 22

---

#### TASK 22: GitHub Setup & Deployment

**Objective**: Initialize Git, push to GitHub, deploy to Vercel.

**Steps**:

1. **Initialize Git**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: MORE CALL SHEET v1.0"
   ```

2. **Create GitHub Repository**
   - Go to github.com
   - Create new repository: `more-call-sheet`
   - Do NOT initialize with README

3. **Push to GitHub**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/more-call-sheet.git
   git branch -M main
   git push -u origin main
   ```

4. **Deploy to Vercel**
   - Go to vercel.com
   - Import GitHub repository
   - Framework: Vite
   - Build command: `npm run build`
   - Output directory: `dist`
   - Deploy

5. **Test Deployment**
   - [ ] Site loads on Vercel URL
   - [ ] All features work in production

**Acceptance Criteria**:
- [ ] Code on GitHub
- [ ] Site live on Vercel
- [ ] All features working

✅ TASK 22 COMPLETE → ALL TASKS COMPLETE

---

## QA VERIFICATION CHECKLIST

After all tasks complete, a verification agent should check:

### Code Quality
- [ ] No TypeScript errors (`npm run build` succeeds)
- [ ] No console errors in browser
- [ ] All imports resolve correctly
- [ ] No unused variables/imports

### Functionality
- [ ] All 6 form sections work
- [ ] Date picker calendar popup works
- [ ] Map loads with OpenStreetMap
- [ ] Google Maps link opens correctly
- [ ] All dynamic lists (add/remove) work
- [ ] Field visibility toggles work
- [ ] Grayed out fields visually distinct
- [ ] PDF generates with correct filename format
- [ ] PDF excludes unchecked fields
- [ ] PDF preview modal works
- [ ] Reset form clears everything
- [ ] Mobile responsive layout

### PDF Output
- [ ] Header shows event name, date, venue
- [ ] All sections properly formatted
- [ ] Contact cards display correctly
- [ ] Times formatted in 12-hour format
- [ ] Emergency section highlighted
- [ ] Google Maps links clickable
- [ ] Footer shows generation date

### Deployment
- [ ] GitHub repository accessible
- [ ] Vercel deployment successful
- [ ] Production site fully functional

---

## EXPORT FOR INFOMANIAK

To deploy on Infomaniak:

1. Run `npm run build`
2. Upload contents of `dist` folder to Infomaniak
3. Configure Infomaniak to serve `index.html` for all routes
4. Site is now live

---

## END OF CLAUDE.md

**Total Tasks**: 22
**Estimated Completion**: 4-6 hours with task isolation

Remember: Complete ONE task, confirm completion, CLEAR CONTEXT, then proceed to next task.
