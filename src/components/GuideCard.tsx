import { Link } from "react-router-dom";
import { Lock, ArrowUpRight } from "lucide-react";
import { urlForImage } from "@/lib/sanity/image";
import type { GuideItem } from "@/lib/sanity/types";

export default function GuideCard({ guide }: { guide: GuideItem }) {
  const imageUrl = guide.coverImage ? urlForImage(guide.coverImage).width(900).height(620).fit("crop").url() : null;

  return (
    <Link
      to={`/guides/${guide.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-dark-gray/80 bg-near-black shadow-[0_18px_50px_rgba(0,0,0,0.2)] transition-all duration-500 hover:-translate-y-2 hover:border-orange/60 hover:shadow-[0_25px_60px_rgba(255,107,53,0.18)]"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-dark-gray">
        {imageUrl ? (
          <img src={imageUrl} alt={guide.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        ) : (
          <div className="h-full w-full bg-[linear-gradient(135deg,rgba(255,107,53,0.18),rgba(10,10,10,0.92))]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-deep-black via-deep-black/20 to-transparent" />
        <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-deep-black/70 px-3 py-1 text-[11px] font-mono uppercase tracking-[0.18em] text-orange backdrop-blur-md">
          {guide.accessType === "paid" && <Lock size={12} />}
          {guide.accessType === "paid" ? "Paid Guide" : "Free Guide"}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="font-handwritten text-sm text-orange">{guide.category}</p>
        <h3 className="mt-2 font-heading text-xl font-bold text-off-white transition-colors duration-300 group-hover:text-orange">{guide.title}</h3>
        <p className="mt-3 flex-1 font-body text-sm leading-7 text-mid-gray">{guide.excerpt}</p>
        <div className="mt-6 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 text-sm font-heading font-semibold text-orange">
            {guide.accessType === "paid" ? guide.formattedPrice : "Read free"}
          </span>
          <span className="inline-flex items-center gap-2 text-sm font-heading font-semibold text-off-white/75 transition-transform duration-300 group-hover:translate-x-1">
            Open <ArrowUpRight size={14} />
          </span>
        </div>
      </div>
    </Link>
  );
}
