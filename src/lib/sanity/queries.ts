export const portfolioQuery = `*[_type == "portfolio"] | order(_createdAt desc){
  _id,
  title,
  "slug": slug.current,
  category,
  client,
  duration,
  youtubeUrl,
  thumbnail
}`;

export const blogQuery = `*[_type == "post"] | order(coalesce(publishedAt, _createdAt) desc){
  _id,
  title,
  "slug": slug.current,
  category,
  excerpt,
  readTime,
  mainImage,
  body,
  publishedAt
}`;

export const guideQuery = `*[_type == "guide"] | order(accessType asc, _createdAt desc){
  _id,
  title,
  "slug": slug.current,
  category,
  excerpt,
  coverImage,
  body,
  accessType,
  price,
  ctaTitle,
  ctaText,
  "ctaGuideSlug": ctaGuide->slug.current
}`;

export const resourceQuery = `*[_type == "resource"] | order(_createdAt desc){
  _id,
  title,
  "slug": slug.current,
  category,
  description,
  type,
  price,
  tag,
  previewImage,
  downloadUrl
}`;

export const productQuery = `*[_type == "product"] | order(_createdAt desc){
  _id,
  title,
  "slug": slug.current,
  category,
  description,
  price,
  tag,
  previewImage,
  fileUrl
}`;
