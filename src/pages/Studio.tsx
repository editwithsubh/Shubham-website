import { Link } from "react-router-dom";
import { Studio } from "sanity";
import { deskTool } from "sanity/desk";
import { visionTool } from "@sanity/vision";
import { sanityConfig, isSanityConfigured } from "@/lib/sanity/config";
import { schemaTypes } from "@/sanity/schemaTypes";

const studioConfig = {
  basePath: "/studio",
  projectId: sanityConfig.projectId || "missing-project-id",
  dataset: sanityConfig.dataset,
  title: sanityConfig.studioTitle,
  schema: { types: schemaTypes },
  plugins: [deskTool(), visionTool()],
};

const StudioPage = () => {
  if (!isSanityConfigured) {
    return (
      <section className="section-dark min-h-screen pt-28 pb-16">
        <div className="max-w-3xl mx-auto px-6 md:px-12">
          <p className="font-handwritten text-xl text-orange mb-3">studio setup</p>
          <h1 className="font-display text-5xl md:text-7xl tracking-wider text-off-white">CONNECT SANITY</h1>
          <p className="mt-5 text-mid-gray font-body leading-relaxed">
            The website is ready for Sanity, but this local app still needs your project credentials.
            Copy <code>.env.example</code> to <code>.env</code> and add the Sanity project ID you created.
          </p>
          <div className="mt-8 rounded-2xl border border-dark-gray bg-near-black p-6 space-y-4">
            <div>
              <p className="font-heading font-semibold text-off-white">Needed values</p>
              <p className="text-sm text-mid-gray mt-2"><code>VITE_SANITY_PROJECT_ID</code>, <code>VITE_SANITY_DATASET</code>, and optionally <code>VITE_SANITY_STUDIO_TITLE</code>.</p>
            </div>
            <div>
              <p className="font-heading font-semibold text-off-white">After adding them</p>
              <p className="text-sm text-mid-gray mt-2">Restart <code>npm run dev</code> and open <code>/studio</code> again. Your blog, portfolio, products, and resources will be managed there.</p>
            </div>
            <Link to="/" className="inline-flex items-center rounded-full bg-orange px-5 py-2.5 text-sm font-heading font-semibold text-primary-foreground transition-colors hover:bg-orange-dark">
              Back to site
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return <Studio config={studioConfig} />;
};

export default StudioPage;
