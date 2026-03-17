import { Play } from "lucide-react";
import { urlForImage } from "@/lib/sanity/image";
import type { PortfolioItem } from "@/lib/sanity/types";
import { getYoutubeId } from "@/lib/utils";

interface PortfolioCardProps {
  item: PortfolioItem;
}

const fallbackBackdrop =
  "linear-gradient(135deg, rgba(255,107,53,0.24) 0%, rgba(255,107,53,0.06) 36%, rgba(10,10,10,0.92) 100%)";

export default function PortfolioCard({ item }: PortfolioCardProps) {
  const videoId = getYoutubeId(item.youtubeUrl);
  const thumbnail = item.thumbnail
    ? urlForImage(item.thumbnail).width(1200).height(675).fit("crop").quality(90).url()
    : videoId
      ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
      : null;

  const handleOpen = () => {
    if (!videoId) return;
    window.open(`https://www.youtube.com/watch?v=${videoId}`, "_blank", "noopener,noreferrer");
  };

  return (
    <button
      type="button"
      onClick={handleOpen}
      disabled={!videoId}
      className="group relative aspect-video w-full overflow-hidden rounded-[1.35rem] border border-dark-gray/80 bg-near-black text-left shadow-[0_18px_50px_rgba(0,0,0,0.28)] transition-all duration-500 hover:-translate-y-2 hover:border-orange/70 hover:shadow-[0_24px_70px_rgba(255,107,53,0.16)] disabled:cursor-default disabled:hover:translate-y-0"
      aria-label={videoId ? `Play ${item.title}` : item.title}
    >
      <div className="absolute inset-0">
        {thumbnail ? (
          <img
            src={thumbnail}
            alt={item.title}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.08]"
            loading="lazy"
          />
        ) : (
          <div className="h-full w-full" style={{ background: fallbackBackdrop }} />
        )}
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-deep-black via-deep-black/25 to-deep-black/15 transition-all duration-500 group-hover:from-deep-black/95 group-hover:via-deep-black/35 group-hover:to-deep-black/45" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,107,53,0.18),transparent_42%)] opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="absolute inset-0 grid-paper opacity-[0.06] mix-blend-screen" />

      <div className="absolute left-5 top-5 inline-flex items-center rounded-full border border-orange/35 bg-deep-black/70 px-3 py-1 text-[11px] font-mono uppercase tracking-[0.22em] text-orange backdrop-blur-md">
        {item.category}
      </div>

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/15 bg-orange text-primary-foreground shadow-[0_12px_35px_rgba(255,107,53,0.38)] transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_16px_45px_rgba(255,107,53,0.5)]">
          <Play size={22} fill="currentColor" className="ml-1" />
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h3 className="max-w-[22rem] font-heading text-lg font-bold text-off-white transition-colors duration-300 group-hover:text-white md:text-xl">
              {item.title}
            </h3>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-mono uppercase tracking-[0.18em] text-off-white/65">
              {item.client && <span>{item.client}</span>}
              {item.duration && <span>{item.duration}</span>}
              {!videoId && <span>Video link needed</span>}
            </div>
          </div>

          <div className="h-10 w-10 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm transition-all duration-500 group-hover:border-orange/60 group-hover:bg-orange/10" />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 h-[3px] w-full origin-left scale-x-0 bg-gradient-to-r from-orange via-orange-light to-yellow-highlight transition-transform duration-500 group-hover:scale-x-100" />
    </button>
  );
}
