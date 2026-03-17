import type { BlogPostItem, GuideItem, PortableTextBlock, PortfolioItem, ProductItem, ResourceItem } from "./types";

const paragraph = (text: string): PortableTextBlock => ({
  _type: "block",
  style: "normal",
  children: [{ _type: "span", text }],
  markDefs: [],
});

const heading = (text: string, style: "h2" | "h3" = "h2"): PortableTextBlock => ({
  _type: "block",
  style,
  children: [{ _type: "span", text }],
  markDefs: [],
});

const bullet = (text: string): PortableTextBlock => ({
  _type: "block",
  style: "normal",
  listItem: "bullet",
  level: 1,
  children: [{ _type: "span", text }],
  markDefs: [],
});

export const portfolioFallback: PortfolioItem[] = [
  { _id: "portfolio-1", title: "Brand Story - Luxury Fashion Campaign", category: "YouTube", client: "Fashion House", duration: "8 min" },
  { _id: "portfolio-2", title: "Product Launch - SaaS Platform", category: "Ads", client: "TechCo", duration: "45 sec" },
  { _id: "portfolio-3", title: "Animated Logo Reveal", category: "Motion Graphics", client: "Studio X", duration: "15 sec" },
  { _id: "portfolio-4", title: "Travel Vlog Series - Rajasthan", category: "YouTube", client: "Travel Creator", duration: "12 min" },
  { _id: "portfolio-5", title: "Instagram Reels Pack", category: "Social Media", client: "D2C Brand", duration: "30 sec" },
  { _id: "portfolio-6", title: "Motion Graphics Reel 2025", category: "Motion Graphics", client: "Personal", duration: "2 min" },
];

export const blogFallback: BlogPostItem[] = [
  {
    _id: "post-1",
    title: "How to Turn One Free Guide Into a Sales Funnel for Your Editing Business",
    slug: "free-guide-sales-funnel",
    category: "Workflows",
    readTime: "7 min",
    excerpt: "Use blog traffic, free learning assets, and one premium guide to build a clean content-to-customer funnel.",
    publishedAt: "2026-03-16T10:00:00.000Z",
    body: [
      paragraph("The strongest creator platforms do not rely on one page doing everything. They guide people through trust, clarity, and a focused offer."),
      heading("Start with traffic content"),
      paragraph("Blog posts should answer high-intent questions from creators and small brands. Each article should naturally point readers toward a deeper free guide."),
      heading("Let the free guide do the selling"),
      paragraph("A free guide works best when it solves a meaningful problem and then introduces the next level of transformation available in your paid system."),
      bullet("One clear promise per article"),
      bullet("One free guide CTA per topic cluster"),
      bullet("One paid guide offer per free guide"),
    ],
  },
  {
    _id: "post-2",
    title: "The Editing Workflow I Use to Deliver Faster Without Losing Quality",
    slug: "editing-workflow-deliver-faster",
    category: "Editing Tips",
    readTime: "6 min",
    excerpt: "A practical workflow for creators who want quicker delivery, cleaner revisions, and stronger creative focus.",
    publishedAt: "2026-03-12T10:00:00.000Z",
    body: [
      paragraph("Speed gets easier when every project starts from the same predictable system."),
      heading("Create repeatable checkpoints"),
      paragraph("Use a consistent flow for ingest, rough cut, pacing, graphics, color, and final delivery. This reduces friction and keeps revisions tighter."),
    ],
  },
];

