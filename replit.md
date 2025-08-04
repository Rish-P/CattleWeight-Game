# Overview

This is a cattle weight assessment application that gamifies livestock weight estimation. The application allows users to view cattle images and estimate their weights, creating a game-like experience for agricultural education or training purposes. The system tracks user assessments and provides analytics through a dashboard interface.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React with TypeScript**: Modern component-based frontend using React 18 with TypeScript for type safety
- **Wouter Router**: Lightweight client-side routing with two main routes: game interface and analytics dashboard
- **shadcn/ui Design System**: Comprehensive UI component library with Radix UI primitives and Tailwind CSS styling
- **TanStack Query**: Server state management for efficient API calls, caching, and background updates
- **Vite Build System**: Fast development server and optimized production builds with hot module replacement

## Backend Architecture
- **Express.js Server**: RESTful API server with middleware for JSON parsing, request logging, and error handling
- **In-Memory Storage**: Simple storage implementation using Maps for development, designed to be easily replaceable with database persistence
- **Type-Safe APIs**: Shared TypeScript schemas between frontend and backend using Zod validation

## Data Storage Solutions
- **Current**: In-memory storage with sample data initialization for rapid development
- **Prepared for Database**: Drizzle ORM configuration ready for PostgreSQL with schema definitions and migration support
- **Database Schema**: Two main entities - cattle (breed, sex, age, weight, image) and assessments (user weight estimates with timestamps)

## Authentication and Authorization
- **None Currently Implemented**: The application is designed as an open assessment tool without user authentication
- **Session Ready**: Express session middleware configured for future user management implementation

## External Service Integrations
- **Image Hosting**: Uses Unsplash for high-quality cattle images via direct URLs
- **Database Ready**: Neon Database serverless PostgreSQL configured but not actively used
- **Development Tools**: Replit-specific development plugins for enhanced coding experience in the Replit environment

## Key Design Patterns
- **Repository Pattern**: Storage interface allows easy swapping between in-memory and database implementations
- **Shared Schema**: Common TypeScript types and validation schemas prevent frontend/backend drift
- **Component Composition**: Modular React components with clear separation of concerns
- **Progressive Enhancement**: Core functionality works without JavaScript, enhanced with interactive features