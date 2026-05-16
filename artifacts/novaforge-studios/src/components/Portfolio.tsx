import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

import imgRestaurant from "@/assets/images/portfolio-restaurant.png";
import imgRealEstate from "@/assets/images/portfolio-realestate.png";
import imgDental from "@/assets/images/portfolio-dental.png";
import imgFashion from "@/assets/images/portfolio-fashion.png";
import imgMarketing from "@/assets/images/portfolio-marketing.png";
import imgLocal from "@/assets/images/portfolio-local.png";

export function Portfolio() {
  const projects = [
    { title: "Luxury Restaurant Website", category: "Hospitality", image: imgRestaurant },
    { title: "Real Estate Agency Website", category: "Real Estate", image: imgRealEstate },
    { title: "Dental Clinic Website", category: "Healthcare", image: imgDental },
    { title: "Fashion Brand Store", category: "E-commerce", image: imgFashion },
    { title: "Marketing Agency Website", category: "B2B Services", image: imgMarketing },
    { title: "Local Business Landing Page", category: "Local Services", image: imgLocal },
  ];

  return (
    <section id="portfolio" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold mb-4"
            >
              Our Work
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-white/60 max-w-xl text-lg"
            >
              A selection of our recent projects. Each site is custom-designed to convert visitors into paying customers.
            </motion.p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group cursor-pointer block"
            >
              <div className="relative overflow-hidden rounded-2xl aspect-[4/3] mb-4 bg-card border border-white/10">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-10" />
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute bottom-4 right-4 z-20 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center">
                    <ExternalLink className="w-5 h-5" />
                  </div>
                </div>
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">{project.title}</h3>
              <p className="text-primary/80 text-sm font-medium">{project.category}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
