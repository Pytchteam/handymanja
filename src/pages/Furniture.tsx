import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Hammer, ArrowRight, CheckCircle2, DollarSign, ShieldCheck, Star, Ruler, Layout } from "lucide-react";

export default function Furniture() {
  return (
    <div className="bg-stone-50">
      {/* Hero - The Hook */}
      <section className="bg-stone-950 py-32 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://picsum.photos/seed/wood-funnel/1920/1080" alt="Wood" className="h-full w-full object-cover" referrerPolicy="no-referrer" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-red-500 font-bold tracking-widest uppercase mb-4 block">Custom Builder Direct</span>
            <h1 className="text-5xl font-black sm:text-7xl mb-8 leading-none">
              Take Control of <br /> <span className="text-red-500 italic serif">Quality & Cost.</span>
            </h1>
            <p className="mx-auto max-w-2xl text-xl text-stone-400">
              Why settle for mass-produced retail furniture? Get custom-built pieces made to your exact specs, with better materials, for less than in-store prices.
            </p>
            <div className="mt-12 flex flex-wrap justify-center gap-6">
              <Link to="/request" className="premium-button-glow">
                Request a Custom Quote
              </Link>
              <Link to="/shop/furniture" className="px-8 py-4 rounded-full border border-white/20 font-bold hover:bg-white/5 transition-all">
                Browse Ready-Made Pieces
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* The Comparison - The Agitation */}
      <section className="py-32 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div>
              <h2 className="text-4xl font-black text-stone-900 mb-8 leading-tight italic serif">
                The Retail Trap vs. <br /> <span className="text-red-600">The Builder Direct Advantage.</span>
              </h2>
              <div className="space-y-8">
                {[
                  { title: "Better Materials", desc: "Retail stores often use MDF or particle board. We use solid Jamaican hardwoods like Mahogany, Cedar, and Blue Mahoe." },
                  { title: "Lower Prices", desc: "Traditional stores add 50-100% markups for showrooms and staff. We cut the middleman and pass the savings to you." },
                  { title: "Perfect Fit", desc: "Don't compromise on size. We build to your exact room dimensions for a seamless look." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="h-10 w-10 rounded-full bg-red-50 text-red-600 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-stone-900 mb-2">{item.title}</h4>
                      <p className="text-stone-500 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-stone-950 p-12 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <DollarSign className="h-32 w-32" />
              </div>
              <h3 className="text-2xl font-bold mb-8">Typical Cost Breakdown</h3>
              <div className="space-y-6">
                <div className="flex justify-between items-center pb-4 border-b border-white/10">
                  <span className="text-stone-400">Retail Store Price</span>
                  <span className="font-bold text-stone-400">$185,000</span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-white/10">
                  <span className="text-stone-400">HandyManJa Direct</span>
                  <span className="font-bold text-red-400">$115,000</span>
                </div>
                <div className="p-6 bg-red-500/10 rounded-2xl border border-red-500/20">
                  <p className="text-xs text-red-400 uppercase font-black tracking-widest mb-1">Your Savings</p>
                  <p className="text-3xl font-black text-red-400">$70,000 <span className="text-sm font-normal text-red-100/70">(~38%)</span></p>
                </div>
                <p className="text-[10px] text-stone-500 italic">*Based on a solid hardwood 6-seater dining set comparison.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Process - The Solution */}
      <section className="py-32 bg-stone-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-base font-bold text-red-600 uppercase tracking-widest mb-4">How We Build</h2>
            <h3 className="text-4xl font-black text-stone-900 italic serif">Your Vision, Our Craft.</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { step: "01", icon: Layout, title: "Design & Consult", desc: "Send us a photo or sketch. We'll refine the design and select the best materials for your budget." },
              { step: "02", icon: Hammer, title: "Artisan Build", desc: "Our managed builders handle the construction in local workshops, ensuring structural integrity." },
              { step: "03", icon: Star, title: "Finish & Deliver", desc: "We apply premium stains and sealants before delivering the finished piece to your home." }
            ].map((item) => (
              <div key={item.step} className="p-10 bg-white rounded-[2.5rem] border border-stone-100 shadow-sm">
                <span className="text-4xl font-black text-stone-100 mb-6 block">{item.step}</span>
                <item.icon className="h-10 w-10 text-red-600 mb-6" />
                <h4 className="text-xl font-bold text-stone-900 mb-4">{item.title}</h4>
                <p className="text-stone-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 bg-stone-900 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <h2 className="text-5xl font-black mb-8 italic serif">Stop Overpaying for Retail.</h2>
          <p className="text-xl text-stone-400 mb-12 max-w-2xl mx-auto">
            Get the quality your home deserves. Request a custom furniture quote today and take control of your space.
          </p>
          <Link to="/request" className="premium-button-glow">
            Start My Custom Build
          </Link>
        </div>
      </section>
    </div>
  );
}
