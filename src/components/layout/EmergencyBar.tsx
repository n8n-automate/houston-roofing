import { Phone, AlertCircle } from "lucide-react";
import { BUSINESS } from "@/lib/constants";

export default function EmergencyBar() {
  return (
    <div className="bg-[#060e18] border-b border-[#c9952a]/30 text-sm py-1 px-4">
      <div className="max-w-6xl mx-auto flex items-center justify-center gap-3 flex-wrap text-center">
        <span className="flex items-center gap-1.5 font-medium text-[#c9952a]">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          24/7 Emergency Commercial Roof Repair
        </span>
        <span className="hidden sm:inline text-[#c9952a]/40">·</span>
        <a
          href={`tel:${BUSINESS.phones.main.raw}`}
          className="flex items-center gap-1.5 font-bold text-white hover:text-[#c9952a] transition-colors"
        >
          <Phone className="w-4 h-4" />
          <span>{BUSINESS.phones.main.number}</span>
        </a>
        <span className="text-[#c9952a]/40 hidden sm:inline">·</span>
        <span className="text-gray-500 hidden sm:inline">Houston, TX</span>
      </div>
    </div>
  );
}
