export default {
  name: "product",
  title: "Product",
  type: "document",
  fields: [
    { name: "title", title: "Title", type: "string", validation: (Rule: any) => Rule.required() },
    { name: "slug", title: "Slug", type: "slug", options: { source: "title", maxLength: 96 }, validation: (Rule: any) => Rule.required() },
    { name: "category", title: "Category", type: "string", options: { list: ["Editing Templates", "Guides", "Creator Toolkits"] }, validation: (Rule: any) => Rule.required() },
    { name: "price", title: "Price", type: "number", validation: (Rule: any) => Rule.required().min(0) },
    { name: "description", title: "Description", type: "text", rows: 4, validation: (Rule: any) => Rule.required() },
    { name: "tag", title: "Tag", type: "string" },
    { name: "fileUrl", title: "Checkout or File URL", type: "url" },
    { name: "previewImage", title: "Preview Image", type: "image", options: { hotspot: true } },
  ],
};
