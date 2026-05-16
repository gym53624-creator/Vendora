import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { MessageSquare, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  business: z.string().min(2, "Business name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(5, "Phone number is required"),
  message: z.string().min(10, "Message is too short"),
});

export function Contact() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      business: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    const text = `Hi NovaForge Studios!%0A%0A*Name:* ${values.name}%0A*Business:* ${values.business}%0A*Email:* ${values.email}%0A*Phone:* ${values.phone}%0A%0A*Message:* ${values.message}`;
    window.open(`https://wa.me/14587870277?text=${text}`, "_blank");
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="absolute inset-0 bg-primary/5 blur-[120px] pointer-events-none rounded-full top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-1/2 h-full" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6">Let's Build Your <span className="text-primary">Website</span></h2>
            <p className="text-white/60 text-lg mb-12">
              Ready to elevate your digital presence? Fill out the form or chat with us directly on WhatsApp to get started immediately.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-card border border-white/10 flex items-center justify-center text-primary shrink-0">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white">WhatsApp Direct</h4>
                  <a href="https://wa.me/14587870277" target="_blank" rel="noreferrer" className="text-white/60 hover:text-cyan-400 transition-colors">+1 (458) 787-0277</a>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-card border border-white/10 flex items-center justify-center text-primary shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white">Email Us</h4>
                  <a href="mailto:hello@novaforgestudios.com" className="text-white/60 hover:text-cyan-400 transition-colors">hello@novaforgestudios.com</a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-card border border-white/10 flex items-center justify-center text-primary shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white">Global Agency</h4>
                  <p className="text-white/60">Serving clients worldwide</p>
                </div>
              </div>
            </div>
            
            <div className="mt-12">
              <Button 
                size="lg" 
                className="h-16 px-8 text-base bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-xl shadow-[0_0_20px_rgba(37,211,102,0.3)] w-full sm:w-auto"
                onClick={() => window.open("https://wa.me/14587870277", "_blank")}
              >
                <Phone className="w-5 h-5 mr-3" />
                Chat on WhatsApp Now
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card border border-white/10 rounded-3xl p-8 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] pointer-events-none" />
            
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 relative z-10">
                <div className="grid grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/80">Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" {...field} className="bg-white/5 border-white/10 focus-visible:ring-primary h-12" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="business"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/80">Business Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Acme Corp" {...field} className="bg-white/5 border-white/10 focus-visible:ring-primary h-12" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/80">Email Address</FormLabel>
                        <FormControl>
                          <Input placeholder="john@example.com" {...field} className="bg-white/5 border-white/10 focus-visible:ring-primary h-12" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/80">Phone / WhatsApp</FormLabel>
                        <FormControl>
                          <Input placeholder="+1 234 567 8900" {...field} className="bg-white/5 border-white/10 focus-visible:ring-primary h-12" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/80">Project Details</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Tell us about your business and what kind of website you need..." 
                          className="bg-white/5 border-white/10 focus-visible:ring-primary min-h-[120px] resize-none"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" size="lg" className="w-full h-14 text-base font-bold bg-white text-black hover:bg-white/90">
                  Send via WhatsApp
                  <MessageSquare className="ml-2 w-5 h-5" />
                </Button>
              </form>
            </Form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
