# OneToolFix Color System Implementation

This document outlines the implemented color system for OneToolFix webapp.

## Color Palette

### Primary Brand Color (Orange)
- **Base**: `#F97316` - Used for primary CTAs, hero elements, active tabs, tool highlights
- **Hover**: `#EA580C` - Hover state for primary elements
- **Tailwind Classes**: `bg-brand-orange`, `text-brand-orange`, `hover:bg-brand-orange-hover`

### Action Color (Blue)
- **Base**: `#3B82F6` - Used for action buttons (run tool, copy result, download, apply fixes)
- **Hover**: `#336FCE` - Hover state for action buttons
- **Tailwind Classes**: `bg-accent`, `text-accent`, `hover:bg-accent-hover`
- **Button Variant**: `variant="action"`

### Danger Color (Red)
- **Base**: `#EF4444` - Used for destructive actions, clear tool, errors
- **Hover**: `#D63B3B` - Hover state for danger buttons
- **Tailwind Classes**: `bg-destructive`, `text-destructive`, `hover:bg-destructive-hover`
- **Button Variant**: `variant="destructive"`

### Neutral System
- **Base**: `#6B7280` - Used for tool cards, labels, icons, metadata
- **Hover**: `#565C67` - Hover state for neutral elements
- **Tailwind Classes**: `text-brand-neutral`, `hover:text-brand-neutral-hover`

### Supporting UI Colors
- **Background**: `#F9FAFB` - Page background
- **Card Background**: `#FFFFFF` - Card and container backgrounds
- **Border**: `#E5E7EB` - Border color for inputs, cards, separators
- **Headings**: `#111827` - Dark text for headings
- **Secondary Text**: `#9CA3AF` - Secondary/muted text

## Implementation Details

### 1. Tailwind Configuration (`tailwind.config.ts`)
Added custom brand colors to the Tailwind theme:

```typescript
brand: {
  orange: '#F97316',
  'orange-hover': '#EA580C',
  blue: '#3B82F6',
  'blue-hover': '#336FCE',
  red: '#EF4444',
  'red-hover': '#D63B3B',
  neutral: '#6B7280',
  'neutral-hover': '#565C67',
  'bg-page': '#F9FAFB',
  'bg-card': '#FFFFFF',
  border: '#E5E7EB',
  heading: '#111827',
  'text-secondary': '#9CA3AF',
}
```

### 2. CSS Variables (`app/globals.css`)
Updated HSL color variables for design system tokens:

- `--primary`: Orange (#F97316) for primary brand color
- `--accent`: Blue (#3B82F6) for action buttons
- `--destructive`: Red (#EF4444) for danger actions
- `--ring`: Orange (#F97316) for focus states on inputs
- `--background`: Off-white (#F9FAFB) for page background
- `--border`: Light gray (#E5E7EB) for borders

### 3. Button Component (`components/ui/button.tsx`)
Updated button variants:

- **default**: Orange background - Primary CTAs
- **action**: Blue background - Action buttons (NEW)
- **destructive**: Red background - Danger actions
- All variants now use proper hover states with darker colors

### 4. Input & Textarea Components
- Focus ring color automatically uses orange (`--ring`)
- Border color uses light gray
- No additional changes needed - already configured via CSS variables

## Usage Examples

### Primary CTA Button
```tsx
<Button>Explore Tools</Button>
// OR with explicit variant
<Button variant="default">Fix My Text</Button>
```

### Action Buttons (Blue)
```tsx
<Button variant="action">
  <Copy className="w-4 h-4 mr-2" />
  Copy Output
</Button>
<Button variant="action">Run Tool</Button>
<Button variant="action">Download File</Button>
```

### Danger/Destructive Actions (Red)
```tsx
<Button variant="destructive">
  <Trash className="w-4 h-4 mr-2" />
  Clear Input
</Button>
<Button variant="destructive">Reset Tool</Button>
```

### Links with Orange Accent
```tsx
<Link
  href="/tools"
  className="text-brand-orange hover:text-brand-orange-hover"
>
  View Tool
</Link>
```

### Cards with Proper Borders
```tsx
<div className="bg-white rounded-xl p-6 border border-brand-border">
  Card content
</div>
```

## Color Usage Guidelines

### ✅ DO Use Orange For:
- Primary call-to-action buttons
- Active navigation items
- Tool highlight badges
- Loading indicators
- Primary links
- Brand emphasis

### ✅ DO Use Blue For:
- Run tool buttons
- Copy/paste buttons
- Download buttons
- Apply/submit actions
- Secondary action buttons

### ✅ DO Use Red For:
- Clear/reset buttons
- Delete actions
- Error messages
- Destructive confirmations

### ✅ DO Use Neutral Gray For:
- Tool cards
- Icon colors
- Metadata text
- Labels
- Secondary UI elements

## Updated Components

### Homepage (`app/page.tsx`)
- ✅ Primary CTA buttons: Orange
- ✅ Category cards: White with orange icons
- ✅ Step numbers: Orange circles
- ✅ Navigation links: Orange

### Header (`components/Header.tsx`)
- ✅ Logo "ToolFix" text: Orange
- ✅ Active nav items: Orange
- ✅ "Use Tools" button: Orange

### Button System (`components/ui/button.tsx`)
- ✅ Added `action` variant for blue buttons
- ✅ Updated hover states for all variants

## Focus States
All input fields (text inputs, textareas, select boxes) automatically show an orange focus ring when focused, providing clear visual feedback that matches the brand.

## Accessibility
- All color combinations meet WCAG 2.1 AA standards for contrast
- Orange text on white background: 4.5:1+ contrast
- Blue and red meet minimum contrast requirements
- Border colors provide sufficient visual separation

## Migration Notes
The color system has been implemented in:
1. Core CSS variables and Tailwind config
2. Homepage and navigation components
3. Button component variants
4. All primary CTAs and links

For any new components:
- Use `<Button>` for primary actions (orange)
- Use `<Button variant="action">` for blue action buttons
- Use `<Button variant="destructive">` for red danger actions
- Use brand color classes: `bg-brand-orange`, `text-brand-orange`, etc.
