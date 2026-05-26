import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { BUSINESS, CTA_PRIMARY, RISK_REVERSAL } from "@/lib/constants";

interface Props {
  heading?: string;
  subheading?: string;
  dark?: boolean;
}

export default function CTASection({
  heading = "Ready for a Free Commercial Roofing Estimate?",
  subheading = "We respond within 2 business hours. Free on-site assessment. No obligation.",
  dark = true,
}: Props) {
  return (
    <section
      className={`py-12 px-4 ${dark ? "bg-[#2c3e50]" : "bg-[#f8f9fa]"}`}
    >
      <div className="max-w-4xl mx-auto text-center">
        <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${dark ? "text-white" : "text-[#2c3e50]"}`}>
          {heading}
        </h2>
        <p className={`text-lg mb-8 ${dark ? "text-gray-300" : "text-gray-600"}`}>{subheading}</p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-[#e8651b] text-white font-semibold px-8 py-4 rounded-lg hover:bg-[#c55415] transition-all duration-200 hover:scale-[1.02] shadow-lg text-lg"
          >
            {CTA_PRIMARY}
            <ArrowRight className="w-5 h-5" />
          </Link>
          <a
            href={`tel:${BUSINESS.phones.main.raw}`}
            className={`inline-flex items-center gap-2 font-semibold px-8 py-4 rounded-lg border-2 transition-all duration-200 text-lg ${
              dark
                ? "border-white text-white hover:bg-white hover:text-[#2c3e50]"
                : "border-[#2c3e50] text-[#2c3e50] hover:bg-[#2c3e50] hover:text-white"
            }`}
          >
            <Phone className="w-5 h-5" />
            {BUSINESS.phones.main.number}
          </a>
        </div>

        <p className={`text-sm ${dark ? "text-gray-400" : "text-gray-500"}`}>{RISK_REVERSAL}</p>
      </div>
    </section>
  );
}
