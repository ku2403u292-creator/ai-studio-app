export interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  description: string;
  coverImage: string;
  images: string[];
  tags: string[];
  layout: 'poster' | 'editorial' | 'spread';
}

export interface NavItem {
  label: string;
  href: string;
  index: string;
}