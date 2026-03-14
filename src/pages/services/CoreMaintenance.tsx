import { motion } from "motion/react";
import { 
  Droplets, Zap, Users, Hammer, Construction,
  Paintbrush, Ruler, Home, Trees, ArrowRight,
  ShieldCheck, Clock, CheckCircle2
} from "lucide-react";
import { Link } from "react-router-dom";

const coreServices = [
  { name: "General Labor", icon: Users, desc: "Skilled hands for lifting, moving, and general site assistance. Reliable and managed." },
  { name: "Plumbing", icon: Droplets, desc: "Expert leak detection, pipe repairs, and full fixture installations for residential and commercial." },
  { name: "Electrical", icon: Zap, desc: "Certified electricians for safe wiring, panel upgrades, and modern lighting solutions." },
  { name: "Building", icon: Construction, desc: "From structural additions to full renovations. We manage the entire build process." },
  { name: "Roofing", icon: Home, desc: "Comprehensive roofing solutions including leak repairs, re-roofing, and gutter maintenance." },
  { name: "Painting", icon: Paintbrush, desc: "Professional interior and exterior painting with high-quality finishes that last." },
  { name: "Tiling", icon: Ruler, desc: "Precision floor and wall tiling for kitchens, bathrooms, and commercial spaces." },
  { name: "Carpentry", icon: Hammer, desc: "Expert woodwork, custom cabinetry, framing, and structural timber work." },
  { name: "Masonry", icon: Construction, desc: "Block work, rendering, stone masonry, and concrete finishing by master masons." },
  { name: "Landscaping", icon: Trees, desc: "Complete yard design, maintenance, and irrigation systems for a perfect exterior." },
];

export default function CoreMaintenance() {
  return (
    <div className="bg-stone-50">
      {/* Hero */}
      <section className="bg-stone-950 py-32 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://picsum.photos/seed/construction/1920/1080" alt="Core Maintenance" className="h-full w-full object-cover" referrerPolicy="no-referrer" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-3xl"
          >
            <span className="text-red-500 font-bold tracking-widest uppercase mb-4 block">Service Category</span>
            <h1 className="text-5xl font-black sm:text-7xl mb-8 leading-none">
              Core <span className="text-red-500 italic serif">Maintenance</span>
            </h1>
            <p className="text-xl text-stone-400 leading-relaxed">
              The backbone of property care. We provide managed, professional teams for every structural and maintenance need. No job is too small, no project too complex.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-12 border-b border-stone-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center gap-4">
              <ShieldCheck className="h-8 w-8 text-red-600" />
              <div>
                <h4 className="font-bold text-stone-900">Fully Managed</h4>
                <p className="text-stone-500 text-xs">We oversee every professional on site.</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Clock className="h-8 w-8 text-red-600" />
              <div>
                <h4 className="font-bold text-stone-900">Reliable Scheduling</h4>
                <p className="text-stone-500 text-xs">On-time service, every single time.</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <CheckCircle2 className="h-8 w-8 text-red-600" />
              <div>
                <h4 className="font-bold text-stone-900">Quality Guaranteed</h4>
                <p className="text-stone-500 text-xs">30-day warranty on all labor performed.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {coreServices.map((service, index) => (
              <motion.div
                key={service.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="mb-8 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm border border-stone-100 text-stone-900 group-hover:bg-red-600 group-hover:text-white transition-all duration-500 group-hover:shadow-red-500/20 group-hover:-translate-y-2">
                  <service.icon className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold text-stone-900 mb-4">{service.name}</h3>
                <p className="text-stone-500 leading-relaxed mb-8">{service.desc}</p>
                <Link to="/request" className="text-sm font-black uppercase tracking-widest text-red-600 flex items-center gap-2 group-hover:gap-4 transition-all">
                  Book Service <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-stone-900 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-black mb-8 italic serif">Ready to start your project?</h2>
          <p className="text-xl text-stone-400 mb-12 max-w-2xl mx-auto">
            Get a managed team dispatched to your location. Professional, vetted, and reliable.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/request" className="premium-button-glow">
              Request a Quote
            </Link>
            <Link to="/pricing" className="px-8 py-4 rounded-full border border-white/20 font-bold hover:bg-white/5 transition-all">
              View Pricing Guide
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
