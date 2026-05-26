import { Phone, AlertCircle } from "lucide-react";
import { BUSINESS } from "@/lib/constants";

export default function EmergencyBar() {
  return (
    <div className="bg-[#e8651b] text-white text-sm py-2 px-4">
      <div className="max-w-6xl mx-auto flex items-center justify-center gap-3 flex-wrap text-center">
        <span className="flex items-center gap-1.5 font-medium">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          24/7 Emergency Commercial Roof Repair
        </span>
        <span className="hidden sm:inline text-orange-200">·</span>
        <a
          href={`tel:${BUSINESS.phones.main.raw}`}
          className="flex items-center gap-1.5 font-bold hover:text-orange-100 transition-colors"
        >
          <Phone className="w-4 h-4 relative" />
          <span>{BUSINESS.phones.main.number}</span>
        </a>
        <span className="text-orange-200 hidden sm:inline">·</span>
        <span className="text-orange-100 hidden sm:inline">Houston, TX</span>
      </div>
    </div>
  );
}
