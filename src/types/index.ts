// VelVas site type definitions

export interface SliderSlide {
  image: string;
  title: string;
  subtitles: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  href: string;
}

export interface ServiceCard {
  id: string;
  title: string;
  image: string;
  href: string;
}

export interface Review {
  id: string;
  text: string;
  name: string;
  avatar: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  lightboxSrc: string;
}

export interface BlogPost {
  id: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  hasSubmenu?: boolean;
}
