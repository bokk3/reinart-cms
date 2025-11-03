// Type definitions will be expanded as features are implemented

export interface Project {
  id: string;
  title: string;
  description: string;
  materials: string[];
  images: ProjectImage[];
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProjectImage {
  id: string;
  url: string;
  thumbnailUrl: string;
  alt: string;
  order: number;
}

export interface ContentPage {
  id: string;
  slug: string;
  title: Record<string, string>;
  content: Record<string, string>;
  published: boolean;
  updatedAt: Date;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  projectType: string;
  message: string;
  read: boolean;
  createdAt: Date;
}