import { Link, Navigate } from "react-router-dom";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import GuideCard from "@/components/GuideCard";
import { useAuth } from "@/lib/auth";
import { useGuides } from "@/hooks/use-sanity-content";

const Dashboard = () => {
  const { user, purchases, signOut } = useAuth();
  const { data: guides = [] } = useGuides();

  if (!user) {
    return <Navigate to="/login" replace state={{ from: "/dashboard" }} />;
  }

  const purchasedGuides = guides.filter((guide) => purchases.includes(guide.slug || ""));

  return (
    <section className="section-dark min-h-screen pt-32 pb-20">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12 lg:px-[120px]">
        <ScrollReveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-handwritten text-xl text-orange">welcome back</p>
              <h1 className="mt-2 font-display text-5xl tracking-wider text-off-white md:text-7xl">DASHBOARD</h1>
              <p className="mt-4 max-w-2xl font-body text-base leading-8 text-mid-gray">
                Your learning library, purchases, and premium content live here.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/resources" className="rounded-full border border-orange px-5 py-2.5 text-sm font-heading font-semibold text-orange transition-colors hover:bg-orange hover:text-primary-foreground">
                Explore guides
              </Link>
              <button onClick={signOut} className="rounded-full border border-white/10 px-5 py-2.5 text-sm font-heading font-semibold text-off-white transition-colors hover:border-orange hover:text-orange">
                Log out
              </button>
            </div>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[320px_1fr]">
          <div className="rounded-[1.75rem] border border-white/10 bg-near-black p-6 shadow-[0_18px_50px_rgba(0,0,0,0.24)]">
            <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-mid-gray">Account</p>
            <h2 className="mt-3 font-heading text-2xl font-bold text-off-white">{user.name}</h2>
            <p className="mt-1 font-body text-sm text-mid-gray">{user.email}</p>
            <div className="mt-8 rounded-2xl border border-orange/20 bg-orange/8 p-4">
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-orange">My purchases</p>
              <p className="mt-2 font-display text-4xl text-off-white">{purchases.length}</p>
            </div>
          </div>

          <div>
            <div className="mb-6 flex items-center justify-between">
              <h3 className="font-heading text-2xl font-bold text-off-white">Purchased guides</h3>
            </div>

            {purchasedGuides.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2">
                {purchasedGuides.map((guide) => (
                  <GuideCard key={guide._id} guide={guide} />
                ))}
              </div>
            ) : (
              <div className="rounded-[1.75rem] border border-dashed border-white/10 bg-near-black/60 p-8 text-center">
                <p className="font-heading text-xl font-bold text-off-white">No paid guides yet</p>
                <p className="mt-3 font-body text-mid-gray">Start with a free guide, then unlock the premium system when you are ready.</p>
                <Link to="/resources" className="mt-6 inline-flex rounded-full bg-orange px-6 py-3 text-sm font-heading font-bold text-primary-foreground transition-colors hover:bg-orange-dark">
                  Browse guides
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
