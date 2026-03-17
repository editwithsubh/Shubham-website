import { useMemo, useState } from "react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/animations/ScrollReveal";
import GuideCard from "@/components/GuideCard";
import { useGuides } from "@/hooks/use-sanity-content";

const filters = ["All", "Free", "Paid"];

const Resources = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const { data: guides = [] } = useGuides();

  const filteredGuides = useMemo(() => {
    if (activeFilter === "All") return guides;
    if (activeFilter === "Free") return guides.filter((guide) => guide.accessType === "free");
    return guides.filter((guide) => guide.accessType === "paid");
  }, [activeFilter, guides]);

  return (
    <>
      <section className="section-dark pt-32 pb-16">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-[120px]">
          <ScrollReveal>
            <p className="font-handwritten text-xl text-orange mb-2">value + monetization</p>
            <h1 className="font-display text-6xl md:text-8xl text-off-white tracking-wider">GUIDES</h1>
            <p className="font-body text-mid-gray mt-4 max-w-2xl">
              A structured knowledge library where free guides build trust and paid guides unlock advanced systems, deeper frameworks, and premium execution detail.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <div className="sticky top-16 md:top-20 z-30 bg-deep-black/90 backdrop-blur-lg border-b border-dark-gray">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-[120px] py-4 flex gap-3 overflow-x-auto">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 rounded-full text-sm font-heading font-semibold whitespace-nowrap transition-all ${
                activeFilter === filter ? "bg-orange text-primary-foreground" : "border border-dark-gray text-mid-gray hover:border-orange hover:text-orange"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <section className="section-dark py-16">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-[120px]">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6" staggerDelay={0.08}>
            {filteredGuides.map((guide) => (
              <StaggerItem key={guide._id}>
                <GuideCard guide={guide} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </>
  );
};

export default Resources;
