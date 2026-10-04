export interface Category {
  id: string;
  name: string;
  slug: string;
  image_url: string | null;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface ProductImageItem {
  url: string;
  order: number;
  alt?: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  compare_at_price: number | null;
  description: string | null;
  category_id: string | null;
  category_name?: string | null;
  category_slug?: string | null;
  sizes: string[];
  colors: string[];
  in_stock: boolean;
  is_featured: boolean;
  is_active: boolean;
  images: ProductImageItem[];
  created_at: string;
  updated_at: string;
  category?: Category | null;
}

export interface SiteSettings {
  id: string;
  store_name: string;
  whatsapp_number: string;
  hero_heading: string;
  hero_subheading: string;
  hero_image_url: string;
  accent_color: string;
  about_text: string;
  instagram_url: string;
  address: string;
  updated_at: string;
}

export type ProductFormData = {
  name: string;
  slug: string;
  price: number;
  compare_at_price?: number | null;
  description?: string;
  category_id?: string | null;
  sizes: string[];
  colors: string[];
  in_stock: boolean;
  is_featured: boolean;
  is_active: boolean;
  images: ProductImageItem[];
};
