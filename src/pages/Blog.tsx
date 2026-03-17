import { useMemo, useState } from "react";
import { Clock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/animations/ScrollReveal";
import { useBlogPosts, useGuides } from "@/hooks/use-sanity-content";
import { urlForImage } from "@/lib/sanity/image";

const categories = [{ label: "All" }, { label: "Editing Tips" }, { label: "AI Tools" }, { label: "Workflows" }, { label: "Industry" }];

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const { data: posts = [] } = useBlogPosts();
  const { data: guides = [] } = useGuides();

  const filteredPosts = useMemo(() => {
    if (activeCategory === "All") return posts;
    return posts.filter((post) => post.category === activeCategory);
  }, [activeCategory, posts]);

  const featuredGuide = guides.find((guide) => guide.accessType === "free");

  return (
    <>
      <section className="section-dark pt-32 pb-16">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-[120px]">
          <ScrollReveal>
            <p className="font-handwritten text-xl text-orange mb-2">traffic layer</p>
            <h1 className="font-display text-6xl md:text-8xl text-off-white tracking-wider">BLOG</h1>
            <p className="font-body text-mid-gray mt-4 max-w-2xl">
              Articles attract search traffic, teach something genuinely useful, and smoothly move readers into your free and paid guide funnel.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <div className="sticky top-16 md:top-20 z-30 bg-deep-black/90 backdrop-blur-lg border-b border-dark-gray">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-[120px] py-4 flex gap-3 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat.label}
              onClick={() => setActiveCategory(cat.label)}
              className={`px-5 py-2 rounded-full text-sm font-heading font-semibold whitespace-nowrap transition-all ${
                activeCategory === cat.label ? "bg-orange text-primary-foreground" : "border border-dark-gray text-mid-gray hover:border-orange hover:text-orange"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <section className="section-light py-16">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-[120px]">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.1}>
            {filteredPosts.map((post) => {
              const cover = post.mainImage ? urlForImage(post.mainImage).width(900).height(560).fit("crop").url() : null;

              return (
                <StaggerItem key={post._id}>
                  <Link to={`/blog/${post.slug}`} className="group cursor-pointer h-full flex flex-col">
                    <div className="aspect-video bg-near-black rounded-xl overflow-hidden relative border border-light-gray/60 shadow-sm">
                      {cover ? <img src={cover} alt={post.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" /> : <div className="absolute inset-0 grid-paper opacity-80" />}
                      <div className="absolute inset-0 bg-gradient-to-t from-deep-black/80 to-transparent" />
                      <span className="absolute top-3 left-3 px-3 py-1 bg-orange text-primary-foreground text-xs font-mono uppercase rounded">{post.category}</span>
                      <div className="absolute bottom-3 right-3 flex items-center gap-1 text-off-white/80 text-xs font-mono">
                        <Clock size={12} /> {post.readTime || "5 min"}
                      </div>
                    </div>
                    <div className="mt-4 flex-1 flex flex-col">
                      <h3 className="font-heading font-bold text-xl text-deep-black group-hover:text-orange transition-colors">{post.title}</h3>
                      <p className="font-body text-sm text-mid-gray mt-3 leading-relaxed flex-1">{post.excerpt}</p>
                      <span className="inline-flex items-center gap-1 mt-4 text-orange text-sm font-heading font-semibold group-hover:gap-2 transition-all">
                        Read Article <ArrowRight size={14} />
                      </span>
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerContainer>

          {featuredGuide && (
            <div className="mt-16 rounded-[1.8rem] border border-light-gray bg-off-white/85 p-8 shadow-sm md:p-10">
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-orange">Next step in the funnel</p>
              <div className="mt-3 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                <div className="max-w-2xl">
                  <h2 className="font-heading text-3xl font-bold text-deep-black">Turn readers into warm leads with a free guide</h2>
                  <p className="mt-3 font-body text-mid-gray leading-8">Every strong article should lead to one deeper learning asset. That is how content starts converting.</p>
                </div>
                <Link to={`/guides/${featuredGuide.slug}`} className="inline-flex items-center gap-2 rounded-full bg-orange px-6 py-3 text-sm font-heading font-bold text-primary-foreground transition-colors hover:bg-orange-dark">
                  Open Free Guide <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Blog;
