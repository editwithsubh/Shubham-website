import { useState } from "react";
import { Instagram, Mail, MapPin, Send, Sparkles, Twitter } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

const projectTypes = [
  "YouTube Editing",
  "Social Media Content",
  "Motion Graphics",
  "Brand Ads",
  "Other",
];

const budgetRanges = ["₹5,000 - ₹10,000", "₹10,000 - ₹25,000", "₹25,000 - ₹50,000", "₹50,000+"];

const quickFacts = [
  { label: "Response time", value: "Within 24 hrs" },
  { label: "Based in", value: "Jaipur, India" },
  { label: "Best fit", value: "Creators + brands" },
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "",
    budget: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <section className="section-light min-h-screen overflow-hidden pt-28 pb-20 md:pt-32 md:pb-24">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-[120px]">
        <div className="relative overflow-hidden rounded-[2rem] border border-light-gray bg-off-white/80 shadow-[0_25px_70px_rgba(10,10,10,0.08)] backdrop-blur-sm">
          <div className="absolute -left-20 top-10 h-56 w-56 rounded-full bg-orange/12 blur-3xl" />
          <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-yellow-highlight/14 blur-3xl" />
          <div className="absolute inset-0 grid-paper opacity-60" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr]">
            <ScrollReveal direction="left">
              <div className="border-b border-light-gray/80 p-7 md:p-10 lg:border-b-0 lg:border-r lg:p-14 xl:p-16">
                <div className="max-w-xl">
                  <div className="inline-flex items-center gap-2 rounded-full border border-orange/20 bg-white/70 px-4 py-2 text-[11px] font-mono uppercase tracking-[0.24em] text-orange shadow-sm backdrop-blur-sm">
                    <Sparkles size={14} /> Start a project
                  </div>

                  <p className="mt-8 font-handwritten text-xl text-orange">let's build something cinematic</p>
                  <h1 className="mt-3 font-display text-5xl tracking-wider text-deep-black md:text-7xl xl:text-[88px] xl:leading-[0.92]">
                    GET IN
                    <br />
                    TOUCH
                  </h1>

                  <p className="mt-6 max-w-lg font-body text-base leading-relaxed text-mid-gray md:text-lg">
                    If you need sharper storytelling, stronger hooks, or motion graphics that feel premium, send the brief.
                    I will help shape it into content built for attention and results.
                  </p>

                  <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {quickFacts.map((fact) => (
                      <div key={fact.label} className="rounded-2xl border border-light-gray bg-white/75 p-4 shadow-sm backdrop-blur-sm">
                        <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-mid-gray">{fact.label}</p>
                        <p className="mt-2 font-heading text-sm font-bold text-deep-black">{fact.value}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-10 space-y-4">
                    <a
                      href="mailto:hello@editxsubh.com"
                      className="group flex items-center justify-between rounded-2xl border border-light-gray bg-white/80 px-5 py-4 transition-all duration-300 hover:-translate-y-1 hover:border-orange/40 hover:shadow-[0_16px_35px_rgba(255,107,53,0.12)]"
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-deep-black text-off-white transition-colors duration-300 group-hover:bg-orange">
                          <Mail size={18} />
                        </div>
                        <div>
                          <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-mid-gray">Email</p>
                          <p className="mt-1 font-heading text-sm font-bold text-deep-black">hello@editxsubh.com</p>
                        </div>
                      </div>
                      <span className="text-sm font-heading font-semibold text-orange">Write</span>
                    </a>

                    <div className="flex items-center justify-between rounded-2xl border border-light-gray bg-white/80 px-5 py-4 shadow-sm">
                      <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange text-primary-foreground">
                          <MapPin size={18} />
                        </div>
                        <div>
                          <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-mid-gray">Location</p>
                          <p className="mt-1 font-heading text-sm font-bold text-deep-black">Greater Jaipur Area, India</p>
                        </div>
                      </div>
                      <span className="text-sm font-heading font-semibold text-deep-black/70">Remote friendly</span>
                    </div>
                  </div>

                  <div className="mt-10 flex flex-wrap items-center gap-4">
                    {[
                      { icon: Instagram, href: "https://instagram.com/editxshubh", label: "Instagram" },
                      { icon: Twitter, href: "https://twitter.com/editxsubh", label: "Twitter / X" },
                    ].map(({ icon: Icon, href, label }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener"
                        className="inline-flex items-center gap-3 rounded-full border border-light-gray bg-white/75 px-5 py-3 text-sm font-heading font-semibold text-deep-black transition-all duration-300 hover:-translate-y-1 hover:border-orange/40 hover:text-orange"
                      >
                        <Icon size={16} /> {label}
                      </a>
                    ))}
                  </div>

                  <p className="mt-8 inline-block -rotate-1 rounded-full bg-yellow-highlight/55 px-4 py-2 font-handwritten text-lg text-deep-black shadow-sm">
                    Best inquiries include goal, style, timeline, and budget.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="bg-deep-black p-7 md:p-10 lg:p-14 xl:p-16">
                <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-near-black p-6 shadow-[0_24px_60px_rgba(0,0,0,0.35)] md:p-8">
                  <div className="absolute -right-10 top-0 h-40 w-40 rounded-full bg-orange/20 blur-3xl" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,107,53,0.12),transparent_40%)]" />

                  <div className="relative z-10">
                    <div className="mb-8 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-orange">Project form</p>
                        <h2 className="mt-2 font-heading text-2xl font-bold text-off-white md:text-3xl">Tell me what you are building</h2>
                      </div>
                      <div className="hidden h-11 w-11 items-center justify-center rounded-full border border-orange/25 bg-orange/10 text-orange md:flex">
                        <Send size={18} />
                      </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        <div className="space-y-2">
                          <label className="text-[11px] font-mono uppercase tracking-[0.18em] text-off-white/55">Your Name</label>
                          <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full rounded-2xl border border-white/10 bg-deep-black/70 px-4 py-3.5 font-body text-off-white outline-none transition-all duration-300 placeholder:text-mid-gray/70 focus:border-orange focus:ring-2 focus:ring-orange/20"
                            placeholder="Shubham Sharma"
                          />
                        </div>

                        <div className="space-y-2">
                          <label className="text-[11px] font-mono uppercase tracking-[0.18em] text-off-white/55">Email Address</label>
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full rounded-2xl border border-white/10 bg-deep-black/70 px-4 py-3.5 font-body text-off-white outline-none transition-all duration-300 placeholder:text-mid-gray/70 focus:border-orange focus:ring-2 focus:ring-orange/20"
                            placeholder="hello@brand.com"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        <div className="space-y-2">
                          <label className="text-[11px] font-mono uppercase tracking-[0.18em] text-off-white/55">Project Type</label>
                          <select
                            value={formData.projectType}
                            onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                            className="w-full appearance-none rounded-2xl border border-white/10 bg-deep-black/70 px-4 py-3.5 font-body text-off-white outline-none transition-all duration-300 focus:border-orange focus:ring-2 focus:ring-orange/20"
                          >
                            <option value="" className="bg-near-black">Select a project</option>
                            {projectTypes.map((type) => (
                              <option key={type} value={type} className="bg-near-black">
                                {type}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="space-y-2">
                          <label className="text-[11px] font-mono uppercase tracking-[0.18em] text-off-white/55">Budget Range</label>
                          <select
                            value={formData.budget}
                            onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                            className="w-full appearance-none rounded-2xl border border-white/10 bg-deep-black/70 px-4 py-3.5 font-body text-off-white outline-none transition-all duration-300 focus:border-orange focus:ring-2 focus:ring-orange/20"
                          >
                            <option value="" className="bg-near-black">Select budget</option>
                            {budgetRanges.map((range) => (
                              <option key={range} value={range} className="bg-near-black">
                                {range}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[11px] font-mono uppercase tracking-[0.18em] text-off-white/55">Project Brief</label>
                        <textarea
                          required
                          rows={6}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="w-full resize-none rounded-[1.4rem] border border-white/10 bg-deep-black/70 px-4 py-4 font-body text-off-white outline-none transition-all duration-300 placeholder:text-mid-gray/70 focus:border-orange focus:ring-2 focus:ring-orange/20"
                          placeholder="Tell me about your content style, deliverables, timeline, references, and what success looks like."
                        />
                      </div>

                      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                        <p className="max-w-xs text-sm font-body leading-relaxed text-off-white/55">
                          Share as much context as you can. Strong briefs usually get faster, sharper replies.
                        </p>

                        <button
                          type="submit"
                          className="inline-flex items-center justify-center gap-2 rounded-full bg-orange px-7 py-3.5 font-heading text-sm font-bold text-primary-foreground transition-all duration-300 hover:scale-[1.03] hover:bg-orange-dark"
                        >
                          Send Message <Send size={16} />
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
