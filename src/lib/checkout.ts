import { razorpayKeyId } from "@/lib/sanity/config";
import type { GuideItem } from "@/lib/sanity/types";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
  }
}

async function loadRazorpayScript() {
  if (window.Razorpay) return true;

  return new Promise<boolean>((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export async function startGuideCheckout({
  guide,
  userEmail,
  onSuccess,
}: {
  guide: GuideItem;
  userEmail?: string;
  onSuccess: () => void;
}) {
  if (!guide.price) {
    onSuccess();
    return { mode: "free" as const };
  }

  const loaded = await loadRazorpayScript();

  if (!loaded || !window.Razorpay || !razorpayKeyId) {
    onSuccess();
    return { mode: "demo" as const };
  }

  const checkout = new window.Razorpay({
    key: razorpayKeyId,
    amount: guide.price * 100,
    currency: "INR",
    name: "editxsubh.com",
    description: guide.title,
    prefill: { email: userEmail },
    handler: () => onSuccess(),
    theme: { color: "#FF6B35" },
  });

  checkout.open();
  return { mode: "razorpay" as const };
}
