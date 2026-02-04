# Calvary Print Shop

## Overview

A print shop management system for Calvary Community Church that enables customers to submit print requests, track order status, and receive notifications when jobs are ready. Employees can manage orders, update statuses, and view customer information. The system supports three user roles: customer, employee, and admin.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side routing)
- **State Management**: TanStack React Query for server state caching and synchronization
- **UI Components**: Shadcn/ui component library with Radix UI primitives
- **Styling**: Tailwind CSS with CSS custom properties for theming (light/dark mode support)
- **Form Handling**: React Hook Form with Zod validation
- **Build Tool**: Vite with path aliases (@/ for client, @shared/ for shared code)

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript with ES modules
- **API Design**: RESTful JSON API with /api prefix
- **Authentication**: Replit Auth integration with OpenID Connect
- **Session Management**: express-session with PostgreSQL-backed session store (connect-pg-simple)

### Data Storage
- **Database**: PostgreSQL via Drizzle ORM
- **Schema Location**: shared/schema.ts (shared between client and server)
- **Migrations**: Drizzle Kit with migrations stored in /migrations directory
- **Key Tables**: users, sessions (auth), user_profiles, print_jobs, job_types, status_history, notifications
- **Object Storage**: Replit Object Storage for file attachments (up to 10 files per order, 50MB max per file)

### File Upload System
- **Storage**: Replit Object Storage with presigned URL upload flow
- **Allowed Types**: JPG, PNG, PDF, and vector files (SVG, EPS, AI)
- **Size Limit**: 50MB per file, 10 files maximum per order
- **Security**: All upload/download routes require authentication (isAuthenticated middleware)
- **Storage Format**: File metadata stored as JSON strings in text[] column (fileAttachments in print_jobs)
- **Routes**: 
  - POST /api/uploads/request-url - Get presigned URL for upload (authenticated)
  - GET /objects/:objectPath - Download files (authenticated)

### Authentication & Authorization
- **Provider**: Custom email/password authentication with Passport.js LocalStrategy
- **Session Storage**: PostgreSQL sessions table
- **Role System**: Three roles (customer, employee, admin) stored in user_profiles table
- **Account Approval System**:
  - Users with church emails (@calvarywestlake.org, @calvarycc.org) are auto-approved
  - Users with non-church emails require admin approval before using the system
  - Pending users see a "pending approval" message and cannot create orders
  - Admins see a banner on their dashboard showing pending account requests
  - Admins can approve or reject account requests
- **Admin Auto-Assignment**: Users with specific emails are automatically assigned admin role
- **Route Protection**: isAuthenticated middleware for protected API endpoints
- **Password Reset**: Email-based password reset with token expiration (via Resend)

### Application Structure
```
client/           # React frontend
  src/
    components/   # Reusable UI components
    pages/        # Route page components
    hooks/        # Custom React hooks
    lib/          # Utilities and query client
server/           # Express backend
  routes.ts       # API route definitions
  storage.ts      # Database access layer
  db.ts           # Database connection
  replit_integrations/auth/  # Auth implementation
shared/           # Shared code (schema, types)
```

### Design System
- Material Design 3 principles with church-appropriate warmth
- Typography: Inter (UI text), Poppins (headings) via Google Fonts
- Color theming with CSS custom properties supporting light/dark modes
- Status-based color coding for order states (pending, processing, complete)

## External Dependencies

### Database
- **PostgreSQL**: Primary database accessed via DATABASE_URL environment variable
- **Drizzle ORM**: Type-safe database queries and schema management

### Authentication
- **Replit Auth**: OpenID Connect provider (ISSUER_URL, REPL_ID environment variables)
- **SESSION_SECRET**: Required environment variable for session encryption

### Third-Party Services
- **Google Fonts CDN**: Inter and Poppins font families

### Key NPM Packages
- @tanstack/react-query: Server state management
- drizzle-orm, drizzle-zod: Database ORM and validation
- express-session, connect-pg-simple: Session management
- passport, openid-client: Authentication
- date-fns: Date formatting
- zod: Schema validation