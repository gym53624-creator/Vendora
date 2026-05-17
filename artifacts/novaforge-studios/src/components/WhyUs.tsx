import { motion } from "framer-motion";
import { Zap, Target, LineChart, ShieldCheck, HeadphonesIcon, DollarSign } from "lucide-react";

export function WhyUs() {
  const features = [
    { icon: <Target className="w-5 h-5" />, title: "Results First", desc: "Every decision we make is tied to one goal: more customers for your business." },
    { icon: <ShieldCheck className="w-5 h-5" />, title: "No Long-Term Lock-ins", desc: "Month-to-month marketing. No 12-month contracts." },
    { icon: <Zap className="w-5 h-5" />, title: "Fast Turnaround", desc: "Websites live in 3–7 days. Ad campaigns launched in 48 hours." },
    { icon: <LineChart className="w-5 h-5" />, title: "Full Transparency", desc: "You see every dollar spent and every result earned. No black boxes." },
    { icon: <HeadphonesIcon className="w-5 h-5" />, title: "Dedicated Support", desc: "Direct WhatsApp access to your team — not a ticket queue." },
    { icon: <DollarSign className="w-5 h-5" />, title: "Affordable", desc: "Premium work at prices that make sense for growing businesses." },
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
              Why Businesses Choose <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-400">Vendora</span>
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
