import { motion } from "framer-motion";
import { PhoneCall, PenTool, CheckSquare, Rocket } from "lucide-react";

export function Process() {
  const steps = [
    { icon: <PhoneCall className="w-6 h-6" />, title: "Discovery Call", desc: "We understand your business, goals, and brand identity to plan the perfect website." },
    { icon: <PenTool className="w-6 h-6" />, title: "Design & Build", desc: "Our team crafts a premium, custom design and builds the site with modern tech." },
    { icon: <CheckSquare className="w-6 h-6" />, title: "Review & Fixes", desc: "You review the site. We make revisions until you're 100% satisfied." },
    { icon: <Rocket className="w-6 h-6" />, title: "Launch", desc: "Your website goes live, fully optimized and ready to generate leads and sales." },
  ];

  return (
    <section id="process" className="py-24 relative bg-black/40">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            How It Works
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white/60 max-w-2xl mx-auto text-lg"
          >
            A streamlined, hassle-free process to get your business online fast.
          </motion.p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Connection Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-[2px] bg-white/10 -translate-y-1/2 z-0" />
          
          <div className="grid md:grid-cols-4 gap-12 md:gap-6 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-16 h-16 rounded-2xl bg-card border border-white/10 flex items-center justify-center mb-6 relative group-hover:border-primary transition-colors group-hover:shadow-[0_0_20px_rgba(124,58,237,0.3)]">
                  <div className="absolute -top-3 -right-3 w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center">
                    {index + 1}
                  </div>
                  <div className="text-cyan-400 group-hover:text-primary transition-colors">
                    {step.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">{step.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
