import { Product } from './product';

export interface Collection {
  id: number;
  name: string;
  slug: string;
  description?: string;
  bannerImageUrl?: string;
  displayOrder?: number;
  isActive?: boolean;
  productCount?: number;
  products?: Product[];
  createdAt?: string;
  updatedAt?: string;
}

export interface CollectionFormData {
  name: string;
  slug?: string;
  description?: string;
  bannerImageUrl?: string;
  displayOrder?: number;
  isActive?: boolean;
  productIds?: number[];
}
