// Core data types used across the portfolio

export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  thumbnail_url: string;
  client_name: string;
  project_date: string;
  is_featured: boolean;
  sort_order: number;
  created_at: string;
  project_images?: ProjectImage[];
}

export interface ProjectImage {
  id: string;
  project_id: string;
  image_url: string;
  caption: string;
  sort_order: number;
}

export interface Result {
  id: string;
  project_id: string | null;
  metric_label: string;
  metric_value: string;
  description: string;
  image_url: string;
  sort_order: number;
}

export interface Video {
  id: string;
  title: string;
  description: string;
  video_url: string;
  thumbnail_url: string;
  category: string;
  is_featured: boolean;
  sort_order: number;
}

export interface Testimonial {
  id: string;
  client_name: string;
  client_avatar_url: string;
  quote: string;
  project_id: string | null;
  sort_order: number;
}

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
}
