export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string; // Will map to Lucide icons
  fullDetails: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Extension' | 'New Build' | 'Renovation' | 'Loft' | 'Other';
  imageUrl: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  location: string;
  quote: string;
  rating: number;
  projectType: string;
}
