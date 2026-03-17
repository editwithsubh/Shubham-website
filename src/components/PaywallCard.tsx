import { Link } from "react-router-dom";
import { Lock } from "lucide-react";

export default function PaywallCard({
  price,
  onBuy,
  loginRequired,
}: {
  price?: string;
  onBuy: () => void;
  loginRequired?: boolean;
}) {
  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-orange/20 bg-deep-black p-8 text-off-white shadow-[0_24px_70px_rgba(0,0,0,0.35)]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,107,53,0.16),transparent_45%)]" />
      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-orange/25 bg-orange/10 px-4 py-2 text-[11px] font-mono uppercase tracking-[0.18em] text-orange">
          <Lock size={12} /> Premium Access
        </div>
        <h3 className="mt-5 font-heading text-3xl font-bold">Unlock full guide to continue</h3>
        <p className="mt-4 max-w-xl font-body text-base leading-8 text-off-white/72">
          This part of the guide is protected inside the platform. Sign in, complete the purchase, and the full content unlocks inside your dashboard instantly.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          {loginRequired ? (
            <Link to="/login" className="inline-flex items-center rounded-full bg-orange px-6 py-3 text-sm font-heading font-bold text-primary-foreground transition-colors hover:bg-orange-dark">
              Log In to Continue
            </Link>
          ) : (
            <button onClick={onBuy} className="inline-flex items-center rounded-full bg-orange px-6 py-3 text-sm font-heading font-bold text-primary-foreground transition-colors hover:bg-orange-dark">
              Buy Now {price ? `- ${price}` : ""}
            </button>
          )}
          <Link to="/dashboard" className="text-sm font-heading font-semibold text-off-white/75 underline-offset-4 hover:text-orange hover:underline">
            Go to dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
