# KodeAssistent

## Overview

KodeAssistent is a Norwegian-language AI-powered application builder that creates and runs functional applications directly in the browser. Users describe what they want in Norwegian (like "lag en kalkulator" or "skap en AI-assistent") and the system builds and runs the complete application immediately. The system is completely free and unlimited for all users.

## Recent Changes (August 2024)

- **Intelligent Chat System**: Separated conversation mode from app-building mode - AI now has normal conversations unless explicitly asked to build something
- **Smart Request Detection**: System automatically determines if user wants to chat or build an app based on keywords
- **Dual API Architecture**: /api/chat for conversations, /api/code/generate for app building
- **Real-time Chat Interface**: Chat responses shown in conversation format with timestamps
- **Standalone Deployment**: Made system completely independent of Replit with full deployment guides
- **Time Handling Fix**: Improved time-related queries to avoid server timezone issues
- **Enhanced AI Service**: Complete rewrite with intelligent response system, specific Norwegian resource recommendations, and context-aware conversations
- **Advanced Code Generation**: Built comprehensive app templates for calculators, websites, games, and custom applications
- **Full Deployment Suite**: Added Vercel, Railway, Netlify, Docker configurations with health monitoring and automatic scaling
- **Production Ready**: Complete with health checks, error handling, and monitoring systems

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent, accessible components
- **State Management**: TanStack Query (React Query) for server state management and API calls
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod schema validation for type-safe form handling

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API with JSON responses
- **Request Handling**: Express middleware for JSON parsing, URL encoding, and request logging
- **Error Handling**: Centralized error handling middleware with structured error responses

### Data Storage Solutions
- **Database**: PostgreSQL configured through Drizzle ORM
- **Schema Management**: Drizzle Kit for database migrations and schema management
- **Temporary Storage**: In-memory storage implementation (MemStorage) for development/testing
- **Session Storage**: PostgreSQL-based session storage using connect-pg-simple

### Database Schema
- **Code Requests Table**: Stores user queries, programming language preferences, AI responses, and timestamps
- **Schema Validation**: Drizzle-Zod integration for runtime type checking and validation

### Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL storage backend
- **Security**: CORS handling and request validation middleware

## External Dependencies

### Core Technologies
- **Database Provider**: Neon Database (PostgreSQL serverless)
- **AI Service**: OpenAI GPT-4o for code generation and explanations
- **Development Tools**: Replit integration with vite-plugin-cartographer and runtime error handling

### Key Libraries
- **UI Framework**: React 18 with TypeScript support
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Validation**: Zod for schema validation and type safety
- **Date Handling**: date-fns for date manipulation and formatting
- **Styling**: Tailwind CSS with class-variance-authority for component variants
- **Icons**: Lucide React for consistent iconography
- **Carousel**: Embla Carousel for interactive UI components

### Development Environment
- **Build Tool**: Vite with React plugin and TypeScript support
- **Package Manager**: npm with lockfile for dependency management
- **Code Quality**: TypeScript compiler with strict mode enabled
- **Hot Reload**: Vite HMR with Replit development banner integration

### API Integration
- **HTTP Client**: Fetch API with custom request wrapper for consistent error handling
- **Response Caching**: TanStack Query for intelligent caching and background updates
- **Error Boundaries**: React error boundaries with toast notifications for user feedback

The application follows a monorepo structure with shared schemas between client and server, ensuring type safety across the full stack. The architecture prioritizes developer experience with hot reloading, comprehensive error handling, and a robust UI component system.