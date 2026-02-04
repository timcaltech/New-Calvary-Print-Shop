# Print Shop Management System - Design Guidelines

## Design Approach
**Selected System**: Material Design 3 (Material You principles)
**Rationale**: Content-rich application requiring strong visual feedback for status changes, clear hierarchy for dual user roles (customers/employees), and accessible components for church community users of varying technical abilities.

## Core Design Principles
1. **Role-Based Clarity**: Distinct visual treatment between customer and employee interfaces while maintaining consistent design language
2. **Status Visibility**: Clear, immediate feedback for order progression through workflow states
3. **Professional Warmth**: Church-appropriate aesthetic that's welcoming yet businesslike
4. **Accessibility First**: High contrast, readable typography, clear interactive states for community users

## Typography System
**Font Families** (via Google Fonts CDN):
- Primary: Inter (400, 500, 600, 700) - UI text, forms, tables
- Display: Poppins (600, 700) - Headings, section titles

**Hierarchy**:
- Page Titles: text-4xl md:text-5xl font-bold (Poppins)
- Section Headers: text-2xl md:text-3xl font-semibold (Poppins)
- Card Titles: text-xl font-semibold (Inter)
- Body Text: text-base font-normal (Inter)
- Labels/Meta: text-sm font-medium (Inter)
- Captions: text-xs (Inter)

## Layout System
**Spacing Primitives**: Tailwind units of 2, 4, 6, and 8
- Component padding: p-4 or p-6
- Section spacing: py-8 md:py-12
- Card gaps: gap-4 or gap-6
- Form field spacing: space-y-4

**Grid Structure**:
- Dashboard layouts: 12-column grid (grid-cols-12)
- Order cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Employee order list: Single column with full-width cards
- Max container width: max-w-7xl mx-auto

## Component Library

### Navigation
**Main Navigation** (Authenticated Users):
- Shadcn Sidebar with collapsible support
- Logo and brand name at top of sidebar
- Customer nav: Dashboard, New Order, My Orders
- Employee nav: Dashboard, All Orders, Customers
- User profile dropdown at bottom of sidebar with role badge
- Breadcrumb header with page title and theme toggle
- Mobile: Collapsible sidebar with trigger button

### Authentication Pages
**Sign In / Register Layout**:
- Centered card design (max-w-md)
- Church name/logo prominently displayed
- Form fields with clear labels above inputs
- Primary CTA buttons full-width
- "Forgot password?" and role-based sign-up links
- Subtle background pattern or gradient

### Dashboard Components

**Customer Dashboard**:
- Welcome header with user name
- Quick action card: "Create New Print Job" (elevated, prominent)
- Recent orders grid (3 columns on desktop)
- Order status overview cards with counts

**Employee Dashboard**:
- Statistics cards row: Total Orders, In Processing, Completed Today, Pending (4-column grid)
- Recent orders table with inline status updates
- Quick filters: All, Pending, Processing, Complete

### Order Management

**Create Print Job Form**:
- Multi-step form with progress indicator
- Steps: Job Details → Specifications → Review
- Clear section divisions with consistent spacing
- Real-time validation feedback
- Sticky "Next/Submit" button on mobile

**Order Cards** (Customer View):
- Card elevation with hover state
- Order number (prominent), creation date, deadline
- Status badge (pill shape) with color-coded states
- Job details summary (type, quantity)
- Expandable details section
- Action button based on status

**Order Table** (Employee View):
- Full-width responsive table
- Columns: Order #, Customer, Type, Quantity, Deadline, Status, Actions
- Sortable headers
- Status dropdown for inline updates
- Row highlight on hover
- Sticky header on scroll

### Status System
**Visual Treatment** (pill badges):
- Pending: Outlined style
- Processing: Filled style  
- Complete: Filled style with checkmark icon
- Each status has distinct visual weight

### Forms & Inputs
- Floating labels or top-aligned labels (consistent throughout)
- Input fields: border with focus ring treatment
- Required field indicators: asterisk in label
- Helper text below fields
- Dropdowns: Material-style select with chevron icon
- Text areas: Resizable with minimum height
- File upload: Drag-and-drop zone with browse button

### Notification System
- Toast notifications: Top-right position
- Success/info/warning/error states
- Auto-dismiss with manual close option
- Icon + message + optional action button

### Modals & Dialogs
- Backdrop overlay (backdrop-blur-sm)
- Centered modal with max-width constraints
- Clear header with close button
- Action buttons: Primary right-aligned, Cancel left
- Confirmation dialogs for status changes

## Images

**Hero Section**: Landing/welcome page features medium-height hero (60vh) with church print shop environment photo showing printing equipment or finished materials in professional setting. Overlay with semi-transparent backdrop for text readability.

**Empty States**: Illustrated empty state graphics for "No orders yet" and "All caught up!" scenarios

**User Avatars**: Placeholder circles with initials for user profiles in navigation menu

## Accessibility Requirements
- Minimum touch target: 44x44px for all interactive elements
- ARIA labels on all icon buttons
- Keyboard navigation support throughout
- Focus indicators on all interactive elements
- Screen reader announcements for status changes
- High contrast maintained in status badges
- Form validation messages announced to screen readers

## Animations
**Minimal, Purposeful Motion**:
- Page transitions: Subtle fade (150ms)
- Status badge changes: Brief scale pulse animation (200ms)
- Card hover: Slight elevation lift (150ms ease-out)
- Toast notifications: Slide-in from top-right (250ms)
- NO scroll animations, parallax, or decorative motion