export default {
  name: "guide",
  title: "Guide",
  type: "document",
  fields: [
    { name: "title", title: "Title", type: "string", validation: (Rule: any) => Rule.required() },
    { name: "slug", title: "Slug", type: "slug", options: { source: "title", maxLength: 96 }, validation: (Rule: any) => Rule.required() },
    { name: "category", title: "Category", type: "string", options: { list: ["Creator Growth", "Editing Workflow", "AI Tools", "Monetization"] }, validation: (Rule: any) => Rule.required() },
    { name: "excerpt", title: "Excerpt", type: "text", rows: 4, validation: (Rule: any) => Rule.required().max(260) },
    { name: "coverImage", title: "Cover Image", type: "image", options: { hotspot: true } },
    { name: "accessType", title: "Access Type", type: "string", options: { list: [{ title: "Free Guide", value: "free" }, { title: "Paid Guide", value: "paid" }] }, validation: (Rule: any) => Rule.required() },
    { name: "price", title: "Price", type: "number", hidden: ({ parent }: any) => parent?.accessType !== "paid" },
    {
      name: "body",
      title: "Content",
      type: "array",
      of: [
        { type: "block" },
        { type: "image", options: { hotspot: true } },
      ],
      validation: (Rule: any) => Rule.required(),
    },
    { name: "ctaTitle", title: "CTA Title", type: "string" },
    { name: "ctaText", title: "CTA Text", type: "text", rows: 3 },
    { name: "ctaGuide", title: "Promoted Paid Guide", type: "reference", to: [{ type: "guide" }] },
  ],
};
