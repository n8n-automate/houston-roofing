"use client";

import { Star, Quote } from "lucide-react";
import ScrollReveal from "@/components/shared/ScrollReveal";

const TESTIMONIALS = [
  {
    stars: 5,
    quote:
      "After Hurricane Beryl tore up our warehouse roof, these guys were on-site within hours. They had the leak stopped the same day and gave us a full replacement quote before the week was out. Couldn't ask for more.",
    name: "James M.",
    location: "Sugar Land, TX",
    workType: "Emergency Repair → Full Replacement",
  },
  {
    stars: 5,
    quote:
      "We manage 14 commercial properties in the Houston area. HCRC is the only roofing contractor we call. Their maintenance contracts have cut our emergency repair costs in half. Worth every penny.",
    name: "Patricia K.",
    location: "Pearland, TX",
    workType: "Portfolio Maintenance Contract",
  },
  {
    stars: 5,
    quote:
      "The TPO installation on our distribution center was done ahead of schedule with zero disruption to operations. The crew worked around our loading dock hours without being asked. Highly professional.",
    name: "David R.",
    location: "The Woodlands, TX",
    workType: "TPO Roof Installation",
  },
  {
    stars: 5,
    quote:
      "Our old roof was absorbing heat like crazy. Since the Energy Star coating went on, our HVAC bills dropped noticeably — we're talking real money on a 60,000 sq ft facility. Wish we'd done it years ago.",
    name: "Sandra L.",
    location: "Pasadena, TX",
    workType: "Energy Star Roof Coating",
  },
  {
    stars: 5,
    quote:
      "Two other contractors told us we needed a full tear-off. HCRC's crew did a proper diagnosis, found the actual failure points, and repaired the roof for a fraction of the cost. Honest assessment saved us $80k.",
    name: "Michael T.",
    location: "Katy, TX",
    workType: "Commercial Roof Repair",
  },
  {
    stars: 5,
    quote:
      "They handled our 200,000 sq ft industrial facility without missing a beat. Phased installation, daily progress reports, no surprises on final billing. Exactly what a project this size needs.",
    name: "Linda W.",
    location: "Baytown, TX",
    workType: "Industrial Roofing",
  },
  {
    stars: 5,
    quote:
      "HCRC replaced the roofs on three of our retail centers in the same season. Coordinating that across multiple sites and tenants is not easy — they pulled it off without a single tenant complaint.",
    name: "Robert C.",
    location: "Conroe, TX",
    workType: "Multi-Site Roof Replacement",
  },
  {
    stars: 5,
    quote:
      "Our metal roof had been leaking at the seams for two years. Other contractors patched it and it came back. HCRC found the root cause on the first visit and fixed it properly. No more leaks — 18 months and counting.",
    name: "Karen H.",
    location: "League City, TX",
    workType: "Metal Roof Restoration",
  },
];

// Duplicate for seamless infinite loop
const TRACK = [...TESTIMONIALS, ...TESTIMONIALS];

const GOOGLE_REVIEWS_URL =
  "https://www.google.com/maps/place/Houston+Commercial+Roofing+Company/@29.6910191,-96.8074526,8z/data=!4m8!3m7!1s0x8640b55b666f64b3:0x5896aff2252284b3!8m2!3d29.6975606!4d-95.487679!9m1!1b1!16s%2Fg%2F11l2p3f4wy?entry=ttu&g_ep=EgoyMDI2MDUyMC4wIKXMDSoASAFQAw%3D%3D";

function GoogleIcon() {
  return (
    <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );
}

export default function Testimonials() {
  return (
    <section className="py-16 bg-[#f5f3ee] overflow-hidden">
      <style>{`
        @keyframes scroll-left {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .testimonial-track {
          animation: scroll-left 48s linear infinite;
        }
        .testimonial-track:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* Heading */}
      <div className="max-w-6xl mx-auto px-4 mb-10">
        <ScrollReveal>
          <div className="section-divider mb-4" />
          <h2 className="text-3xl md:text-4xl font-bold text-[#0b1823] mb-3">
            What Our Clients Say
          </h2>
          <p className="text-gray-600 max-w-xl">
            Houston commercial property owners and facility managers on working with us.
          </p>
        </ScrollReveal>
      </div>

      {/* Scroll track with edge fades */}
      <div className="relative">
        {/* Left fade */}
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, #f5f3ee, transparent)" }}
        />
        {/* Right fade */}
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to left, #f5f3ee, transparent)" }}
        />

        {/* Cards */}
        <div className="testimonial-track flex gap-6 w-max px-6">
          {TRACK.map((t, i) => (
            <div
              key={i}
              className="relative w-80 flex-shrink-0 bg-white rounded-2xl p-6 flex flex-col shadow-md border border-gray-200 hover:border-[#c9952a]/40 hover:shadow-lg transition-all duration-200"
            >
              {/* Google icon top-right */}
              <div className="absolute top-4 right-4">
                <GoogleIcon />
              </div>

              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.stars }).map((_, si) => (
                  <Star key={si} className="w-4 h-4 fill-[#c9952a] text-[#c9952a]" />
                ))}
              </div>

              {/* Quote icon + text */}
              <Quote className="w-7 h-7 text-[#c9952a]/30 mb-2 flex-shrink-0" />
              <p className="text-gray-700 text-sm leading-relaxed italic flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Divider + author */}
              <div className="mt-5 pt-4 border-t border-gray-100">
                <div className="font-bold text-[#0b1823] text-sm">{t.name}</div>
                <div className="text-xs text-gray-400 mt-0.5">{t.location}</div>
                <div className="inline-block mt-2 text-xs font-semibold text-[#c9952a] bg-[#c9952a]/10 px-2 py-0.5 rounded-full">
                  {t.workType}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Google Reviews button — below ticker */}
      <div className="flex justify-center mt-10 px-4">
        <a
          href={GOOGLE_REVIEWS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-white text-[#0b1823] font-semibold px-6 py-3 rounded-full shadow-md border border-gray-200 hover:shadow-lg hover:border-gray-300 hover:scale-[1.03] transition-all duration-200 group"
        >
          <GoogleIcon />
          <span>See Our Google Reviews</span>
          <svg className="w-4 h-4 text-gray-400 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>
      </div>

      {/* CTA button — below ticker */}
      <div className="flex justify-center mt-6 px-4">
        <a
          href="/contact"
          className="inline-flex items-center gap-2 bg-[#c9952a] text-white font-semibold px-8 py-3.5 rounded-lg shadow-md hover:bg-[#a87820] hover:shadow-lg hover:scale-[1.02] transition-all duration-200"
        >
          Get My Free Estimate
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>
      </div>
    </section>
  );
}
