# Design Document

## Overview

The artisan portfolio website will be built as a modern, performant web application using Next.js 14+ with the App Router, providing both a public portfolio showcase and a secure admin content management system. The architecture emphasizes performance, mobile-first responsive design, GDPR compliance, and maintainable code structure.

## Architecture

### Technology Stack

- **Frontend Framework**: Next.js 16 with App Router and TypeScript
- **Styling**: Tailwind CSS 4 (using the new Next.js integration method)
- **Authentication**: Better Auth for admin session management
- **Database**: PostgreSQL with Prisma ORM
- **Rich Text Editor**: TipTap for WYSIWYG content editing
- **Image Processing**: Sharp for automatic image compression and optimization
- **Email**: Nodemailer or similar for contact form notifications
- **Analytics**: Self-hosted analytics solution (Plausible or similar) with performance monitoring
- **Internationalization**: Next.js i18n with Dutch (default) and French language support
- **Deployment**: Vercel or similar platform with PostgreSQL database

### System Architecture

```mermaid
graph TB
    A[Visitor Browser] --> B[Next.js Frontend]
    C[Admin Browser] --> B
    B --> D[API Routes]
    D --> E[Better Auth]
    D --> F[Prisma ORM]
    F --> G[PostgreSQL Database]
    D --> H[Instagram API]
    D --> I[Email Service]
    D --> J[Image Processing]
    B --> K[Static Assets/CDN]
    
    subgraph "Database Schema"
        G --> L[Projects Table]
        G --> M[Content Pages Table]
        G --> N[Contact Messages Table]
        G --> O[Admin Users Table]
        G --> P[Analytics Table]
    end
```

### Folder Structure

```
src/
├── app/                          # Next.js App Router
│   ├── (public)/                 # Public routes group
│   │   ├── page.tsx              # Homepage
│   │   ├── projects/             # Project gallery
│   │   ├── about/                # About page
│   │   ├── contact/              # Contact page
│   │   └── privacy/              # Privacy policy
│   ├── admin/                    # Admin routes (protected)
│   │   ├── layout.tsx            # Admin layout with auth
│   │   ├── dashboard/            # Admin dashboard
│   │   ├── projects/             # Project management
│   │   ├── content/              # Content management
│   │   ├── messages/             # Contact messages
│   │   └── analytics/            # Analytics dashboard
│   ├── api/                      # API routes
│   │   ├── auth/                 # Better Auth endpoints
│   │   ├── projects/             # Project CRUD
│   │   ├── content/              # Content management
│   │   ├── contact/              # Contact form handling
│   │   ├── instagram/            # Instagram integration
│   │   └── upload/               # Image upload handling
│   ├── globals.css               # Tailwind CSS imports
│   └── layout.tsx                # Root layout
├── components/                   # Reusable components
│   ├── ui/                       # Base UI components
│   ├── forms/                    # Form components
│   ├── gallery/                  # Gallery components
│   ├── admin/                    # Admin-specific components
│   └── layout/                   # Layout components
├── lib/                          # Utility libraries
│   ├── auth.ts                   # Better Auth configuration
│   ├── db.ts                     # Prisma client
│   ├── instagram.ts              # Instagram API integration
│   ├── email.ts                  # Email service
│   ├── image-processing.ts       # Image optimization
│   └── analytics.ts              # Analytics utilities
├── types/                        # TypeScript type definitions
├── locales/                      # Translation files
│   ├── nl.json                   # Dutch translations (default)
│   └── fr.json                   # French translations
└── prisma/                       # Database schema and migrations
    ├── schema.prisma
    └── migrations/
```

## Components and Interfaces

### Core Components

#### Public Components
- **ProjectGallery**: Lazy-loaded grid of project thumbnails with filtering
- **ProjectDetail**: Full project view with image carousel and rich text description
- **InstagramFeed**: Instagram post integration with fallback handling
- **ContactForm**: Validated contact form with GDPR compliance
- **CookieBanner**: GDPR-compliant cookie consent management
- **Navigation**: Mobile-first responsive navigation with language toggle
- **LanguageToggle**: Dutch/French language switcher with preference persistence

#### Admin Components
- **AdminLayout**: Protected layout with authentication checks
- **ProjectEditor**: TipTap-powered rich text editor for project descriptions
- **ImageUploader**: Drag-and-drop image upload with compression preview
- **ContentEditor**: WYSIWYG editor for page content management
- **MessageManager**: Contact message display and management interface
- **AnalyticsDashboard**: Privacy-focused analytics display

