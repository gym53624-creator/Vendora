import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

function MetaDashboard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="rounded-xl overflow-hidden border border-white/10 shadow-2xl bg-[#f0f2f5] text-[#1c1e21] text-xs font-sans"
    >
      <div className="bg-[#1877f2] px-4 py-2.5 flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-white rounded flex items-center justify-center">
            <span className="text-[#1877f2] font-black text-[10px]">f</span>
          </div>
          <span className="text-white font-semibold text-sm">Ads Manager</span>
        </div>
        <span className="text-white/60 text-[10px] ml-auto">Golden Garden Restaurant</span>
      </div>

      <div className="bg-white px-4 py-2 border-b border-gray-200 flex items-center justify-between">
        <div className="flex gap-4 text-[11px] text-[#1877f2] font-medium">
          <span className="border-b-2 border-[#1877f2] pb-1">Campaigns</span>
          <span className="text-[#606770]">Ad Sets</span>
          <span className="text-[#606770]">Ads</span>
        </div>
        <span className="text-[10px] text-[#606770] bg-gray-100 rounded px-2 py-1">Apr 1 - Apr 30, 2025</span>
      </div>

      <div className="bg-white">
        <div className="grid grid-cols-6 text-[10px] text-[#606770] font-semibold uppercase tracking-wide px-4 py-2 border-b border-gray-100">
          <span className="col-span-2">Campaign Name</span>
          <span className="text-right">Reach</span>
          <span className="text-right">Impressions</span>
          <span className="text-right">Results</span>
          <span className="text-right">Amount Spent</span>
        </div>
        <div className="grid grid-cols-6 items-center px-4 py-3 border-b border-gray-50 hover:bg-gray-50">
          <div className="col-span-2 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 shrink-0"></span>
            <span className="font-medium text-[11px] text-[#1c1e21]">Local Restaurant Traffic</span>
          </div>
          <span className="text-right font-semibold text-[#1c1e21]">127,400</span>
          <span className="text-right font-semibold text-[#1c1e21]">284,600</span>
          <span className="text-right font-semibold text-[#1877f2]">3,840</span>
          <span className="text-right font-semibold text-[#1c1e21]">$3,570</span>
        </div>
        <div className="bg-gray-50 px-4 py-2 flex justify-between text-[10px] text-[#606770]">
          <span>Cost per Result: <span className="font-bold text-green-600">$0.93</span></span>
          <span>ROAS: <span className="font-bold text-green-600">8.4x</span></span>
          <span>Revenue Generated: <span className="font-bold text-green-600">$29,988</span></span>
        </div>
      </div>
    </motion.div>
  );
}

function InstagramDashboard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="rounded-xl overflow-hidden border border-white/10 shadow-2xl bg-[#f0f2f5] text-[#1c1e21] text-xs font-sans"
    >
      <div className="bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] px-4 py-2.5 flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-white rounded-lg flex items-center justify-center">
            <div className="w-3 h-3 rounded-full border-2 border-[#833ab4]" />
          </div>
          <span className="text-white font-semibold text-sm">Instagram Ads</span>
        </div>
        <span className="text-white/70 text-[10px] ml-auto">Glow Beauty Salon</span>
      </div>

      <div className="bg-white px-4 py-2 border-b border-gray-200 flex items-center justify-between">
        <div className="flex gap-4 text-[11px] font-medium">
          <span className="text-[#833ab4] border-b-2 border-[#833ab4] pb-1">Campaigns</span>
          <span className="text-[#606770]">Ad Sets</span>
          <span className="text-[#606770]">Ads</span>
        </div>
        <span className="text-[10px] text-[#606770] bg-gray-100 rounded px-2 py-1">May 1 - May 31, 2025</span>
      </div>

      <div className="bg-white">
        <div className="grid grid-cols-6 text-[10px] text-[#606770] font-semibold uppercase tracking-wide px-4 py-2 border-b border-gray-100">
          <span className="col-span-2">Campaign Name</span>
          <span className="text-right">Reach</span>
          <span className="text-right">Impressions</span>
          <span className="text-right">Leads</span>
          <span className="text-right">Amount Spent</span>
        </div>
        <div className="grid grid-cols-6 items-center px-4 py-3 border-b border-gray-50 hover:bg-gray-50">
          <div className="col-span-2 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 shrink-0"></span>
            <span className="font-medium text-[11px] text-[#1c1e21]">Appointment Bookings</span>
          </div>
          <span className="text-right font-semibold text-[#1c1e21]">68,200</span>
          <span className="text-right font-semibold text-[#1c1e21]">143,800</span>
          <span className="text-right font-semibold text-[#833ab4]">312</span>
          <span className="text-right font-semibold text-[#1c1e21]">$1,597</span>
        </div>
        <div className="bg-gray-50 px-4 py-2 flex justify-between text-[10px] text-[#606770]">
          <span>Cost per Lead: <span className="font-bold text-green-600">$5.12</span></span>
          <span>Bookings Rate: <span className="font-bold text-green-600">72%</span></span>
          <span>Revenue Generated: <span className="font-bold text-green-600">$12,480</span></span>
        </div>
      </div>
    </motion.div>
  );
}

