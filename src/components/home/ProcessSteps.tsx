import ScrollReveal from "@/components/shared/ScrollReveal";

const STEPS = [
  {
    num: "01",
    title: "Call or Submit Your Info",
    desc: "Call (832) 904-3575 or submit the estimate form. We respond within 2 business hours during office hours — faster for emergency situations.",
  },
  {
    num: "02",
    title: "Free On-Site Estimate",
    desc: "We schedule a free on-site roof assessment at your convenience. You receive a written estimate with a clear scope of work, system options, and pricing — no vague ballparks.",
  },
  {
    num: "03",
    title: "Work Begins on Your Schedule",
    desc: "We coordinate installation around your business operations. You get a project timeline, a dedicated point of contact, and complete documentation when the work is done.",
  },
];

export default function ProcessSteps() {
  return (
    <section className="py-12 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal className="text-center mb-12">
          <div className="section-divider mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-bold text-[#2c3e50] mb-4">
            What Happens After You Contact Us
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            No mystery. No waiting and wondering. Here&apos;s exactly what to expect.
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-10 left-[16.66%] right-[16.66%] h-0.5 bg-gradient-to-r from-[#e8651b]/30 via-[#e8651b] to-[#e8651b]/30" />

          {STEPS.map((step, i) => (
            <ScrollReveal key={step.num} delay={i * 0.15}>
              <div className="text-center relative">
                <div className="w-20 h-20 bg-[#2c3e50] text-white rounded-2xl flex items-center justify-center mx-auto mb-6 relative z-10 shadow-lg">
                  <span className="text-2xl font-bold text-[#e8651b]">{step.num}</span>
                </div>
                <h3 className="font-bold text-[#2c3e50] text-lg mb-3">{step.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
