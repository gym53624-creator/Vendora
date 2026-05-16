import { motion } from "framer-motion";
import { Instagram as InstaIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Instagram() {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6 text-center md:text-left">
          <div>
            <h2 className="text-3xl font-bold mb-2 text-white">Follow Our Journey</h2>
            <p className="text-white/60">@novaforgestudios on Instagram</p>
          </div>
          <Button 
            variant="outline" 
            className="border-white/20 hover:bg-white/5 bg-transparent rounded-full px-6"
            onClick={() => window.open("https://www.instagram.com/novaforgestudios_?igsh=MWNvYjQ4dnJvcXlqbQ%3D%3D&utm_source=qr", "_blank")}
          >
            <InstaIcon className="w-5 h-5 mr-2" />
            Follow Us
          </Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="aspect-square rounded-xl overflow-hidden relative group cursor-pointer"
              onClick={() => window.open("https://www.instagram.com/novaforgestudios_?igsh=MWNvYjQ4dnJvcXlqbQ%3D%3D&utm_source=qr", "_blank")}
            >
              <div className={`w-full h-full bg-gradient-to-br ${
                ['from-purple-600 to-blue-600', 'from-cyan-500 to-blue-500', 'from-violet-500 to-fuchsia-500', 'from-blue-600 to-indigo-600', 'from-fuchsia-600 to-pink-600', 'from-teal-400 to-cyan-500'][i]
              } opacity-80 group-hover:opacity-100 transition-opacity duration-300`} />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <InstaIcon className="w-8 h-8 text-white" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
