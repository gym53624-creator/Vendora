import { motion } from "framer-motion";
import { Zap, Diamond, Smartphone, Search, Target, DollarSign } from "lucide-react";

export function WhyUs() {
  const features = [
    { icon: <Zap className="w-5 h-5" />, title: "Fast Delivery (3–7 Days)", desc: "We launch your high-quality site in days, not months." },
    { icon: <Diamond className="w-5 h-5" />, title: "Premium Custom Design", desc: "No cheap templates. Bespoke aesthetics for your brand." },
    { icon: <Smartphone className="w-5 h-5" />, title: "Mobile First Development", desc: "Flawless experience on every device and screen size." },
    { icon: <Search className="w-5 h-5" />, title: "SEO Optimized Structure", desc: "Built with best practices so customers can find you." },
    { icon: <Target className="w-5 h-5" />, title: "Conversion Focused Layout", desc: "Strategic design that turns visitors into leads." },
    { icon: <DollarSign className="w-5 h-5" />, title: "Affordable Premium Pricing", desc: "Agency-level quality starting at just $500." },
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-black/40">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/3"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
              Why Choose <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-400">NovaForge?</span>
            </h2>
            <p className="text-white/60 text-lg mb-8">
              We don't just build websites. We build powerful digital assets that work 24/7 to grow your business, elevate your brand, and outshine your competitors.
            </p>
          </motion.div>

          <div className="lg:w-2/3 grid sm:grid-cols-2 gap-4 md:gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex items-start gap-4 p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-colors"
              >
                <div className="p-3 rounded-lg bg-primary/10 text-primary shrink-0">
                  {feature.icon}
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">{feature.title}</h4>
                  <p className="text-sm text-white/50">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
