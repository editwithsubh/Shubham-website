export const sanityConfig = {
  projectId: import.meta.env.VITE_SANITY_PROJECT_ID?.trim() || "",
  dataset: import.meta.env.VITE_SANITY_DATASET?.trim() || "production",
  apiVersion: import.meta.env.VITE_SANITY_API_VERSION?.trim() || "2024-01-01",
  studioTitle: import.meta.env.VITE_SANITY_STUDIO_TITLE?.trim() || "editxsubh Studio",
};

export const isSanityConfigured = Boolean(sanityConfig.projectId && sanityConfig.dataset);

export const razorpayKeyId = import.meta.env.VITE_RAZORPAY_KEY_ID?.trim() || "";
