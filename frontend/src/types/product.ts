export interface ProductImage {
  id?: number;
  imageUrl: string;
  displayOrder?: number;
  isPrimary?: boolean;
}

export interface ProductVariant {
  id?: number;
  variantName: string;
  variantValue: string;
  price: number;
  stockQuantity: number;
  sku?: string;
  isActive?: boolean;
}

export type FeatureType = 'BENEFIT' | 'INGREDIENT' | 'HOW_TO_USE';

export interface ProductFeature {
  id?: number;
  featureType: FeatureType;
  featureValue: string;
  displayOrder?: number;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  sku: string;
  brandId?: number;
  brandName?: string;
  brandSlug?: string;
  categoryId?: number;
  categoryName?: string;
  categorySlug?: string;
  shortDesc?: string;
  price: number;
  originalPrice?: number;
  discountPercentage?: number;
  stockQuantity: number;
  isFeatured?: boolean;
  isTrending?: boolean;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  isActive?: boolean;
  primaryImageUrl?: string;
  secondaryImageUrl?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProductDetail extends Product {
  description?: string;
  brandLogoUrl?: string;
  images: ProductImage[];
  variants: ProductVariant[];
  features: ProductFeature[];
}

export interface ProductFilterParams {
  search?: string;
  category?: string;
  categoryId?: number;
  brand?: string;
  brandId?: number;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  featured?: boolean;
  trending?: boolean;
  newArrival?: boolean;
  bestSeller?: boolean;
  sort?: string;
  page?: number;
  size?: number;
}

export interface ProductFormData {
  name: string;
  slug?: string;
  sku: string;
  brandId?: number;
  categoryId?: number;
  shortDesc?: string;
  description?: string;
  price: number;
  originalPrice?: number;
  discountPercentage?: number;
  stockQuantity: number;
  isFeatured?: boolean;
  isTrending?: boolean;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  isActive?: boolean;
  images?: ProductImage[];
  variants?: ProductVariant[];
  features?: ProductFeature[];
}
