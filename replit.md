# Digital Restaurant Menu - Static Web App

## Overview

This is a fully static, mobile-first digital restaurant menu application built with React, Vite, and Tailwind CSS. The application allows customers to browse menu categories, select items, and place orders that are sent directly to an external owner dashboard API. No backend server is required - all functionality runs client-side with orders transmitted via fetch() to a configurable external endpoint.

The app features a premium UI with glassmorphism effects, smooth animations, persistent cart storage using localStorage, and real-time toast notifications for user feedback. It's optimized for mobile devices while maintaining an excellent desktop experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and dev server for optimal performance
- Wouter for lightweight client-side routing
- TanStack React Query for server state management
- React Hook Form with Zod for form validation

**Component Architecture:**
- Shadcn/ui component library providing a comprehensive set of accessible, customizable UI primitives built on Radix UI
- Custom components for domain-specific features (FloatingOrderButton, OrderModal, SuccessScreen, Header)
- Context-based state management for cart functionality (CartProvider)
- Page-based routing with HomePage and CategoryPage

**State Management:**
- Cart state managed through React Context API (CartContext)
- LocalStorage for cart persistence across sessions
- Form state handled by React Hook Form
- No global state management library required due to simple state needs

**Styling System:**
- Tailwind CSS with custom configuration for design tokens
- CSS variables for theme colors supporting light/dark modes
- Custom spacing system based on 2, 4, 6, 8 units
- Google Fonts integration (Inter for UI, Playfair Display for display text)
- Glassmorphism and elevation effects using custom CSS utilities

### Configuration Management

**Static Configuration:**
- `client/src/config.ts` contains all customizable settings:
  - OWNER_API_URL: External endpoint for order submission
  - OWNER_API_KEY: Authentication key for API requests
  - RESTAURANT_NAME: Display name
  - LOGO_URL: Optional logo image path

**Menu Data:**
- `client/src/data/menu.ts` defines the menu structure
- Record-based organization with category keys (Sabji, Roti, Beverages, Desserts)
- Each MenuItem includes: id, name, price, optional description and image
- Easily extensible for adding new categories or items

### Build and Deployment

**Development:**
- Vite dev server with HMR (Hot Module Replacement)
- TypeScript type checking
- Replit-specific plugins for development experience

**Production Build:**
- Frontend: Vite builds optimized static assets to `dist/public`
- Backend: esbuild bundles Express server (though not required for static deployment)
- Can be deployed to any static hosting service (Netlify, Vercel, GitHub Pages)

**Server (Optional):**
- Express server included for development but not required for production
- Serves the static frontend and could be extended for additional API routes
- Uses Vite middleware in development mode

## External Dependencies

### Third-Party UI Libraries

**Radix UI Primitives:**
- Comprehensive set of unstyled, accessible components (@radix-ui/react-*)
- Includes: accordion, alert-dialog, checkbox, dialog, dropdown-menu, form controls, navigation, popover, scroll-area, select, slider, switch, tabs, toast, tooltip
- Provides accessibility features out of the box

**Supporting Libraries:**
- class-variance-authority: Type-safe component variants
- clsx & tailwind-merge: Conditional class name utilities
- cmdk: Command palette component
- lucide-react & @heroicons/react: Icon libraries
- react-hot-toast: Toast notification system
- react-day-picker: Date picker component
- vaul: Drawer component
- embla-carousel-react: Carousel functionality
- input-otp: OTP input component

### Validation and Forms

- Zod: Schema validation library
- React Hook Form: Form state management
- @hookform/resolvers: Integrates Zod with React Hook Form
- drizzle-zod: Generates Zod schemas from Drizzle ORM schemas

### Database Layer (Configured but Optional)

**Note:** The application is fully static and doesn't require a database. However, the repository includes database configuration that could be utilized for future enhancements:

- Drizzle ORM with PostgreSQL dialect
- @neondatabase/serverless for Neon PostgreSQL connectivity
- Connection via DATABASE_URL environment variable
- Schema defined in `shared/schema.ts` (currently includes a basic users table)
- Migrations output to `./migrations` directory

### Development Tools

- TypeScript for type safety
- ESBuild for backend bundling
- PostCSS with Autoprefixer
- Replit-specific plugins for enhanced development experience

### External API Integration

**Order Submission:**
- Orders sent via fetch() POST request to OWNER_API_URL
- Authorization header with Bearer token using OWNER_API_KEY
- Payload structure:
  ```typescript
  {
    table_no: string
    customer_name: string
    items: Array<{ name: string, qty: number, price: number }>
    total: number
    notes?: string
  }
  ```
- Error handling with user-friendly toast notifications
- Success confirmation screen after successful submission

### Browser Storage

- localStorage for cart persistence
- Keys: "restaurant-menu-cart"
- Cart data includes items with quantities
- Automatically synced on cart state changes