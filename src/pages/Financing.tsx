import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Landmark, CheckCircle2, ShieldCheck, Clock, ArrowRight, AlertCircle, HelpCircle, Calculator, FileText, ChevronDown } from "lucide-react";

export default function Financing() {
  return (
    <div className="bg-stone-50">
      {/* Hero - The Hook */}
      <section className="bg-stone-950 py-32 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://picsum.photos/seed/finance-bg/1920/1080" alt="Finance" className="h-full w-full object-cover" referrerPolicy="no-referrer" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-red-500 font-bold tracking-widest uppercase mb-4 block">Build Now, Pay Later</span>
            <h1 className="text-5xl font-black sm:text-7xl mb-8 leading-none">
              Don't Let Budget <br /> <span className="text-red-500 italic serif">Stop Your Vision.</span>
            </h1>
            <p className="mx-auto max-w-2xl text-xl text-stone-400">
              HandyManJa makes premium renovations accessible with flexible payment plans tailored for Jamaican homeowners.
            </p>
            <div className="mt-12 flex flex-wrap justify-center gap-6">
              <Link to="/request" className="premium-button-glow">
                Get Your Project Quote
              </Link>
              <a href="#how-it-works" className="px-8 py-4 rounded-full border border-white/20 font-bold hover:bg-white/5 transition-all">
                See How It Works
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pain Points - The Agitation */}
      <section className="py-24 bg-white border-b border-stone-100">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black text-stone-900">Why Wait for Tomorrow?</h2>
            <p className="mt-4 text-stone-500">Traditional saving can take years. Inflation makes materials more expensive every day.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: AlertCircle, title: "Rising Material Costs", desc: "Prices for cement and steel are volatile. Locking in your project now saves you money in the long run." },
              { icon: Clock, title: "Lost Time", desc: "Every month you wait is a month you aren't enjoying your dream kitchen or upgraded space." },
              { icon: ShieldCheck, title: "Avoid Emergency Costs", desc: "Fixing a small leak now with financing is cheaper than a full roof replacement later." }
            ].map((point, i) => (
              <div key={i} className="p-8 rounded-3xl bg-stone-50 border border-stone-100">
                <point.icon className="h-10 w-10 text-red-600 mb-6" />
                <h4 className="text-xl font-bold text-stone-900 mb-4">{point.title}</h4>
                <p className="text-stone-500 text-sm leading-relaxed">{point.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works - The Solution */}
      <section id="how-it-works" className="py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div>
              <h2 className="text-base font-bold text-red-600 uppercase tracking-widest mb-6">The Process</h2>
              <h3 className="text-4xl font-black text-stone-900 mb-8 leading-tight">
                Seamless Integration <br /> from <span className="text-red-600">Quote to Completion.</span>
              </h3>
              
              <div className="space-y-12">
                {[
                  { step: "01", title: "Get a Managed Quote", desc: "Request a service. Our project managers provide a professional, bank-ready quote for your entire project." },
                  { step: "02", title: "Instant Referral", desc: "We refer you directly to our partner bank's priority processing desk with your HandyManJa quote." },
                  { step: "03", title: "Funds Disbursed", desc: "Once approved, funds are managed through our escrow-style system to ensure quality at every stage." }
                ].map((item) => (
                  <div key={item.step} className="flex gap-8">
                    <span className="text-4xl font-black text-stone-200">{item.step}</span>
                    <div>
                      <h4 className="font-bold text-stone-900 mb-2">{item.title}</h4>
                      <p className="text-stone-500 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-12 rounded-[3rem] border border-stone-100 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <Landmark className="h-32 w-32" />
              </div>
              <Landmark className="h-12 w-12 text-red-600 mb-8" />
              <h3 className="text-2xl font-bold mb-6">Partner Benefits</h3>
              <ul className="space-y-6 mb-12">
                {[
                  { title: "Exclusive Rates", desc: "Access to special interest rates negotiated for HandyManJa clients." },
                  { title: "Priority Processing", desc: "Skip the long queues with our direct-to-officer referral system." },
                  { title: "100% Financing", desc: "Options available to cover the full cost of labor and materials." },
                  { title: "No Pre-payment Penalties", desc: "Pay off your loan early at any time without extra costs." }
                ].map((benefit) => (
                  <li key={benefit.title} className="flex gap-4">
                    <CheckCircle2 className="h-6 w-6 text-red-500 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold text-stone-900 text-sm">{benefit.title}</h4>
                      <p className="text-stone-500 text-xs">{benefit.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <Link to="/request" className="premium-button-glow w-full text-center block">
                Start Your Application
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Eligibility - The Qualification */}
      <section className="py-24 bg-red-900 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-black mb-6 italic serif">Am I Eligible?</h2>
              <p className="text-red-100 mb-8">Most employed or self-employed individuals with a stable income can qualify. Here's what you'll typically need:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { icon: FileText, text: "Proof of Income (3 Pay Slips)" },
                  { icon: Calculator, text: "TRN & Valid ID" },
                  { icon: FileText, text: "HandyManJa Project Quote" },
                  { icon: Landmark, text: "Bank Statements (6 Months)" }
                ].map((req, i) => (
                  <div key={i} className="flex items-center gap-3 bg-white/10 p-4 rounded-xl">
                    <req.icon className="h-5 w-5 text-red-400" />
                    <span className="text-sm font-medium">{req.text}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white text-stone-900 p-10 rounded-[2.5rem] shadow-2xl">
              <h4 className="text-xl font-bold mb-4">Quick Eligibility Check</h4>
              <p className="text-stone-500 text-sm mb-8">Tell us your project size and we'll give you an estimate of your monthly payments.</p>
              <div className="space-y-4">
                <button className="w-full py-4 px-6 bg-stone-50 border border-stone-200 rounded-xl text-left flex justify-between items-center hover:border-red-500 transition-all">
                  <span className="font-bold">Project: $500k - $1M JMD</span>
                  <ChevronDown className="h-4 w-4 text-stone-400" />
                </button>
                <div className="p-6 bg-red-50 rounded-xl border border-red-100">
                  <p className="text-xs text-red-700 uppercase font-black tracking-widest mb-1">Estimated Monthly</p>
                  <p className="text-3xl font-black text-red-900">$18,500 <span className="text-sm font-normal text-red-700">/ month*</span></p>
                </div>
                <p className="text-[10px] text-stone-400 italic">*Estimated at 8.5% p.a. over 60 months. Final rates determined by the bank.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ - The Reassurance */}
      <section className="py-32 bg-white">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <HelpCircle className="h-12 w-12 text-red-600 mx-auto mb-6" />
            <h2 className="text-3xl font-black text-stone-900">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-6">
            {[
              { q: "How long does approval take?", a: "With our priority referral system, most customers receive a decision within 48 to 72 hours of submitting their full documentation." },
              { q: "Can I finance labor only?", a: "Yes, our financing partners can cover labor, materials, or the complete project cost depending on your needs." },
              { q: "Do I need a deposit?", a: "Some plans offer 0% down financing, while others may require a small commitment. This depends on your credit profile." },
              { q: "Is the interest rate fixed?", a: "We offer both fixed and variable rate options through our partners. We'll help you choose the one that fits your budget best." }
            ].map((faq, i) => (
              <div key={i} className="p-8 rounded-2xl bg-stone-50 border border-stone-100">
                <h4 className="font-bold text-stone-900 mb-3">{faq.q}</h4>
                <p className="text-stone-500 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 bg-stone-900 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <h2 className="text-5xl font-black mb-8 italic serif">Start Your Dream Project Today</h2>
          <p className="text-xl text-stone-400 mb-12 max-w-2xl mx-auto">
            Don't let financing be the barrier. Get your quote and let's build something amazing together.
          </p>
          <Link to="/request" className="premium-button-glow">
            Get My Free Project Quote
          </Link>
        </div>
      </section>
    </div>
  );
}
