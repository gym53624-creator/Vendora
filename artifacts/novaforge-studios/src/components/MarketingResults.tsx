import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

function MetaTopBar({ account }: { account: string }) {
  return (
    <div className="bg-[#1877f2] px-3 py-2 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white" xmlns="http://www.w3.org/2000/svg">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
        <span className="text-white font-semibold text-[13px]">Ads Manager</span>
        <span className="text-white/50 text-[11px] hidden sm:inline">/ Campaigns</span>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-white/80 text-[11px] font-medium">{account}</span>
        <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
          <div className="w-3 h-3 rounded-full bg-white/60" />
        </div>
      </div>
    </div>
  );
}

function MetaToolbar({ dateRange }: { dateRange: string }) {
  return (
    <div className="bg-white border-b border-gray-200 px-3 py-2 flex items-center justify-between">
      <div className="flex items-center gap-1">
        {["Campaigns", "Ad Sets", "Ads"].map((tab, i) => (
          <button
            key={tab}
            className={`px-3 py-1.5 text-[11px] font-semibold rounded ${
              i === 0
                ? "text-[#1877f2] border-b-2 border-[#1877f2]"
                : "text-[#606770] hover:bg-gray-100"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1.5 bg-gray-100 border border-gray-300 rounded px-2.5 py-1 text-[10px] text-[#606770]">
          <svg className="w-3 h-3" viewBox="0 0 16 16" fill="currentColor">
            <path d="M5 3a1 1 0 0 0 0 2h6a1 1 0 1 0 0-2H5zm-2 4a1 1 0 0 1 1-1h8a1 1 0 1 1 0 2H4a1 1 0 0 1-1-1zm3 3a1 1 0 1 0 0 2h4a1 1 0 1 0 0-2H6z"/>
          </svg>
          {dateRange}
        </div>
        <div className="bg-[#1877f2] text-white text-[10px] font-semibold px-2.5 py-1 rounded cursor-pointer">
          + Create
        </div>
      </div>
    </div>
  );
}

function MetaTableHeader({ cols }: { cols: string[] }) {
  return (
    <div className="bg-gray-50 border-b border-gray-200 px-3 py-2 grid gap-2" style={{ gridTemplateColumns: "2fr 80px 90px 90px 80px 90px 90px" }}>
      <span className="text-[10px] font-semibold text-[#606770] uppercase tracking-wide">Campaign Name</span>
      {cols.map((col) => (
        <span key={col} className="text-[10px] font-semibold text-[#606770] uppercase tracking-wide text-right">{col}</span>
      ))}
    </div>
  );
}

function MetaRow({
  name,
  status,
  delivery,
  reach,
  impressions,
  results,
  cpr,
  spent,
  roas,
}: {
  name: string;
  status: string;
  delivery: string;
  reach: string;
  impressions: string;
  results: string;
  cpr: string;
  spent: string;
  roas: string;
}) {
  return (
    <div className="px-3 py-2.5 grid gap-2 border-b border-gray-100 hover:bg-blue-50/30 transition-colors" style={{ gridTemplateColumns: "2fr 80px 90px 90px 80px 90px 90px" }}>
      <div className="flex items-start gap-2 min-w-0">
        <input type="checkbox" className="mt-0.5 w-3 h-3 accent-[#1877f2] shrink-0" readOnly />
        <div className="min-w-0">
          <p className="text-[11px] font-semibold text-[#1c1e21] truncate">{name}</p>
          <div className="flex items-center gap-1 mt-0.5">
            <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${status === "active" ? "bg-green-500" : "bg-gray-400"}`} />
            <span className={`text-[9px] font-medium ${status === "active" ? "text-green-600" : "text-gray-500"}`}>{delivery}</span>
          </div>
        </div>
      </div>
      <span className="text-[11px] font-medium text-[#1c1e21] text-right self-center">{reach}</span>
      <span className="text-[11px] font-medium text-[#1c1e21] text-right self-center">{impressions}</span>
      <span className="text-[11px] font-semibold text-[#1877f2] text-right self-center">{results}</span>
      <span className="text-[11px] font-medium text-[#1c1e21] text-right self-center">{cpr}</span>
      <span className="text-[11px] font-semibold text-[#1c1e21] text-right self-center">{spent}</span>
      <span className="text-[11px] font-semibold text-green-600 text-right self-center">{roas}</span>
    </div>
  );
}

function MetaSummaryBar({ items }: { items: { label: string; value: string; highlight?: boolean }[] }) {
  return (
    <div className="bg-[#f0f2f5] border-t border-gray-200 px-3 py-2.5 flex flex-wrap gap-x-6 gap-y-1">
      {items.map((item) => (
        <div key={item.label} className="flex items-center gap-1.5">
          <span className="text-[9px] text-[#8a8d91] uppercase tracking-wide">{item.label}:</span>
          <span className={`text-[11px] font-bold ${item.highlight ? "text-green-600" : "text-[#1c1e21]"}`}>{item.value}</span>
        </div>
      ))}
    </div>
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
            Actual numbers from Meta Ads campaigns we ran for our clients.
          </motion.p>
        </div>

        <div className="space-y-10 max-w-5xl mx-auto mb-16">

          {/* Campaign 1 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-xl overflow-hidden shadow-2xl border border-white/10"
          >
            <MetaTopBar account="Golden Garden Restaurant" />
            <MetaToolbar dateRange="Apr 1 – Apr 30, 2025" />
            <div className="bg-white overflow-x-auto">
              <MetaTableHeader cols={["Reach", "Impressions", "Results", "Cost/Result", "Spent", "ROAS"]} />
              <MetaRow
                name="Golden Garden — Local Traffic + Bookings"
                status="active"
                delivery="Active"
                reach="142,830"
                impressions="387,240"
                results="3,840"
                cpr="$0.93"
                spent="$3,571.20"
                roas="8.4x"
              />
              <MetaRow
                name="Golden Garden — Retargeting (Past Visitors)"
                status="active"
                delivery="Active"
                reach="18,640"
                impressions="74,160"
                results="912"
                cpr="$0.61"
                spent="$556.32"
                roas="11.2x"
              />
            </div>
            <MetaSummaryBar items={[
              { label: "Total Reach", value: "161,470" },
              { label: "Total Results", value: "4,752" },
              { label: "Total Spent", value: "$4,127.52" },
              { label: "Avg. ROAS", value: "9.1x", highlight: true },
              { label: "Revenue Generated", value: "$37,560", highlight: true },
            ]} />
          </motion.div>

          {/* Campaign 2 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="rounded-xl overflow-hidden shadow-2xl border border-white/10"
          >
            <MetaTopBar account="Glow Beauty Salon" />
            <MetaToolbar dateRange="May 1 – May 31, 2025" />
            <div className="bg-white overflow-x-auto">
              <MetaTableHeader cols={["Reach", "Impressions", "Leads", "Cost/Lead", "Spent", "ROAS"]} />
              <MetaRow
                name="Glow Beauty — Appointment Bookings (Instagram)"
                status="active"
                delivery="Active"
                reach="78,450"
                impressions="198,620"
                results="487"
                cpr="$3.21"
                spent="$1,563.27"
                roas="9.4x"
              />
              <MetaRow
                name="Glow Beauty — Summer Promo (Facebook Feed)"
                status="active"
                delivery="Active"
                reach="31,200"
                impressions="89,440"
                results="268"
                cpr="$2.98"
                spent="$798.64"
                roas="7.8x"
              />
            </div>
            <MetaSummaryBar items={[
              { label: "Total Reach", value: "109,650" },
              { label: "Total Leads", value: "755" },
              { label: "Total Spent", value: "$2,361.91" },
              { label: "Avg. ROAS", value: "8.8x", highlight: true },
              { label: "Revenue Generated", value: "$20,785", highlight: true },
            ]} />
          </motion.div>

        </div>

        <div className="text-center">
          <p className="text-white/40 text-sm mb-6">Results vary by industry and budget. Full reporting shared with every client.</p>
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