function GoogleDashboard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="rounded-xl overflow-hidden border border-white/10 shadow-2xl bg-white text-[#1c1e21] text-xs font-sans"
    >
      <div className="bg-[#4285f4] px-4 py-2.5 flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="flex gap-0.5">
            <span className="font-black text-[#4285f4] bg-white rounded-sm w-4 h-4 flex items-center justify-center text-[8px]">G</span>
          </div>
          <span className="text-white font-semibold text-sm">Google Ads</span>
        </div>
        <span className="text-white/70 text-[10px] ml-auto">WashCo Plumbing</span>
      </div>

      <div className="bg-white px-4 py-2 border-b border-gray-200 flex items-center justify-between">
        <div className="flex gap-4 text-[11px] font-medium">
          <span className="text-[#4285f4] border-b-2 border-[#4285f4] pb-1">Campaigns</span>
          <span className="text-[#606770]">Ad Groups</span>
          <span className="text-[#606770]">Keywords</span>
        </div>
        <span className="text-[10px] text-[#606770] bg-gray-100 rounded px-2 py-1">Mar 1 - Mar 31, 2025</span>
      </div>

      <div className="bg-white">
        <div className="grid grid-cols-6 text-[10px] text-[#606770] font-semibold uppercase tracking-wide px-4 py-2 border-b border-gray-100">
          <span className="col-span-2">Campaign</span>
          <span className="text-right">Impr.</span>
          <span className="text-right">Clicks</span>
          <span className="text-right">Conv.</span>
          <span className="text-right">Cost</span>
        </div>
        <div className="grid grid-cols-6 items-center px-4 py-3 border-b border-gray-50 hover:bg-gray-50">
          <div className="col-span-2 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 shrink-0"></span>
            <span className="font-medium text-[11px] text-[#1c1e21]">Plumber Near Me</span>
          </div>
          <span className="text-right font-semibold text-[#1c1e21]">44,600</span>
          <span className="text-right font-semibold text-[#1c1e21]">2,140</span>
          <span className="text-right font-semibold text-[#4285f4]">156</span>
          <span className="text-right font-semibold text-[#1c1e21]">$6,185</span>
        </div>
        <div className="bg-gray-50 px-4 py-2 flex justify-between text-[10px] text-[#606770]">
          <span>CTR: <span className="font-bold text-green-600">4.80%</span></span>
          <span>Conv. Rate: <span className="font-bold text-green-600">7.29%</span></span>
          <span>Avg. Job Value: <span className="font-bold text-green-600">$380</span></span>
        </div>
      </div>
    </motion.div>
  );
}

export function MarketingResults() {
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
            Real Campaign Results
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white/60 max-w-xl mx-auto text-lg"
          >
            Actual numbers from campaigns we ran for our clients.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          <MetaDashboard />
          <InstagramDashboard />
          <GoogleDashboard />
        </div>

        <div className="text-center">
          <p className="text-white/50 text-sm mb-6">Results vary by industry and budget. We share full reporting with every client.</p>
          <Button
            size="lg"
            className="h-14 px-8 text-base bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full shadow-[0_0_20px_rgba(37,211,102,0.3)]"
            onClick={() => window.open("https://wa.me/14587870277", "_blank")}
            data-testid="button-marketing-results-cta"
          >
            Get Results Like This
            <MessageCircle className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
