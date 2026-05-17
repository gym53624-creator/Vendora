import { motion } from "framer-motion";
import { Star } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { useEffect } from "react";

export function Testimonials() {
  const testimonials = [
    { name: "Maria Chen", company: "Golden Garden Restaurant", text: "Vendora transformed our online presence completely. Our reservations tripled in the first month." },
    { name: "James Rodriguez", company: "Rodriguez Realty Group", text: "They delivered a stunning real estate site in just 5 days. Our leads went through the roof." },
    { name: "Aisha Thompson", company: "Glow Beauty Salon", text: "The most professional team I've worked with. Our booking system is flawless now." },
    { name: "Dr. Michael Park", company: "Bright Smile Dental", text: "Our patient inquiries doubled after the new website launched. Worth every penny." },
    { name: "Sofia Martinez", company: "Bloom Boutique", text: "The e-commerce site they built us generates sales while we sleep. Incredible ROI." },
    { name: "Kevin O'Brien", company: "Peak Performance Gym", text: "Signed up 40 new members in the first week after launch. The site is elite." },
    { name: "Priya Sharma", company: "Spice Route Catering", text: "Fast, professional, and the results speak for themselves. 5 stars." },
    { name: "David Washington", company: "WashCo Plumbing", text: "I was skeptical about investing in a website but it paid for itself in 2 weeks." },
    { name: "Elena Dubois", company: "Maison Fleuri", text: "They understood our brand perfectly and delivered beyond our expectations." },
    { name: "Carlos Mendez", company: "TechStart Solutions", text: "Top tier agency. Our conversion rate increased by 340% after the redesign." },
    { name: "Farida Al-Hassan", company: "Bloom Skincare", text: "Vendora ran our Meta ads for 6 weeks and we 4x'd our online sales. The reporting was crystal clear and results were real." },
    { name: "Tom Bradley", company: "Bradley's HVAC", text: "Our Google Ads campaign brought in 40 leads in the first month. Best marketing investment we've ever made." },
    { name: "Natasha Rivera", company: "Luxe Events Co.", text: "We hired Vendora for both our website and ads. Total game changer. Revenue up 60% in 90 days." },
  ];

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, dragFree: true });

  useEffect(() => {
    if (!emblaApi) return;
    let animationId: number;
    let startTime: number | null = null;
    
    const play = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      
      emblaApi.scrollNext();
      animationId = requestAnimationFrame(play);
    };
    
    // Very slow auto scroll
    const interval = setInterval(() => {
      emblaApi.scrollNext();
    }, 3000);

    return () => clearInterval(interval);
  }, [emblaApi]);

  return (
    <section className="py-24 relative overflow-hidden bg-black/40">
      <div className="container mx-auto px-4 text-center mb-16">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-bold mb-4"
        >
          Client Success Stories
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-white/60 text-lg max-w-2xl mx-auto"
        >
          Don't just take our word for it.
        </motion.p>
      </div>

      <div className="relative max-w-7xl mx-auto px-4">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-6 py-4">
            {testimonials.map((testial, idx) => (
              <div key={idx} className="flex-[0_0_85%] md:flex-[0_0_40%] lg:flex-[0_0_30%] min-w-0">
                <div className="bg-card border border-white/10 p-8 rounded-2xl h-full flex flex-col justify-between">
                  <div>
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                      ))}
                    </div>
                    <p className="text-white/80 italic mb-6">"{testial.text}"</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-white">{testial.name}</h4>
                    <p className="text-sm text-cyan-400">{testial.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Gradients to fade edges */}
        <div className="absolute top-0 left-0 bottom-0 w-20 md:w-40 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 bottom-0 w-20 md:w-40 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
      </div>
    </section>
  );
}
