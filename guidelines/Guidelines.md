# Bassein & Satellite Asset Design System

## Aesthetic Stance
**Swiss / Corporate Professional** — Clean, grid-based layout with precise alignment and functional clarity. Inspired by institutional design systems that prioritize information hierarchy and usability.

## Typography
- **Primary**: Inter (neo-grotesque sans-serif)
- **Weights**: 400 (regular), 500 (medium), 600 (semibold), 700 (bold)
- Clean, professional typeface suitable for corporate dashboards and asset management interfaces

## Color Palette

### Light Theme
- **Background**: `#f8f9fa` — Light neutral canvas
- **Foreground**: `#1a1a1a` — Primary text
- **Card**: `#ffffff` — Surface containers
- **Primary**: `#0066cc` — Interactive elements, links
- **Border**: `#dee2e6` — Subtle dividers
- **Muted**: `#6c757d` — Secondary text

## Layout Guidelines
- Maximum content width: 1280px (7xl)
- Grid system: 12-column responsive grid
- Spacing: Consistent 1.5rem (24px) gaps between major sections
- Navigation height: 64px fixed
- Announcement bar: 40px fixed
- Use flexbox and grid for layouts, avoid absolute positioning unless necessary

## Components

### Navigation
- Fixed top navigation with logo, brand name, and menu items
- Dropdown menus for hierarchical navigation
- Hover states with subtle background change
- Login button with primary accent
- All dropdowns should close when clicking outside

### Announcement Bar
- Scrolling marquee with corporate announcements
- Primary color background for visibility
- 30s animation cycle for continuous scroll

### Content Cards
- White background with subtle border
- Minimal border radius (0.25rem)
- Padding: 1.5rem (24px)
- Subtle shadow on interactive elements only

### Image Slider
- Auto-advancing carousel (4s intervals)
- Dot navigation indicators at bottom
- Smooth opacity transitions between slides
- Manual slide selection via dots
- Always include descriptive alt text

## Visual Craft
- Border radius: 0.25rem (minimal rounding)
- Shadows: Subtle on navigation only
- Transitions: 200ms for interactive states
- Focus rings: Primary color outline
- Hover states: Muted background on interactive elements
- Always maintain adequate color contrast for accessibility