export const guideFallback: GuideItem[] = [
  {
    _id: "guide-1",
    title: "Free Guide: Build a Creator Content Funnel That Actually Converts",
    slug: "creator-content-funnel-free-guide",
    category: "Creator Growth",
    excerpt: "A free long-form guide showing how to move people from content discovery into higher-value offers.",
    accessType: "free",
    ctaTitle: "Want the advanced version?",
    ctaText: "Unlock the premium system with templates, funnel structure, and conversion-ready CTA frameworks.",
    ctaGuideSlug: "advanced-creator-funnel-system",
    body: [
      paragraph("Most creator websites fail because every page asks for too much too early. A strong funnel gives every content layer a clear job."),
      heading("What each layer should do"),
      bullet("Blog attracts attention through search"),
      bullet("Free guides build trust and depth"),
      bullet("Paid guides package the advanced system"),
      heading("Step 1: Pick one transformation"),
      paragraph("Do not build five different offers at once. Start with one outcome your audience wants and design content that leads into it."),
      heading("Step 2: Give away structure, not everything"),
      paragraph("The free guide should be genuinely useful, but it should still leave room for the premium version to deliver full systems, templates, and frameworks."),
    ],
  },
  {
    _id: "guide-2",
    title: "Advanced Creator Funnel System",
    slug: "advanced-creator-funnel-system",
    category: "Monetization",
    excerpt: "The paid guide with positioning, offer sequencing, guide architecture, CTA placement, and customer conversion flow.",
    accessType: "paid",
    price: 1499,
    formattedPrice: "₹1,499",
    body: [
      paragraph("This premium guide is designed for creators who want a full content-to-customer system, not just isolated tips."),
      heading("Offer architecture"),
      paragraph("Structure your platform so each content type leads naturally into the next decision, with minimal friction and strong clarity."),
      heading("Conversion assets"),
      bullet("Paid guide positioning framework"),
      bullet("CTA block templates"),
      bullet("Post-purchase dashboard flow"),
      bullet("Retention ideas for future products"),
    ],
  },
  {
    _id: "guide-3",
    title: "Free Guide: Smarter Editing Workflow for Faster Client Delivery",
    slug: "smarter-editing-workflow-free-guide",
    category: "Editing Workflow",
    excerpt: "A structured guide on project intake, feedback loops, and faster editing handoffs.",
    accessType: "free",
    ctaTitle: "Need the pro workflow?",
    ctaText: "Get the advanced workflow system with timelines, revision rules, and client handoff templates.",
    ctaGuideSlug: "editor-client-system-pro",
    body: [
      paragraph("A better workflow protects creative energy and improves client experience at the same time."),
      heading("Build fewer decision points"),
      paragraph("Templates for folder setup, naming, shot review, and revision tracking reduce mistakes before they happen."),
    ],
  },
  {
    _id: "guide-4",
    title: "Editor Client System Pro",
    slug: "editor-client-system-pro",
    category: "Editing Workflow",
    excerpt: "A premium guide with systems for onboarding, revisions, delivery, and recurring creative retainers.",
    accessType: "paid",
    price: 999,
    formattedPrice: "₹999",
    body: [
      paragraph("This guide gives you the exact operating system behind cleaner projects and stronger client trust."),
      heading("What is inside"),
      bullet("Client onboarding checklist"),
      bullet("Revision control system"),
      bullet("Delivery templates and upgrade prompts"),
    ],
  },
];

export const resourceFallback: ResourceItem[] = [
  { _id: "resource-1", title: "Free Cinematic LUTs Pack", category: "Free Assets", description: "10 professional color grading LUTs for Premiere Pro and DaVinci Resolve.", type: "Download", price: null },
  { _id: "resource-2", title: "AI Tools Stack for Editors", category: "AI Tools", description: "A curated list of AI-powered tools that will speed up your editing workflow.", type: "Article", price: null },
];

export const productFallback: ProductItem[] = [
  { _id: "product-1", title: "Cinematic LUT Bundle Pro", category: "Editing Templates", description: "25 premium cinematic LUTs for Premiere Pro, DaVinci Resolve, and Final Cut.", price: 499, formattedPrice: "INR 499", tag: "Best Seller" },
  { _id: "product-2", title: "Premiere Pro Transitions Pack", category: "Editing Templates", description: "50+ smooth transitions including glitch, zoom, spin, and cinematic wipes.", price: 799, formattedPrice: "INR 799", tag: "New" },
];
