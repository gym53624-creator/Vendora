import { motion } from "framer-motion";
import { Monitor, LayoutTemplate, ShoppingCart, RefreshCw, LineChart, Wrench } from "lucide-react";

export function Services() {
  const services = [
    {
      icon: <Monitor className="w-6 h-6 text-white" />,
      title: "Business Websites",
      description: "High-converting websites for local and online businesses built to establish authority.",
      gradient: "from-blue-500 to-cyan-400"
    },
    {
      icon: <LayoutTemplate className="w-6 h-6 text-white" />,
      title: "Landing Pages",
      description: "Sales-focused single pages designed specifically to capture leads and generate sales.",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: <ShoppingCart className="w-6 h-6 text-white" />,
      title: "E-commerce Websites",
      description: "Powerful online stores with seamless checkout experiences that sell products efficiently.",
      gradient: "from-orange-500 to-red-500"
    },
    {
      icon: <RefreshCw className="w-6 h-6 text-white" />,
      title: "Website Redesign",
      description: "Transform outdated, slow websites into modern, premium, high-converting digital assets.",
      gradient: "from-emerald-500 to-teal-400"
    },
    {
      icon: <LineChart className="w-6 h-6 text-white" />,
      title: "SEO Optimization",
      description: "Technical and on-page SEO setup to help your business rank higher on Google search results.",
      gradient: "from-yellow-500 to-orange-500"
    },
    {
      icon: <Wrench className="w-6 h-6 text-white" />,
      title: "Maintenance & Support",
      description: "Ongoing updates, security checks, and priority support to keep your site running perfectly.",
      gradient: "from-gray-400 to-gray-600"
    }
  ];

  return (
    <section id="services" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            What We Do
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white/60 max-w-2xl mx-auto text-lg"
          >
            Comprehensive web design solutions tailored to grow your brand and revenue.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="p-8 rounded-3xl bg-card border border-white/5 hover:border-primary/30 transition-all duration-300 group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className={`w-14 h-14 rounded-2xl mb-6 flex items-center justify-center bg-gradient-to-br ${service.gradient} shadow-lg shadow-black/20`}>
                {service.icon}
              </div>
              
              <h3 className="text-xl font-bold mb-3 text-white group-hover:text-primary transition-colors">{service.title}</h3>
              <p className="text-white/60 leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
