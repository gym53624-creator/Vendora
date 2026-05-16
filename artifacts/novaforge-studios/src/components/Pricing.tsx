import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Pricing() {
  const features = [
    "Full Website Design",
    "Mobile Responsive",
    "Contact Form",
    "WhatsApp Integration",
    "Basic SEO Setup",
    "Fast Loading",
  ];

  return (
    <section id="pricing" className="py-24 relative">
      <div className="absolute inset-0 bg-primary/5 blur-[100px] pointer-events-none rounded-full top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4" />
      
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-16">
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

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-lg mx-auto"
        >
          <div className="relative rounded-3xl p-[1px] bg-gradient-to-b from-primary via-primary/50 to-transparent">
            <div className="bg-card rounded-3xl p-8 md:p-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4">
                <div className="px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 rounded-full border border-primary/20">
                  Most Popular
                </div>
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-2">Starter Package</h3>
              <p className="text-white/50 mb-8">Perfect for establishing a premium online presence.</p>
              
              <div className="mb-8 flex items-baseline">
                <span className="text-5xl font-extrabold text-white">$500</span>
                <span className="text-white/50 ml-2">/ starting at</span>
              </div>
              
              <div className="space-y-4 mb-10">
                {features.map((feat, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-primary" />
                    </div>
                    <span className="text-white/80">{feat}</span>
                  </div>
                ))}
              </div>
              
              <Button 
                size="lg" 
                className="w-full h-14 text-base font-bold bg-white text-black hover:bg-white/90 rounded-xl"
                onClick={() => window.open("https://wa.me/14587870277", "_blank")}
              >
                Start My Website
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              
              <p className="text-center text-sm text-white/40 mt-4">
                Final pricing depends on project size and complexity.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
