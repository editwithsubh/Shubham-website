import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { sanityClient } from "@/lib/sanity/client";
import { isSanityConfigured } from "@/lib/sanity/config";
import type { BlogPostItem, GuideItem, PortfolioItem, ProductItem, ResourceItem } from "@/lib/sanity/types";
import { blogFallback, guideFallback, portfolioFallback, productFallback, resourceFallback } from "@/lib/sanity/fallbacks";
import { blogQuery, guideQuery, portfolioQuery, productQuery, resourceQuery } from "@/lib/sanity/queries";

function formatProductPrice(price: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

function useSanityCollection<T>({
  queryKey,
  query,
  fallback,
  select,
}: {
  queryKey: string;
  query: string;
  fallback: T[];
  select?: (items: T[]) => T[];
}) {
  return useQuery({
    queryKey: [queryKey],
    queryFn: async () => {
      if (!isSanityConfigured) {
        return select ? select(fallback) : fallback;
      }

      const result = await sanityClient.fetch<T[]>(query);
      const items = Array.isArray(result) && result.length > 0 ? result : fallback;
      return select ? select(items) : items;
    },
    staleTime: 60_000,
    initialData: select ? select(fallback) : fallback,
  });
}

export function usePortfolioItems() {
  return useSanityCollection<PortfolioItem>({
    queryKey: "portfolio-items",
    query: portfolioQuery,
    fallback: portfolioFallback,
  });
}

export function useBlogPosts() {
  return useSanityCollection<BlogPostItem>({
    queryKey: "blog-posts",
    query: blogQuery,
    fallback: blogFallback,
  });
}

export function useBlogPostBySlug(slug?: string) {
  const { data = [] } = useBlogPosts();

  return useMemo(() => data.find((post) => post.slug === slug), [data, slug]);
}

export function useGuides() {
  return useSanityCollection<GuideItem>({
    queryKey: "guide-items",
    query: guideQuery,
    fallback: guideFallback,
    select: (items) =>
      items.map((item) => ({
        ...item,
        formattedPrice: typeof item.price === "number" ? formatProductPrice(item.price) : item.formattedPrice,
      })),
  });
}

export function useGuideBySlug(slug?: string) {
  const { data = [] } = useGuides();

  return useMemo(() => data.find((guide) => guide.slug === slug), [data, slug]);
}

export function useResources() {
  return useSanityCollection<ResourceItem>({
    queryKey: "resource-items",
    query: resourceQuery,
    fallback: resourceFallback,
  });
}

export function useProducts() {
  return useSanityCollection<ProductItem>({
    queryKey: "product-items",
    query: productQuery,
    fallback: productFallback,
    select: (items) =>
      items.map((item) => ({
        ...item,
        formattedPrice: typeof item.price === "number" ? formatProductPrice(item.price) : item.formattedPrice,
      })),
  });
}