### API Interfaces

#### Project Management
```typescript
interface Project {
  id: string
  title: string
  description: string // Rich text JSON
  materials: string[]
  images: ProjectImage[]
  featured: boolean
  createdAt: Date
  updatedAt: Date
}

interface ProjectImage {
  id: string
  url: string
  thumbnailUrl: string
  alt: string
  order: number
}
```

#### Content Management
```typescript
interface ContentPage {
  id: string
  slug: string
  title: Record<string, string> // Multi-language titles
  content: Record<string, string> // Multi-language rich text JSON
  published: boolean
  updatedAt: Date
}

interface ProjectTranslation {
  projectId: string
  language: string
  title: string
  description: string // Rich text JSON
  materials: string[]
}

interface ContactMessage {
  id: string
  name: string
  email: string
  projectType: string
  message: string
  read: boolean
  createdAt: Date
}
```

## Data Models

### Database Schema (Prisma)

```prisma
model Project {
  id           String                @id @default(cuid())
  featured     Boolean               @default(false)
  published    Boolean               @default(true)
  images       ProjectImage[]
  translations ProjectTranslation[]
  createdAt    DateTime              @default(now())
  updatedAt    DateTime              @updatedAt
}

model ProjectTranslation {
  id          String  @id @default(cuid())
  projectId   String
  project     Project @relation(fields: [projectId], references: [id], onDelete: Cascade)
  language    String  // 'nl' or 'fr'
  title       String
  description Json    // TipTap JSON content
  materials   String[]
  
  @@unique([projectId, language])
}

model ProjectImage {
  id           String  @id @default(cuid())
  projectId    String
  project      Project @relation(fields: [projectId], references: [id], onDelete: Cascade)
  originalUrl  String
  thumbnailUrl String
  alt          String
  order        Int     @default(0)
  createdAt    DateTime @default(now())
}

model ContentPage {
  id           String                   @id @default(cuid())
  slug         String                   @unique
  published    Boolean                  @default(true)
  translations ContentPageTranslation[]
  updatedAt    DateTime                 @updatedAt
}

model ContentPageTranslation {
  id          String      @id @default(cuid())
  pageId      String
  page        ContentPage @relation(fields: [pageId], references: [id], onDelete: Cascade)
  language    String      // 'nl' or 'fr'
  title       String
  content     Json        // TipTap JSON content
  
  @@unique([pageId, language])
}

model ContactMessage {
  id          String   @id @default(cuid())
  name        String
  email       String
  projectType String
  message     String
  read        Boolean  @default(false)
  replied     Boolean  @default(false)
  createdAt   DateTime @default(now())
}

model User {
  id        String   @id @default(cuid())
  email     String   @unique
  name      String?
  createdAt DateTime @default(now())
}

model CookieConsent {
  id          String   @id @default(cuid())
  sessionId   String   @unique
  essential   Boolean  @default(true)
  analytics   Boolean  @default(false)
  marketing   Boolean  @default(false)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model UserPreferences {
  id          String   @id @default(cuid())
  sessionId   String   @unique
  language    String   @default("nl") // 'nl' or 'fr'
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}
```

## Error Handling

### Client-Side Error Handling
- **Form Validation**: Real-time validation with clear error messages
- **Image Upload Errors**: File size, format, and upload failure handling
- **Network Errors**: Graceful degradation with retry mechanisms
- **Authentication Errors**: Clear messaging for login failures and session expiry

### Server-Side Error Handling
- **API Error Responses**: Consistent error format with appropriate HTTP status codes
- **Database Errors**: Connection handling and query error recovery
- **External API Failures**: Instagram API fallbacks and rate limit handling
- **File Upload Errors**: Storage and processing error management

### Error Monitoring
- **Logging**: Structured logging for debugging and monitoring
- **Error Boundaries**: React error boundaries for graceful UI error handling
- **Performance Monitoring**: Core Web Vitals tracking and optimization

## Testing Strategy

### Unit Testing
- **Component Testing**: React Testing Library for component behavior
- **API Testing**: Jest for API route testing
- **Utility Testing**: Pure function testing for image processing and validation

### Integration Testing
- **Database Testing**: Prisma client testing with test database
- **Authentication Flow**: Better Auth integration testing
- **Email Service**: Contact form email delivery testing

