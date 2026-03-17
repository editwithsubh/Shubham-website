export default {
  name: "resource",
  title: "Resource",
  type: "document",
  fields: [
    { name: "title", title: "Title", type: "string", validation: (Rule: any) => Rule.required() },
    { name: "slug", title: "Slug", type: "slug", options: { source: "title", maxLength: 96 }, validation: (Rule: any) => Rule.required() },
    { name: "category", title: "Category", type: "string", options: { list: ["Free Assets", "Editing Guides", "AI Tools", "Creator Workflows"] }, validation: (Rule: any) => Rule.required() },
    { name: "description", title: "Description", type: "text", rows: 4, validation: (Rule: any) => Rule.required() },
    { name: "type", title: "Type", type: "string", options: { list: ["Download", "Guide", "Article"] }, validation: (Rule: any) => Rule.required() },
    { name: "price", title: "Price Label", type: "string" },
    { name: "tag", title: "Tag", type: "string" },
    { name: "downloadUrl", title: "Download URL", type: "url" },
    { name: "previewImage", title: "Preview Image", type: "image", options: { hotspot: true } },
  ],
};
