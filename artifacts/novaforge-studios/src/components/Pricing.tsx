import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const websitePlans = [
  {
    name: "Starter",
    price: "$500",
    description: "Perfect for establishing a premium online presence.",
    badge: null,
    features: [
      "Basic business website",
      "Mobile Responsive",
      "Contact Form",
      "WhatsApp Integration",
      "Basic SEO Setup",
      "Fast Loading",
    ],
  },
  {
    name: "Growth",
    price: "$1,000",
    description: "For businesses ready to scale with advanced features.",
    badge: "Most Popular",
    features: [
      "Multi-page with advanced features",
      "Advanced Animations",
      "Blog / News Section",
      "Google Analytics Setup",
      "Advanced SEO Package",
      "Social Media Integration",
      "Priority Support",
    ],
  },
  {
    name: "Premium",
    price: "$1,500",
    description: "The ultimate package for serious businesses.",
    badge: "Best Value",
    features: [
      "Full-featured with e-commerce or booking",
      "Payment Integration",
      "Multi-language Support",
      "Speed Optimization",
      "3 Months Free Maintenance",
      "Dedicated Account Manager",
    ],
  },
];

const marketingPlans = [
  {
    name: "Starter",
    price: "$1,000",
    period: "/mo",
    description: "Essential marketing to start driving traffic.",
    badge: null,
    features: [
      "1 Platform (Meta or Google)",
      "Ad spend up to $500",
      "Monthly reporting",
      "Campaign setup & management",
      "2 ad creatives/month",
    ],
  },
  {
    name: "Growth",
    price: "$1,500",
    period: "/mo",
    description: "Scale your reach with multi-channel campaigns.",
    badge: "Most Popular",
    features: [
      "2 Platforms (Meta + Google)",
      "Ad spend up to $1,000",
      "Bi-weekly reporting",
      "A/B testing",
      "4 ad creatives/month",
      "Dedicated account manager",
    ],
  },
  {
    name: "Scale",
    price: "$2,500",
    period: "/mo",
    description: "Aggressive growth for established businesses.",
    badge: "Best Results",
    features: [
      "All platforms",
      "Ad spend up to $2,500",
      "Weekly reporting",
      "Full funnel strategy",
      "Unlimited creatives",
      "Landing page optimization",
      "Priority support",
    ],
  },
];

export function Pricing() {
  const [activeTab, setActiveTab] = useState<"website" | "marketing">("website");

  const plans = activeTab === "website" ? websitePlans : marketingPlans;

  return (
    <section id="pricing" className="py-24 relative">
      <div className="absolute inset-0 bg-primary/5 blur-[100px] pointer-events-none rounded-full top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4" />

      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            Simple Pricing
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white/60 text-lg"
          >
            Transparent, straightforward pricing. No hidden fees.
          </motion.p>
        </div>

        <div className="flex justify-center mb-16">
          <div className="bg-white/5 p-1 rounded-full border border-white/10 flex">
            <button
              onClick={() => setActiveTab("website")}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                activeTab === "website"
                  ? "bg-primary text-white"
                  : "text-white/60 hover:text-white"
              }`}
            >
              Website Packages
            </button>
            <button
              onClick={() => setActiveTab("marketing")}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                activeTab === "marketing"
                  ? "bg-primary text-white"
                  : "text-white/60 hover:text-white"
              }`}
            >
              Marketing Packages
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => {
            const isPopular = plan.badge === "Most Popular" || plan.badge === "Best Results";
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative rounded-3xl p-[1px] ${isPopular ? "bg-gradient-to-b from-primary via-primary/50 to-transparent scale-105" : "bg-gradient-to-b from-white/10 to-transparent"}`}
              >
                <div className="bg-card rounded-3xl p-8 relative overflow-hidden h-full flex flex-col">
                  {plan.badge && (
                    <div className="absolute top-4 right-4">
                      <div className={`px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full border ${isPopular ? "text-primary bg-primary/10 border-primary/20" : "text-cyan-400 bg-cyan-400/10 border-cyan-400/20"}`}>
                        {plan.badge}
                      </div>
                    </div>
                  )}

                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-white/50 mb-6 text-sm">{plan.description}</p>

                  <div className="mb-8 flex items-baseline">
                    <span className="text-5xl font-extrabold text-white">{plan.price}</span>
                    <span className="text-white/50 ml-2">{plan.period || "/ project"}</span>
                  </div>

                  <div className="space-y-3 mb-10 flex-1">
                    {plan.features.map((feat, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3 text-primary" />
                        </div>
                        <span className="text-white/80 text-sm">{feat}</span>
                      </div>
                    ))}
                  </div>

                  <Button
                    size="lg"
                    className={`w-full h-12 text-base font-bold rounded-xl ${isPopular ? "bg-white text-black hover:bg-white/90" : "bg-primary/20 text-white hover:bg-primary/30 border border-primary/30"}`}
                    onClick={() => window.open("https://wa.me/14587870277", "_blank")}
                    data-testid={`button-pricing-${plan.name.toLowerCase()}`}
                  >
                    Start a Project
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="text-center mt-8 space-y-2">
          {activeTab === "marketing" && (
            <p className="text-cyan-400 text-sm font-medium">
              Trial campaign available for new clients. Ask us how.
            </p>
          )}
          <p className="text-white/40 text-sm">
            Final pricing depends on scope. Contact us for a custom quote.
          </p>
        </div>
      </div>
    </section>
  );
}
