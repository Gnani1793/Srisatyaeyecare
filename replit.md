# Sri Satya Eye Care - Patient Management System

## Overview

This is a full-stack web application for managing patient records at Sri Satya Eye Care clinic. The system provides a comprehensive solution for patient registration, record management, and receipt generation with a modern, responsive interface.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state management
- **UI Components**: Radix UI with shadcn/ui component library
- **Styling**: Tailwind CSS with custom clinic branding
- **Forms**: React Hook Form with Zod validation
- **Build Tool**: Vite for fast development and optimized builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API with JSON responses
- **Authentication**: Simple username/password authentication with localStorage persistence
- **Session Management**: Client-side session storage

### Data Storage Solutions
- **Primary Database**: MongoDB (configured but migrating to PostgreSQL)
- **ORM/Query Builder**: Drizzle ORM with PostgreSQL adapter
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Database Provider**: Neon Database (serverless PostgreSQL)

## Key Components

### Authentication System
- Login-based authentication with username/password
- Client-side session management using localStorage
- Protected routes with authentication guards
- Simple logout functionality

### Patient Management
- **Patient Registration**: Comprehensive form with validation
- **Patient Search**: Multi-criteria search functionality (name, MR number, mobile, gender, diagnosis, date range)
- **Patient Records**: Complete medical record storage including eye power measurements and diagnoses
- **Receipt Generation**: Printable patient receipts with clinic branding

### Dashboard Features
- Real-time statistics (total patients, today's appointments, monthly count)
- Recent patient list
- Common diagnoses overview
- Quick navigation to key functions

### UI/UX Features
- Responsive design for desktop and mobile
- Custom clinic color scheme (green-based palette)
- Loading states and error handling
- Toast notifications for user feedback
- Print-optimized receipt layouts

## Data Flow

1. **Patient Registration Flow**:
   - Form validation using Zod schemas
   - Duplicate MR number checking
   - Database insertion with timestamp
   - Success notification and redirect

2. **Search and Retrieval Flow**:
   - Multi-criteria search with optional filters
   - Real-time query results
   - Pagination support for large datasets

3. **Authentication Flow**:
   - Username/password validation
   - User session creation
   - Protected route access control

## External Dependencies

### Core Dependencies
- **Database**: @neondatabase/serverless for PostgreSQL connection
- **ORM**: drizzle-orm with drizzle-zod for type-safe database operations
- **UI Library**: @radix-ui components for accessible UI primitives
- **Form Handling**: react-hook-form with @hookform/resolvers
- **HTTP Client**: Native fetch API with custom wrapper
- **Validation**: Zod for runtime type checking

### Development Dependencies
- **Build Tools**: Vite, esbuild for production builds
- **Type Checking**: TypeScript with strict configuration
- **Styling**: Tailwind CSS with PostCSS
- **Development Server**: tsx for TypeScript execution

## Deployment Strategy

### Development Environment
- **Local Development**: Vite dev server with HMR
- **Database**: Replit PostgreSQL instance
- **Environment**: NODE_ENV=development

### Production Build
- **Frontend**: Vite build with static asset optimization
- **Backend**: esbuild bundle with external dependencies
- **Deployment Target**: Replit Autoscale
- **Port Configuration**: Internal port 5000, external port 80

### Environment Configuration
- Database connection via DATABASE_URL environment variable
- PostgreSQL 16 module in Replit environment
- Automated build and deployment pipeline

## Changelog
- June 17, 2025. Initial setup

## User Preferences

Preferred communication style: Simple, everyday language.