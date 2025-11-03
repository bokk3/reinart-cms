# Database Setup

This project uses Prisma with PostgreSQL for data management.

## Database Schema

The database includes the following models:

- **Project**: Main project entity with featured/published flags
- **ProjectTranslation**: Multilingual content for projects (Dutch/French)
- **ProjectImage**: Project images with thumbnails and ordering
- **ContentPage**: CMS pages with slug-based routing
- **ContentPageTranslation**: Multilingual content for pages
- **ContactMessage**: Contact form submissions with read/reply status
- **User**: Admin users for authentication
- **CookieConsent**: GDPR cookie preferences per session
- **UserPreferences**: User language preferences per session

## Setup Instructions

1. **Configure Database URL**
   ```bash
   # Update .env.local with your PostgreSQL connection string
   DATABASE_URL="postgresql://username:password@localhost:5432/reinart_cms"
   ```

2. **Generate Prisma Client**
   ```bash
   npm run db:generate
   ```

3. **Run Migrations**
   ```bash
   npm run db:migrate
   ```

4. **Seed Database (Optional)**
   ```bash
   npm run db:seed
   ```

## Available Scripts

- `npm run db:generate` - Generate Prisma client
- `npm run db:migrate` - Run database migrations
- `npm run db:reset` - Reset database and run migrations
- `npm run db:seed` - Seed database with sample data
- `npm run db:studio` - Open Prisma Studio for database management

## Usage

Import the database client in your code:

```typescript
import { db } from '@/lib/db'

// Example: Get all published projects
const projects = await db.project.findMany({
  where: { published: true },
  include: {
    translations: true,
    images: true
  }
})
```

## Migration Notes

- The initial migration creates all tables with proper relationships
- Foreign keys use CASCADE delete for data integrity
- Unique constraints ensure data consistency (e.g., one translation per language per project)
- JSON fields store rich text content from TipTap editor