import { useMemo, useState } from "react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/animations/ScrollReveal";
import PortfolioCard from "@/components/PortfolioCard";
import { usePortfolioItems } from "@/hooks/use-sanity-content";

const categories = ["All", "YouTube", "Social Media", "Motion Graphics", "Ads"];

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const { data: projects = [] } = usePortfolioItems();

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory, projects]);

  return (
    <>
      <section className="section-dark pt-32 pb-16">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-[120px]">
          <ScrollReveal>
            <p className="font-handwritten text-xl text-orange mb-2">my work</p>
            <h1 className="font-display text-6xl md:text-8xl text-off-white tracking-wider">PORTFOLIO</h1>
            <p className="font-body text-mid-gray mt-4 max-w-lg">
              Premium project cards now pull from Sanity with uploaded thumbnails or automatic YouTube covers.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <div className="sticky top-16 md:top-20 z-30 bg-deep-black/90 backdrop-blur-lg border-b border-dark-gray">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-[120px] py-4 flex gap-3 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-heading font-semibold whitespace-nowrap transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-orange text-primary-foreground"
                  : "border border-dark-gray text-mid-gray hover:border-orange hover:text-orange"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <section className="section-dark py-16">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-[120px]">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.08}>
            {filteredProjects.map((project) => (
              <StaggerItem key={project._id}>
                <PortfolioCard item={project} />
              </StaggerItem>
            ))}
          </StaggerContainer>

          {filteredProjects.length === 0 && (
            <p className="py-12 text-center font-body text-mid-gray">No projects found in this category yet.</p>
          )}
        </div>
      </section>
    </>
  );
};

export default Portfolio;
