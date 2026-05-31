"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { CheckCircle, Loader2 } from "lucide-react";
import { BUSINESS, CTA_PRIMARY, RISK_REVERSAL, RESPONSE_PROMISE } from "@/lib/constants";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email required"),
  phone: z.string().min(7, "Phone number is required"),
  service: z.string().min(1, "Please select a service type"),
  message: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

const SERVICES = [
  "Commercial Roofing",
  "Emergency Roof Repair",
  "TPO Roofing",
  "Roof Coatings",
  "Roof Repair",
  "Commercial Roof Replacement",
  "Metal Roofing",
  "Built-Up Roofing (BUR)",
  "Modified Bitumen",
  "Maintenance Contract",
  "Industrial Roofing",
  "Not Sure / Other",
];

interface Props {
  preselect?: string;
  compact?: boolean;
}

export default function EstimateForm({ preselect, compact = false }: Props) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { service: preselect || "" },
  });

  const onSubmit = async (_data: FormData) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center">
        <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-green-800 mb-2">Request Received!</h3>
        <p className="text-green-700">
          We&apos;ll be in touch within 2 business hours. For urgent issues, call us directly at{" "}
          <a href={`tel:${BUSINESS.phones.main.raw}`} className="font-semibold underline">
            {BUSINESS.phones.main.number}
          </a>
          .
        </p>
      </div>
    );
  }

  const inputClass =
    "w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0b1823] focus:border-transparent text-gray-900 placeholder-gray-400 bg-white transition-all";
  const errorClass = "text-red-500 text-sm mt-1";
  const labelClass = "block text-sm font-semibold text-gray-700 mb-1";

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div className={compact ? "grid grid-cols-2 gap-4" : "space-y-4"}>
        <div className={compact ? "" : ""}>
          <label className={labelClass}>Full Name *</label>
          <input {...register("name")} className={inputClass} placeholder="Your name" />
          {errors.name && <p className={errorClass}>{errors.name.message}</p>}
        </div>

        <div>
          <label className={labelClass}>Phone Number *</label>
          <input {...register("phone")} type="tel" className={inputClass} placeholder="(xxx) xxx-xxxx" />
          {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
        </div>
      </div>

      <div>
        <label className={labelClass}>Email Address *</label>
        <input {...register("email")} type="email" className={inputClass} placeholder="your@email.com" />
        {errors.email && <p className={errorClass}>{errors.email.message}</p>}
      </div>

      <div>
        <label className={labelClass}>Type of Service Needed *</label>
        <select {...register("service")} className={inputClass}>
          <option value="">Select a service...</option>
          {SERVICES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        {errors.service && <p className={errorClass}>{errors.service.message}</p>}
      </div>

      <div>
        <label className={labelClass}>Additional Details (optional)</label>
        <textarea
          {...register("message")}
          rows={3}
          className={inputClass}
          placeholder="Building type, roof size, current issues, timeline..."
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-[#c9952a] text-white font-bold py-4 px-6 rounded-lg hover:bg-[#a87820] transition-all duration-200 hover:scale-[1.01] shadow-md disabled:opacity-70 flex items-center justify-center gap-2 text-lg"
      >
        {loading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Submitting...
          </>
        ) : (
          CTA_PRIMARY
        )}
      </button>

      <p className="text-xs text-gray-500 text-center pt-1">{RISK_REVERSAL}</p>
      <p className="text-xs text-gray-400 text-center">{RESPONSE_PROMISE}</p>
    </form>
  );
}
