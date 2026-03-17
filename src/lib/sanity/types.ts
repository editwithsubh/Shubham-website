export interface SanityImageSource {
  asset?: {
    _ref?: string;
    _type?: string;
  };
}

export interface PortableTextSpan {
  _type: "span";
  text: string;
  marks?: string[];
}

export interface PortableTextBlock {
  _key?: string;
  _type: string;
  style?: string;
  children?: PortableTextSpan[];
  markDefs?: Array<Record<string, unknown>>;
  level?: number;
  listItem?: "bullet" | "number";
  asset?: {
    _ref?: string;
  };
}

export interface PortfolioItem {
  _id: string;
  title: string;
  slug?: string;
  category: string;
  client?: string;
  duration?: string;
  youtubeUrl?: string;
  thumbnail?: SanityImageSource;
}

export interface BlogPostItem {
  _id: string;
  title: string;
  slug?: string;
  category: string;
  excerpt: string;
  readTime?: string;
  mainImage?: SanityImageSource;
  body?: PortableTextBlock[];
  publishedAt?: string;
}

export interface GuideItem {
  _id: string;
  title: string;
  slug?: string;
  category: string;
  excerpt: string;
  coverImage?: SanityImageSource;
  body?: PortableTextBlock[];
  accessType: "free" | "paid";
  price?: number;
  formattedPrice?: string;
  ctaTitle?: string;
  ctaText?: string;
  ctaGuideSlug?: string;
}

export interface ResourceItem {
  _id: string;
  title: string;
  slug?: string;
  category: string;
  description: string;
  type: string;
  price?: string | null;
  tag?: string;
  previewImage?: SanityImageSource;
  downloadUrl?: string;
}

export interface ProductItem {
  _id: string;
  title: string;
  slug?: string;
  category: string;
  description: string;
  price: number;
  formattedPrice?: string;
  tag?: string;
  previewImage?: SanityImageSource;
  fileUrl?: string;
}
