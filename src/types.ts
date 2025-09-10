export interface Product {
  id: string;
  title: string;
  category: string;
  price: number;
  image: string;
  rating?: number;
  description?: string;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  description?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  avatar: string;
  rating?: number;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
}
