// ─── Shared sub-shapes ───────────────────────────────────────────────────────

export interface PublicStats {
  users_count: number;
  companies_count: number;
  categories_count: number;
  avg_rating: number;
}

export interface FeaturedServiceCompany {
  id: string;
  name: string;
  logo_url: string | null;
  is_certified: boolean;
}

export interface FeaturedServiceCategory {
  id: string;
  name: string;
  slug: string;
  icon_url: string | null;
}

// ─── Service types ────────────────────────────────────────────────────────────

/** Returned by GET /api/v1/services/featured */
export interface FeaturedService {
  id: string;
  title: string;
  description: string;
  price: number | null;
  is_price_negotiable: boolean;
  status: 'active';
  city: string;
  country: string;
  average_rating: number;
  review_count: number;
  cover_image_url: string | null;
  company: FeaturedServiceCompany;
  category: FeaturedServiceCategory;
}

/** Returned by GET /api/v1/services (listing) */
export interface ServiceListItem {
  id: string;
  title: string;
  description: string;
  price: number | null;
  is_price_negotiable: boolean;
  status: 'active' | 'hidden' | 'pending';
  city: string;
  country: string;
  average_rating: number;
  review_count: number;
  cover_image_url: string | null;
  company: FeaturedServiceCompany;
  category: FeaturedServiceCategory;
}

export interface Review {
  id: string;
  rating: number;
  comment: string;
  reviewer_name: string;
  service_title?: string;
  company_name?: string;
  created_at: string;
}

export interface ServiceDetail extends ServiceListItem {
  images: Array<{ id: string; url: string; order: number }>;
  working_hours?: Record<string, { from: string; to: string } | null>;
  reviews?: Review[];
  similar_services?: ServiceListItem[];
}

// ─── Discovery / Services Listing ────────────────────────────────────────────

export interface ServiceFilters {
  q?: string;
  city?: string;
  country?: string;
  category_id?: string;
  min_price?: number;
  max_price?: number;
  min_rating?: number;
  sort?: 'relevance' | 'nearest' | 'price_asc' | 'price_desc' | 'newest' | 'rating';
  page?: number;
  limit?: number;
  lat?: number;
  lng?: number;
  radius?: number;
}

export interface ServiceListResponse {
  items: ServiceListItem[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

// ─── Category ─────────────────────────────────────────────────────────────────

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon_url: string | null;
  service_count?: number;
}

// ─── Company ──────────────────────────────────────────────────────────────────

export interface CompanyPublic {
  id: string;
  name: string;
  description: string | null;
  logo_url: string | null;
  cover_url: string | null;
  city: string;
  country: string;
  average_rating: number;
  review_count: number;
  is_certified: boolean;
  category?: string;
  phone?: string | null;
  working_hours?: Record<string, { from: string; to: string } | null>;
  portfolio?: Array<{ id: string; url: string }>;
}

// ─── Component prop types ─────────────────────────────────────────────────────

export interface ServiceCardProps {
  service: FeaturedService | ServiceListItem;
  isFavorited: boolean;
  onFavoriteToggle: (id: string) => void;
}

export interface CompanyCardProps {
  company: {
    id: string;
    name: string;
    logo_url: string | null;
    city: string;
    category: string;
    average_rating: number;
    review_count: number;
    is_certified: boolean;
  };
}

export interface StarRatingProps {
  value: number;
  size?: 'sm' | 'md' | 'lg';
  interactive?: boolean;
  onChange?: (value: number) => void;
}

export type StatusVariant = 'active' | 'pending' | 'hidden' | 'cancelled' | 'expired' | 'certified';

export interface StatusBadgeProps {
  variant: StatusVariant;
  label?: string;
}

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export interface BottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export interface MapPreviewProps {
  lat: number;
  lng: number;
  zoom?: number;
  distanceLabel?: string;
  className?: string;
}

export interface ImageGalleryProps {
  images: Array<{ url: string; alt?: string }>;
  initialIndex?: number;
  onClose: () => void;
}

export interface Testimonial {
  id: string;
  rating: number;
  comment: string;
  reviewer_name: string;
  service_title?: string;
  company_name?: string;
  created_at: string;
}

// ─── API envelope ─────────────────────────────────────────────────────────────

export interface ApiError {
  code: string;
  message: string;
  details?: unknown;
}

export interface ApiResponse<T> {
  success: true;
  data: T;
}

export interface ApiErrorResponse {
  success: false;
  error: ApiError;
}
