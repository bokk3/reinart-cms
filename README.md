# Reinart - Custom Woodwork & Metalwork Portfolio

A modern portfolio website for a custom woodwork and metalwork artisan, built with Next.js 16, TypeScript, and Tailwind CSS.

## Features

- **Portfolio Gallery**: Showcase custom woodwork and metalwork projects
- **Instagram Integration**: Display recent Instagram posts alongside custom projects
- **Admin Panel**: Content management system for projects and pages
- **Multilingual**: Dutch (default) and French language support
- **GDPR Compliant**: Cookie consent and privacy controls
- **Performance Optimized**: Image optimization, lazy loading, and caching
- **Mobile-First**: Responsive design for all devices

## Tech Stack

- **Frontend**: Next.js 16 with App Router, TypeScript, Tailwind CSS 4
- **Authentication**: Better Auth
- **Database**: PostgreSQL with Prisma ORM
- **Rich Text**: TipTap editor
- **Image Processing**: Sharp
- **Email**: Nodemailer
- **Analytics**: Privacy-focused analytics

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd reinart-cms
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```
Edit `.env.local` with your configuration values.

4. Set up the database (after task 2 is completed):
```bash
npx prisma migrate dev
```

5. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── (public)/          # Public routes
│   ├── admin/             # Admin panel routes
│   └── api/               # API routes
├── components/            # Reusable components
├── lib/                   # Utility libraries
├── types/                 # TypeScript definitions
└── locales/               # Translation files
```

## Development

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## License

This project is private and proprietary.