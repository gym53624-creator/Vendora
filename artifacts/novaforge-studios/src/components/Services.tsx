import { motion } from "framer-motion";
import { Monitor, LayoutTemplate, ShoppingCart, RefreshCw, BarChart, Search, Target, MessagesSquare } from "lucide-react";

export function Services() {
  const webServices = [
    {
      icon: <Monitor className="w-6 h-6 text-white" />,
      title: "Business Websites",
      description: "Custom sites built to convert visitors into customers. Starting at $500.",
      gradient: "from-blue-500 to-cyan-400"
    },
    {
      icon: <LayoutTemplate className="w-6 h-6 text-white" />,
      title: "Landing Pages",
      description: "Single-page funnels built to capture leads fast.",
      gradient: "from-blue-500 to-cyan-400"
    },
    {
      icon: <ShoppingCart className="w-6 h-6 text-white" />,
      title: "E-commerce Stores",
      description: "Sell online with a store that's fast, clean, and easy to manage.",
      gradient: "from-blue-500 to-cyan-400"
    },
    {
      icon: <RefreshCw className="w-6 h-6 text-white" />,
      title: "Website Redesigns",
      description: "We rebuild outdated sites into modern assets that work.",
      gradient: "from-blue-500 to-cyan-400"
    }
  ];

  const marketingServices = [
    {
      icon: <Target className="w-6 h-6 text-white" />,
      title: "Meta Ads",
      description: "Targeted ad campaigns on Facebook & Instagram that bring real buyers to your business.",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: <Search className="w-6 h-6 text-white" />,
      title: "Google Ads",
      description: "Show up when people are already searching for what you sell.",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: <MessagesSquare className="w-6 h-6 text-white" />,
      title: "Social Media Management",
      description: "Consistent posting and strategy to build your audience.",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: <BarChart className="w-6 h-6 text-white" />,
      title: "SEO",
      description: "Long-term organic growth so customers find you without paid ads.",
      gradient: "from-purple-500 to-pink-500"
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
            Comprehensive digital solutions tailored to grow your brand and revenue.
          </motion.p>
        </div>

        <div className="mb-16">
          <h3 className="text-2xl font-bold mb-8 text-center text-cyan-400">Web Design Services</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {webServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="p-8 rounded-3xl bg-card border border-white/5 hover:border-cyan-400/30 transition-all duration-300 group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className={`w-14 h-14 rounded-2xl mb-6 flex items-center justify-center bg-gradient-to-br ${service.gradient} shadow-lg shadow-black/20`}>
                  {service.icon}
                </div>
                
                <h3 className="text-xl font-bold mb-3 text-white group-hover:text-cyan-400 transition-colors">{service.title}</h3>
                <p className="text-white/60 leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold mb-8 text-center text-primary">Marketing Services</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {marketingServices.map((service, index) => (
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
      </div>
    </section>
  );
}
