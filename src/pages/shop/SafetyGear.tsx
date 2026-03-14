import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { 
  Shield, HardHat, Eye, UserCheck, 
  ArrowRight, ShoppingBag, ShieldAlert, Zap, Star
} from "lucide-react";

const safetyGear = [
  { name: "Managed Workforce Helmet", price: "$4,500", desc: "High-impact ventilated helmet with adjustable chin strap.", tag: "Standard Issue" },
  { name: "Anti-Fog Safety Goggles", price: "$1,800", desc: "Scratch-resistant lenses with 100% UV protection." },
  { name: "Heavy-Duty Work Gloves", price: "$2,500", desc: "Cut-resistant material with reinforced palm grip.", tag: "Pro Choice" },
  { name: "High-Visibility Safety Vest", price: "$1,500", desc: "Reflective strips for maximum visibility on site." },
  { name: "Steel-Toe Safety Boots", price: "$12,500", desc: "Puncture-resistant sole with premium leather finish." },
  { name: "First Aid Contractor Kit", price: "$6,500", desc: "Comprehensive medical supplies for construction sites." },
];

export default function SafetyGear() {
  return (
    <div className="bg-stone-50">
      {/* Hero */}
      <section className="bg-red-950 py-32 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://picsum.photos/seed/safety-bg/1920/1080" alt="Safety" className="h-full w-full object-cover" referrerPolicy="no-referrer" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-red-400 font-bold tracking-widest uppercase mb-4 block">Zero Accidents Policy</span>
            <h1 className="text-5xl font-black sm:text-7xl mb-8 leading-none">
              Armor-Up <span className="text-red-400 italic serif">Safety</span>
            </h1>
            <p className="mx-auto max-w-2xl text-xl text-red-100/70">
              Professional-grade protective equipment designed for the toughest jobs. Protect your team, protect your project.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Catalog */}
      <section className="py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {safetyGear.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-stone-100 flex flex-col justify-between group hover:shadow-xl transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="h-12 w-12 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center">
                      <Shield className="h-6 w-6" />
                    </div>
                    {item.tag && (
                      <span className="text-[10px] font-black uppercase tracking-widest text-white bg-red-600 px-3 py-1 rounded-full">
                        {item.tag}
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-stone-900 mb-2">{item.name}</h3>
                  <p className="text-stone-500 text-sm leading-relaxed mb-6">{item.desc}</p>
                  <p className="text-3xl font-black text-stone-900">{item.price}</p>
                </div>
                <button className="mt-8 w-full flex items-center justify-center gap-2 rounded-full bg-stone-900 px-6 py-4 text-sm font-bold text-white hover:bg-red-600 transition-all shadow-lg">
                  <ShoppingBag className="h-4 w-4" />
                  Buy Now
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance Section */}
      <section className="py-32 bg-white border-t border-stone-100">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="bg-stone-900 rounded-[4rem] p-12 sm:p-24 text-white relative overflow-hidden">
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-black mb-8 italic serif">Safety is Non-Negotiable.</h2>
                <p className="text-stone-400 mb-12 leading-relaxed">
                  Every piece of gear in our Armor-Up collection meets international safety standards (OSHA/ANSI). We don't compromise on protection.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {[
                    { icon: ShieldAlert, title: "OSHA Compliant", desc: "Meets strict safety standards." },
                    { icon: UserCheck, title: "Pro Tested", desc: "Used by our managed teams." }
                  ].map((feat, i) => (
                    <div key={i} className="flex gap-4">
                      <feat.icon className="h-8 w-8 text-red-500 flex-shrink-0" />
                      <div>
                        <h4 className="font-bold text-sm">{feat.title}</h4>
                        <p className="text-stone-500 text-xs">{feat.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <div className="absolute -inset-4 bg-red-500/20 rounded-full blur-3xl" />
                <img src="https://picsum.photos/seed/safety-gear/800/600" alt="Safety Gear" className="relative rounded-3xl shadow-2xl z-10" referrerPolicy="no-referrer" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
