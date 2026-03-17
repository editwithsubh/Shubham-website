import { PortableText } from "@portabletext/react";
import { urlForImage } from "@/lib/sanity/image";
import type { PortableTextBlock } from "@/lib/sanity/types";

const components = {
  types: {
    image: ({ value }: { value: Record<string, unknown> }) => {
      const src = urlForImage(value).width(1200).fit("max").auto("format").url();

      return <img src={src} alt="Guide illustration" className="my-8 w-full rounded-3xl border border-light-gray object-cover shadow-sm" />;
    },
  },
  block: {
    h1: ({ children }: { children?: React.ReactNode }) => <h1 className="mt-12 font-heading text-4xl font-bold tracking-tight text-deep-black">{children}</h1>,
    h2: ({ children }: { children?: React.ReactNode }) => <h2 className="mt-12 font-heading text-3xl font-bold tracking-tight text-deep-black">{children}</h2>,
    h3: ({ children }: { children?: React.ReactNode }) => <h3 className="mt-10 font-heading text-2xl font-bold tracking-tight text-deep-black">{children}</h3>,
    normal: ({ children }: { children?: React.ReactNode }) => <p className="mt-5 font-body text-[17px] leading-8 text-deep-black/84">{children}</p>,
    blockquote: ({ children }: { children?: React.ReactNode }) => <blockquote className="mt-8 rounded-2xl border-l-4 border-orange bg-orange/5 px-5 py-4 font-body text-lg leading-8 text-deep-black">{children}</blockquote>,
  },
  list: {
    bullet: ({ children }: { children?: React.ReactNode }) => <ul className="mt-5 list-disc space-y-3 pl-6 text-[17px] leading-8 text-deep-black/84">{children}</ul>,
    number: ({ children }: { children?: React.ReactNode }) => <ol className="mt-5 list-decimal space-y-3 pl-6 text-[17px] leading-8 text-deep-black/84">{children}</ol>,
  },
};

export default function ContentReader({ value }: { value?: PortableTextBlock[] }) {
  return <PortableText value={value || []} components={components} />;
}
