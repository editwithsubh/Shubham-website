import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { useAuth } from "@/lib/auth";

const Login = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = (location.state as { from?: string } | null)?.from || "/dashboard";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    signIn(email, name);
    navigate(redirectTo, { replace: true });
  };

  return (
    <section className="section-dark min-h-screen pt-32 pb-20">
      <div className="mx-auto max-w-[1100px] px-6 md:px-12">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <ScrollReveal>
            <div className="max-w-md">
              <p className="font-handwritten text-xl text-orange">creator account</p>
              <h1 className="mt-3 font-display text-5xl tracking-wider text-off-white md:text-7xl">LOG IN</h1>
              <p className="mt-6 font-body text-base leading-8 text-mid-gray">
                Access your purchased guides, keep reading premium content, and manage your creator learning library in one place.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <div className="rounded-[2rem] border border-white/10 bg-near-black p-8 shadow-[0_24px_70px_rgba(0,0,0,0.35)] md:p-10">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="mb-2 block text-[11px] font-mono uppercase tracking-[0.18em] text-off-white/55">Name</label>
                  <input value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-2xl border border-white/10 bg-deep-black px-4 py-3 text-off-white outline-none focus:border-orange" placeholder="Your name" />
                </div>
                <div>
                  <label className="mb-2 block text-[11px] font-mono uppercase tracking-[0.18em] text-off-white/55">Email</label>
                  <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-2xl border border-white/10 bg-deep-black px-4 py-3 text-off-white outline-none focus:border-orange" placeholder="hello@you.com" />
                </div>
                <button type="submit" className="inline-flex items-center rounded-full bg-orange px-6 py-3 text-sm font-heading font-bold text-primary-foreground transition-colors hover:bg-orange-dark">
                  Continue
                </button>
                <p className="text-sm font-body leading-7 text-mid-gray">
                  This is a local auth flow for now. Real email or Google auth can be connected next through Supabase, Clerk, or Firebase.
                </p>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default Login;