### End-to-End Testing
- **User Flows**: Playwright for critical user journeys
- **Admin Workflows**: Complete admin functionality testing
- **Performance Testing**: Lighthouse CI for performance regression testing

## Performance Optimizations

### Image Optimization
- **Automatic Compression**: Sharp-based image processing on upload
- **Multiple Formats**: WebP with JPEG fallbacks
- **Responsive Images**: Next.js Image component with srcSet
- **Lazy Loading**: Intersection Observer for below-fold images

### Code Optimization
- **Bundle Splitting**: Dynamic imports for admin components
- **Tree Shaking**: Optimized imports and unused code elimination
- **Caching**: Static generation for public pages, ISR for dynamic content
- **CDN**: Static asset delivery optimization

### Database Optimization
- **Query Optimization**: Efficient Prisma queries with proper indexing
- **Connection Pooling**: Database connection management
- **Caching Layer**: Redis or similar for frequently accessed data

## Security Considerations

### Authentication & Authorization
- **Session Security**: Better Auth with secure session management
- **CSRF Protection**: Built-in Next.js CSRF protection
- **Rate Limiting**: API route protection against abuse
- **Input Validation**: Server-side validation for all user inputs

### Data Protection
- **GDPR Compliance**: Cookie consent and data handling transparency
- **Data Encryption**: Sensitive data encryption at rest
- **Secure Headers**: Security headers for XSS and clickjacking protection
- **File Upload Security**: File type validation and malware scanning

## SEO Optimization

### Technical SEO
- **Meta Tags**: Dynamic meta titles, descriptions, and Open Graph tags for all pages
- **Structured Data**: JSON-LD schema markup for business, projects, and contact information
- **Sitemap**: Automatic XML sitemap generation for all public pages
- **Robots.txt**: Proper crawling directives for search engines
- **Canonical URLs**: Prevent duplicate content issues with canonical tags

### Content SEO
- **URL Structure**: Clean, descriptive URLs for projects and pages with language prefixes (/nl/, /fr/)
- **Hreflang Tags**: Proper language and regional targeting for multilingual content
- **Image SEO**: Alt text in both languages, descriptive filenames, and optimized image sizes
- **Internal Linking**: Strategic internal linking between projects and pages in both languages
- **Content Optimization**: Semantic HTML structure with proper heading hierarchy in both languages

### Performance SEO
- **Core Web Vitals**: Optimize LCP, FID, and CLS metrics
- **Mobile-First**: Mobile-optimized experience for search ranking
- **Page Speed**: Fast loading times with optimized images and code splitting
- **HTTPS**: Secure connection for search engine trust

### Local SEO
- **Business Schema**: Local business structured data markup in both languages
- **Contact Information**: Consistent NAP (Name, Address, Phone) across pages in Dutch and French
- **Location Pages**: Dedicated pages for service areas in both languages if applicable
- **Google Business Profile**: Integration preparation for local search in Belgium market

### Analytics & Monitoring
- **Search Console**: Google Search Console integration for performance monitoring
- **SEO Metrics**: Track organic traffic, keyword rankings, and click-through rates
- **Content Performance**: Monitor which projects and pages perform best in search
- **Technical Issues**: Automated monitoring for SEO technical issues

## GDPR & Privacy

### Cookie Management
- **Essential Cookies**: Authentication and basic functionality
- **Analytics Cookies**: Optional privacy-focused analytics
- **Consent Management**: Granular cookie category controls
- **Preference Storage**: User consent preference persistence

### Data Handling
- **Privacy Policy**: Clear data collection and usage documentation
- **Data Minimization**: Collect only necessary information
- **Right to Deletion**: Contact message and analytics data deletion
- **Data Export**: User data export capabilities where applicable

## Deployment & Infrastructure

### Development Environment
- **Local Development**: Docker Compose for PostgreSQL
- **Environment Variables**: Secure configuration management
- **Hot Reloading**: Next.js development server with fast refresh

### Production Deployment
- **Platform**: Vercel with PostgreSQL database (Neon or similar)
- **Environment**: Production environment variable management
- **Monitoring**: Application performance and error monitoring
- **Backups**: Automated database backup strategy

### CI/CD Pipeline
- **Testing**: Automated test suite execution
- **Build Optimization**: Production build optimization
- **Deployment**: Automated deployment with rollback capabilities
- **Performance Monitoring**: Post-deployment performance validation