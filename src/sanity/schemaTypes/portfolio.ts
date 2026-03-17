export default {
  name: "portfolio",
  title: "Portfolio",
  type: "document",
  fields: [
    { name: "title", title: "Title", type: "string", validation: (Rule: any) => Rule.required() },
    { name: "slug", title: "Slug", type: "slug", options: { source: "title", maxLength: 96 }, validation: (Rule: any) => Rule.required() },
    { name: "category", title: "Category", type: "string", options: { list: ["YouTube", "Social Media", "Motion Graphics", "Ads"] }, validation: (Rule: any) => Rule.required() },
    { name: "client", title: "Client", type: "string" },
    { name: "duration", title: "Duration", type: "string" },
    { name: "youtubeUrl", title: "YouTube URL", type: "url" },
    { name: "thumbnail", title: "Thumbnail", type: "image", options: { hotspot: true } },
  ],
};
