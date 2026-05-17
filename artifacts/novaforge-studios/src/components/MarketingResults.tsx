import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function MarketingResults() {
  const campaigns = [
    {
      client: "Golden Garden Restaurant",
      platform: "Facebook + Instagram Ads",
      campaign: "Table Reservations Drive",
      stats: [
        { label: "Reach", value: "48,200" },
        { label: "Clicks", value: "1,840" },
        { label: "Cost Per Click", value: "$0.42" },
        { label: "Bookings Generated", value: "312" },
      ],
      spend: "$800",
      revenue: "~$9,400",
      color: "bg-blue-500",
      textColor: "text-blue-400"
    },
    {
      client: "Glow Beauty Salon",
      platform: "Instagram Ads",
      campaign: "Summer Bookings Campaign",
      stats: [
        { label: "Reach", value: "31,500" },
        { label: "Clicks", value: "2,100" },
        { label: "Cost Per Click", value: "$0.38" },
        { label: "Appointments", value: "184" },
      ],
      spend: "$600",
      revenue: "~$5,520",
      color: "bg-pink-500",
      textColor: "text-pink-400"
    },
    {
      client: "WashCo Plumbing",
      platform: "Google Ads",
      campaign: "Emergency Plumbing Keywords",
      stats: [
        { label: "Impressions", value: "22,400" },
        { label: "Clicks", value: "890" },
        { label: "CTR", value: "3.97%" },
        { label: "Leads Generated", value: "67" },
      ],
      spend: "$750",
      revenue: "Avg Job $380",
      color: "bg-green-500",
      textColor: "text-green-400"
    }
  ];

  return (
    <section id="results" className="py-24 relative bg-black/60">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            Real Results From Real Campaigns
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white/60 max-w-xl mx-auto text-lg"
          >
            Here's what our clients actually got.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {campaigns.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col"
            >
              <div className="p-6 border-b border-white/10 flex-1">
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${card.color} text-white`}>
                    {card.platform}
                  </span>
                </div>
                <h4 className="text-sm font-medium text-white/50 mb-1">{card.campaign}</h4>
                <h3 className="text-xl font-bold text-white mb-6">{card.client}</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  {card.stats.map((stat, i) => (
                    <div key={i}>
                      <p className="text-xs text-white/40 mb-1">{stat.label}</p>
                      <p className="font-semibold text-white">{stat.value}</p>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="bg-white/5 p-6 flex justify-between items-center border-t border-white/5">
                <div>
                  <p className="text-xs text-white/40 mb-1">Ad Spend</p>
                  <p className="font-bold text-white">{card.spend}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-white/40 mb-1">Revenue Generated</p>
                  <p className={`font-bold ${card.textColor}`}>{card.revenue}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Button
            size="lg"
            className="h-14 px-8 text-base bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full shadow-[0_0_20px_rgba(37,211,102,0.3)]"
            onClick={() => window.open("https://wa.me/14587870277", "_blank")}
          >
            Want results like this? Let's talk
            <MessageCircle className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
