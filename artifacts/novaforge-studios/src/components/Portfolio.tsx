import { motion } from "framer-motion";

import img1 from "@assets/IMG_7573_1779001264777.jpeg";
import img2 from "@assets/IMG_7574_1779001264777.jpeg";
import img3 from "@assets/IMG_7575_1779001264777.jpeg";

export function Portfolio() {
  const projects = [
    { title: "Flowblox: Team Collaboration Platform", category: "SaaS / Web App", image: img1 },
    { title: "IgnitePulse: E-commerce Store", category: "E-commerce", image: img2 },
    { title: "Phlox: Electronics Brand", category: "Product & Retail", image: img3 },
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
              A selection of recent projects. Each site is custom-built to convert visitors into paying customers.
            </motion.p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group cursor-pointer block"
              data-testid={`card-portfolio-${index}`}
            >
              <div className="relative overflow-hidden rounded-2xl aspect-[4/3] mb-4 bg-card border border-white/10">
                <div className="absolute top-4 left-4 z-20">
                  <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-black bg-white/90 backdrop-blur-sm rounded-full shadow-lg">
                    Real Client Work
                  </span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-10" />
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">{project.title}</h3>
              <p className="text-primary/80 text-sm font-medium mt-1">{project.category}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
