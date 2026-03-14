import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { 
  Droplets, Paintbrush, Layers, ShieldCheck, 
  ArrowRight, ShoppingBag, Star, Zap, Ruler
} from "lucide-react";

const materials = [
  { name: "Waterproof Roof Sealant", price: "$12,000", desc: "Industrial strength sealant for long-term leak prevention.", tag: "Essential" },
  { name: "Anti-Corrosive Metal Paint", price: "$8,500", desc: "Specialized formula for Jamaica's coastal environment.", tag: "Best Seller" },
  { name: "Quick-Set Structural Adhesive", price: "$3,500", desc: "High-bond adhesive for masonry and woodwork." },
  { name: "Premium Tile Grout (Anti-Mold)", price: "$2,200", desc: "Advanced grout that stays clean and white." },
  { name: "Concrete Hardener & Sealer", price: "$9,800", desc: "Protects and strengthens new concrete surfaces." },
  { name: "Specialty Wood Stain", price: "$5,500", desc: "Deep penetrating stain for custom furniture builds." },
];

export default function SpecialMaterials() {
  return (
    <div className="bg-stone-50">
      {/* Hero */}
      <section className="bg-stone-950 py-32 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://picsum.photos/seed/materials/1920/1080" alt="Materials" className="h-full w-full object-cover" referrerPolicy="no-referrer" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-red-500 font-bold tracking-widest uppercase mb-4 block">Premium Supplies</span>
            <h1 className="text-5xl font-black sm:text-7xl mb-8 leading-none">
              Pro-<span className="text-red-500 italic serif">Materials</span>
            </h1>
            <p className="mx-auto max-w-2xl text-xl text-stone-400">
              High-performance materials that traditional hardware stores don't carry. Built for longevity and professional results.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Catalog */}
      <section className="py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {materials.map((item, index) => (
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
                      <Layers className="h-6 w-6" />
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
                  Add to Project
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-32 bg-stone-900 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-black mb-8 italic serif">Why Pro-Materials?</h2>
              <p className="text-stone-400 mb-8 leading-relaxed">
                We source materials that our own managed workforce uses. If it's not good enough for our builders, it's not good enough for our shop.
              </p>
              <div className="space-y-4">
                {[
                  "Industrial-grade durability",
                  "Tested in Jamaica's climate",
                  "Direct-from-manufacturer pricing",
                  "Bulk delivery available"
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <ShieldCheck className="h-5 w-5 text-red-500" />
                    <span className="font-bold">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[3rem] overflow-hidden shadow-2xl">
              <img src="https://picsum.photos/seed/materials-work/800/600" alt="Work" className="h-full w-full object-cover" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
