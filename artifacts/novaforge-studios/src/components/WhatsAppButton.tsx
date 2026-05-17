import { MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export function WhatsAppButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show button after scrolling down 300px
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2"
        >
          <div className="bg-white text-black px-4 py-2 rounded-lg text-sm font-semibold shadow-xl hidden md:block">
            Need a website or ads? Chat with us!
            <div className="absolute right-6 -bottom-2 w-4 h-4 bg-white rotate-45 transform" />
          </div>
          <button
            onClick={() => window.open("https://wa.me/14587870277", "_blank")}
            className="w-16 h-16 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full flex items-center justify-center shadow-[0_4px_20px_rgba(37,211,102,0.4)] transition-transform hover:scale-110 relative"
          >
            <span className="absolute inset-0 rounded-full border-2 border-[#25D366] animate-ping opacity-75" />
            <MessageCircle className="w-8 h-8" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
