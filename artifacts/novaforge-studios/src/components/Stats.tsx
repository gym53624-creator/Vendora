import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";

function Counter({ end, suffix = "", duration = 2 }) {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 });

  useEffect(() => {
    if (inView) {
      let start = 0;
      const increment = end / (duration * 60);
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.ceil(start));
        }
      }, 1000 / 60);
      return () => clearInterval(timer);
    }
  }, [inView, end, duration]);

  return (
    <div ref={ref} className="text-4xl md:text-5xl font-bold text-white mb-2">
      {count}
      {suffix}
    </div>
  );
}

export function Stats() {
  const stats = [
    { value: 1700, suffix: "+", label: "Projects Delivered" },
    { value: 4, suffix: "", label: "Years in Business" },
    { value: 500, suffix: "K+", label: "Generated for Clients" },
    { value: 98, suffix: "%", label: "Client Satisfaction" },
  ];

  return (
    <section className="py-20 relative z-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 rounded-2xl bg-card/50 backdrop-blur-md border border-white/5 text-center shadow-lg group hover:border-primary/50 transition-colors"
            >
              <Counter end={stat.value} suffix={stat.suffix} />
              <p className="text-sm md:text-base text-white/60 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
