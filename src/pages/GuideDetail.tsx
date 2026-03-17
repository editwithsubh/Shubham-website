import { useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Lock } from "lucide-react";
import ContentReader from "@/components/ContentReader";
import GuideCard from "@/components/GuideCard";
import PaywallCard from "@/components/PaywallCard";
import { useToast } from "@/hooks/use-toast";
import { useGuideBySlug, useGuides } from "@/hooks/use-sanity-content";
import { useAuth } from "@/lib/auth";
import { startGuideCheckout } from "@/lib/checkout";
import { urlForImage } from "@/lib/sanity/image";

const GuideDetail = () => {
  const { slug } = useParams();
  const guide = useGuideBySlug(slug);
  const { data: guides = [] } = useGuides();
  const { user, hasPurchased, grantPurchase } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [isBuying, setIsBuying] = useState(false);

  if (!guide) {
    return <Navigate to="/resources" replace />;
  }

  const hasAccess = guide.accessType === "free" || hasPurchased(guide.slug);
  const cover = guide.coverImage ? urlForImage(guide.coverImage).width(1400).height(780).fit("crop").url() : null;
  const promotedGuide = guides.find((item) => item.slug === guide.ctaGuideSlug);

  const handleBuy = async () => {
    if (!user) {
      navigate("/login", { state: { from: `/guides/${guide.slug}` } });
      return;
    }

    setIsBuying(true);

    const result = await startGuideCheckout({
      guide,
      userEmail: user.email,
      onSuccess: () => {
        grantPurchase(guide.slug || "");
      },
    });

    toast({
      title: result.mode === "razorpay" ? "Payment complete" : "Demo purchase unlocked",
      description: result.mode === "razorpay" ? "Your guide is now available in your dashboard." : "Razorpay key is missing, so local demo access was granted for now.",
    });

    setIsBuying(false);
  };

  return (
    <section className="section-light min-h-screen pt-28 pb-20 md:pt-32">
      <div className="mx-auto max-w-[1100px] px-6 md:px-12">
        <Link to="/resources" className="inline-flex items-center gap-2 text-sm font-heading font-semibold text-orange transition-colors hover:text-orange-dark">
          <ArrowLeft size={16} /> Back to guides
        </Link>

        <div className="mt-8 rounded-[2rem] border border-light-gray bg-off-white/90 p-8 shadow-[0_20px_60px_rgba(0,0,0,0.08)] md:p-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-orange px-4 py-1.5 text-[11px] font-mono uppercase tracking-[0.18em] text-primary-foreground">{guide.category}</span>
            <span className="rounded-full border border-light-gray px-4 py-1.5 text-[11px] font-mono uppercase tracking-[0.18em] text-mid-gray">
              {guide.accessType === "paid" ? <span className="inline-flex items-center gap-2"><Lock size={12} /> Paid Guide</span> : "Free Guide"}
            </span>
          </div>

          <h1 className="mt-6 font-heading text-4xl font-bold leading-tight text-deep-black md:text-6xl">{guide.title}</h1>
          <p className="mt-5 max-w-3xl font-body text-lg leading-8 text-mid-gray">{guide.excerpt}</p>
          {cover && <img src={cover} alt={guide.title} className="mt-8 w-full rounded-[1.75rem] border border-light-gray object-cover shadow-sm" />}

          <div className="mt-10">
            {hasAccess ? (
              <ContentReader value={guide.body} />
            ) : (
              <>
                <div className="relative overflow-hidden rounded-[1.75rem] border border-light-gray bg-white/45 p-8 blur-[2px] select-none">
                  <ContentReader value={guide.body?.slice(0, 3)} />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-off-white/45 to-off-white/95" />
                </div>
                <div className="mt-8">
                  <PaywallCard price={guide.formattedPrice} onBuy={handleBuy} loginRequired={!user} />
                </div>
              </>
            )}
          </div>

          {guide.accessType === "free" && promotedGuide && (
            <div className="mt-14 rounded-[1.75rem] border border-orange/20 bg-deep-black p-8 text-off-white shadow-[0_20px_60px_rgba(0,0,0,0.28)]">
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-orange">Upgrade path</p>
              <h2 className="mt-3 font-heading text-3xl font-bold">{guide.ctaTitle || "Want advanced strategies?"}</h2>
              <p className="mt-4 max-w-2xl font-body text-base leading-8 text-off-white/72">{guide.ctaText}</p>
              <div className="mt-8">
                <GuideCard guide={promotedGuide} />
              </div>
            </div>
          )}
        </div>

        {guide.accessType === "paid" && !hasAccess && (
          <div className="mt-6 flex justify-end">
            <button onClick={handleBuy} disabled={isBuying} className="rounded-full bg-orange px-6 py-3 text-sm font-heading font-bold text-primary-foreground transition-colors hover:bg-orange-dark disabled:opacity-70">
              {isBuying ? "Opening checkout..." : `Buy Now${guide.formattedPrice ? ` - ${guide.formattedPrice}` : ""}`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default GuideDetail;
