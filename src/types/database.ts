import type {
  Project,
  ProjectTranslation,
  ProjectImage,
  ContentPage,
  ContentPageTranslation,
  ContactMessage,
  User,
  CookieConsent,
  UserPreferences,
} from '@prisma/client'

// Re-export Prisma types for easier imports throughout the application
export type {
  Project,
  ProjectTranslation,
  ProjectImage,
  ContentPage,
  ContentPageTranslation,
  ContactMessage,
  User,
  CookieConsent,
  UserPreferences,
}

// Composite types for common queries
export type ProjectWithTranslations = Project & {
  translations: ProjectTranslation[]
  images: ProjectImage[]
}

export type ContentPageWithTranslations = ContentPage & {
  translations: ContentPageTranslation[]
}

// Language type for type safety
export type Language = 'nl' | 'fr'