import { Phone } from "lucide-react";
import { BUSINESS } from "@/lib/constants";

interface Props {
  phone?: "main" | "emergency";
  variant?: "primary" | "ghost" | "white";
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  className?: string;
}

export default function PhoneButton({
  phone = "main",
  variant = "primary",
  size = "md",
  showLabel = true,
  className = "",
}: Props) {
  const p = BUSINESS.phones[phone];

  const base = "inline-flex items-center gap-2 font-semibold rounded-lg transition-all duration-200";
  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-5 py-3 text-base",
    lg: "px-7 py-4 text-lg",
  };
  const variants = {
    primary: "bg-[#e8651b] text-white hover:bg-[#c55415] shadow-md hover:shadow-lg hover:scale-[1.02]",
    ghost: "border-2 border-[#e8651b] text-[#e8651b] hover:bg-[#e8651b] hover:text-white",
    white: "bg-white text-[#2c3e50] hover:bg-gray-100 shadow-md",
  };

  return (
    <a
      href={`tel:${p.raw}`}
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      aria-label={`Call ${p.label}: ${p.number}`}
    >
      <Phone className={size === "sm" ? "w-4 h-4" : "w-5 h-5"} />
      <span>
        {p.number}
        {showLabel && (
          <span className="block text-xs font-normal opacity-80 leading-none mt-0.5">{p.label}</span>
        )}
      </span>
    </a>
  );
}
