import { Link, Navigate, useParams } from "react-router-dom";
import { format } from "date-fns";
import { ArrowLeft } from "lucide-react";
import ContentReader from "@/components/ContentReader";
import GuideCard from "@/components/GuideCard";
import { useBlogPostBySlug, useGuides } from "@/hooks/use-sanity-content";
import { urlForImage } from "@/lib/sanity/image";

const BlogPost = () => {
  const { slug } = useParams();
  const post = useBlogPostBySlug(slug);
  const { data: guides = [] } = useGuides();

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const featuredGuide = guides[0];
  const cover = post.mainImage ? urlForImage(post.mainImage).width(1400).height(800).fit("crop").url() : null;

  return (
    <section className="section-light min-h-screen pt-28 pb-20 md:pt-32">
      <div className="mx-auto max-w-[980px] px-6 md:px-12">
        <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-heading font-semibold text-orange transition-colors hover:text-orange-dark">
          <ArrowLeft size={16} /> Back to blog
        </Link>

        <article className="mt-8 rounded-[2rem] border border-light-gray bg-off-white/85 p-8 shadow-[0_20px_60px_rgba(0,0,0,0.08)] md:p-12">
          <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-orange">{post.category}</p>
          <h1 className="mt-5 font-heading text-4xl font-bold leading-tight text-deep-black md:text-6xl">{post.title}</h1>
          <div className="mt-5 flex flex-wrap gap-4 text-sm font-body text-mid-gray">
            {post.readTime && <span>{post.readTime}</span>}
            {post.publishedAt && <span>{format(new Date(post.publishedAt), "dd MMM yyyy")}</span>}
          </div>
          {cover && <img src={cover} alt={post.title} className="mt-8 w-full rounded-[1.75rem] border border-light-gray object-cover shadow-sm" />}
          <div className="mt-10">
            <ContentReader value={post.body} />
          </div>
        </article>

        {featuredGuide && (
          <div className="mt-10">
            <div className="mb-5">
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-mid-gray">Next step</p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-deep-black">Turn this into a deeper guide</h2>
            </div>
            <GuideCard guide={featuredGuide} />
          </div>
        )}
      </div>
    </section>
  );
};

export default BlogPost;
