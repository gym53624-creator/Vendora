import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function FAQ() {
  const faqs = [
    {
      q: "How long does it take to build my website?",
      a: "Most websites are completed in 3–7 business days depending on complexity."
    },
    {
      q: "Do you redesign existing websites?",
      a: "Yes, we specialize in transforming outdated websites into modern, high-converting designs."
    },
    {
      q: "Is SEO included in the package?",
      a: "Yes, basic on-page SEO setup is included with every website we build."
    },
    {
      q: "Can I request changes after the site is built?",
      a: "Absolutely. We include a revision round to ensure you're 100% satisfied."
    },
    {
      q: "Do you offer ongoing support?",
      a: "Yes, we offer maintenance and support packages to keep your site running perfectly."
    },
    {
      q: "Why should I invest in a professional website?",
      a: "Your website is your 24/7 salesperson. A professional site builds trust and converts visitors into paying customers."
    }
  ];

  return (
    <section className="py-24 relative bg-black/40">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            Frequently Asked Questions
          </motion.h2>
          <p className="text-white/60 text-lg">Got questions? We've got answers.</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-card border border-white/10 rounded-lg px-6 data-[state=open]:border-primary/50 transition-colors"
              >
                <AccordionTrigger className="text-left font-semibold text-lg hover:text-primary transition-colors py-6">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-white/60 pb-6 leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
