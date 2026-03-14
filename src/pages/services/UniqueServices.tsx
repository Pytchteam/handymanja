import { motion } from "motion/react";
import { 
  Car, Waves, Wind, Tractor, Warehouse, Home as HomeIcon,
  Sun, ArrowRight, Zap, ShieldCheck, Star, Sparkles
} from "lucide-react";
import { Link } from "react-router-dom";

const uniqueServices = [
  { name: "EV Charger Installs", icon: Car, desc: "Future-proof your property with professional electric vehicle charging station installations for homes and businesses." },
  { name: "Water Tank Maintenance", icon: Waves, desc: "Comprehensive care for your water security: tank cleaning, pump repairs, and advanced filtration system installs." },
  { name: "AC Service", icon: Wind, desc: "Keep your cool with expert AC maintenance, deep cleaning, gas refills, and precision new unit installations." },
  { name: "Farm Support", icon: Tractor, desc: "Specialized labor and equipment management for agricultural projects, from crop care to infrastructure." },
  { name: "Container Conversion", icon: Warehouse, desc: "Innovative architectural solutions. We turn shipping containers into high-end shops, homes, or mobile offices." },
  { name: "Custom Furniture", icon: HomeIcon, desc: "Direct-from-builder bespoke furniture. High-quality local craftsmanship at prices that beat retail stores." },
  { name: "Renewable Energy", icon: Sun, desc: "Sustainable power solutions. Expert installation and maintenance of solar panels and wind turbine systems." },
];

export default function UniqueServices() {
  return (
    <div className="bg-stone-50">
      {/* Hero */}
      <section className="bg-red-950 py-32 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://picsum.photos/seed/tech/1920/1080" alt="Unique Services" className="h-full w-full object-cover" referrerPolicy="no-referrer" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="text-red-400 font-bold tracking-widest uppercase mb-4 block">Specialized Solutions</span>
            <h1 className="text-5xl font-black sm:text-7xl mb-8 leading-none">
              Unique <span className="text-red-400 italic serif">Services</span>
            </h1>
            <p className="text-xl text-red-100/70 leading-relaxed">
              Beyond the basics. We provide specialized expertise for modern infrastructure, sustainable energy, and innovative architectural projects.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white border-b border-stone-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex gap-6">
              <Zap className="h-10 w-10 text-red-600 flex-shrink-0" />
              <div>
                <h4 className="font-bold text-stone-900 mb-2">Modern Tech</h4>
                <p className="text-stone-500 text-sm">Specialized in EV and renewable energy infrastructure.</p>
              </div>
            </div>
            <div className="flex gap-6">
              <Sparkles className="h-10 w-10 text-red-600 flex-shrink-0" />
              <div>
                <h4 className="font-bold text-stone-900 mb-2">Innovation</h4>
                <p className="text-stone-500 text-sm">Creative solutions like container conversions and custom builds.</p>
              </div>
            </div>
            <div className="flex gap-6">
              <Star className="h-10 w-10 text-red-600 flex-shrink-0" />
              <div>
                <h4 className="font-bold text-stone-900 mb-2">Expert Sourcing</h4>
                <p className="text-stone-500 text-sm">We find the rare specialists that traditional firms can't.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="space-y-24">
            {uniqueServices.map((service, index) => (
              <motion.div
                key={service.name}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`flex flex-col lg:flex-row items-center gap-16 ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
              >
                <div className="flex-1">
                  <div className="mb-8 inline-flex h-20 w-20 items-center justify-center rounded-[2rem] bg-red-600 text-white shadow-xl shadow-red-500/20">
                    <service.icon className="h-10 w-10" />
                  </div>
                  <h3 className="text-4xl font-black text-stone-900 mb-6">{service.name}</h3>
                  <p className="text-xl text-stone-500 leading-relaxed mb-10">{service.desc}</p>
                  <Link to="/request" className="premium-button inline-block">
                    Get Started with {service.name}
                  </Link>
                </div>
                <div className="flex-1 w-full">
                  <div className="aspect-[16/10] rounded-[3rem] overflow-hidden shadow-2xl relative group">
                    <img 
                      src={`https://picsum.photos/seed/${service.name.replace(/\s/g, '')}/800/500`} 
                      alt={service.name} 
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-red-900/10 group-hover:bg-transparent transition-colors duration-500" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Request */}
      <section className="py-32 bg-stone-950 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-black mb-8 italic serif">Have a truly unique project?</h2>
          <p className="text-xl text-stone-400 mb-12 max-w-2xl mx-auto">
            Our "Special Projects" division is built for the unconventional. If it involves property, labor, and management, we can handle it.
          </p>
          <Link to="/request" className="premium-button-glow">
            Consult on Special Project
          </Link>
        </div>
      </section>
    </div>
  );
}
