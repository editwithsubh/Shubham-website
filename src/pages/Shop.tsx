import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/animations/ScrollReveal";
import { ShoppingBag } from "lucide-react";
import { useProducts } from "@/hooks/use-sanity-content";

const Shop = () => {
  const { data: products = [] } = useProducts();

  return (
    <>
      <section className="section-dark pt-32 pb-16">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-[120px]">
          <ScrollReveal>
            <p className="font-handwritten text-xl text-orange mb-2">digital products</p>
            <h1 className="font-display text-6xl md:text-8xl text-off-white tracking-wider">SHOP</h1>
            <p className="font-body text-mid-gray mt-4 max-w-lg">
              Premium templates, guides, and creator toolkits managed from Sanity.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-dark py-16">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-[120px]">
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" staggerDelay={0.08}>
            {products.map((product, i) => (
              <StaggerItem key={product._id || i}>
                <div className="group bg-near-black rounded-xl overflow-hidden border border-dark-gray hover:-translate-y-2 hover:shadow-xl hover:shadow-orange/10 transition-all duration-300 h-full">
                  <div className="aspect-[4/3] bg-dark-gray relative overflow-hidden">
                    <div className="absolute inset-0 grid-paper opacity-20" />
                    {product.tag && (
                      <span className="absolute top-3 right-3 px-3 py-1 bg-orange text-primary-foreground text-xs font-mono uppercase rounded-full">
                        {product.tag}
                      </span>
                    )}
                  </div>
                  <div className="p-5 flex h-[calc(100%-0px)] flex-col">
                    <span className="font-handwritten text-sm text-orange">{product.category}</span>
                    <h3 className="font-heading font-bold text-sm text-off-white group-hover:text-orange transition-colors mt-2">
                      {product.title}
                    </h3>
                    <p className="font-body text-sm text-mid-gray mt-3 flex-1 leading-relaxed">{product.description}</p>
                    <div className="mt-5 flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 text-orange text-sm font-heading font-semibold">
                        <ShoppingBag size={14} /> Buy Now
                      </span>
                      <p className="font-display text-2xl text-orange">{product.formattedPrice || product.price}</p>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </>
  );
};

export default Shop;
