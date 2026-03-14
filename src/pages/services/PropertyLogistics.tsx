import { motion } from "motion/react";
import { 
  Recycle, Box, Trash2, ArrowRight, 
  Truck, ShieldCheck, Clock, CheckCircle2,
  Package, MapPin, Warehouse
} from "lucide-react";
import { Link } from "react-router-dom";

const logisticsServices = [
  { name: "Haulage & Debris", icon: Recycle, desc: "Professional removal of construction waste, bulk trash, and site clearing. We handle the heavy lifting and disposal." },
  { name: "Professional Movers", icon: Box, desc: "Seamless residential and commercial relocation. Our teams are trained in careful packing, transport, and unpacking." },
  { name: "Post-Construction Cleaning", icon: Trash2, desc: "Deep cleaning services specifically for newly built or renovated spaces. We remove dust, paint splatters, and debris." },
  { name: "Site Logistics", icon: Warehouse, desc: "Managed coordination of materials and labor on-site to ensure smooth project flow and organization." },
];

export default function PropertyLogistics() {
  return (
    <div className="bg-stone-50">
      {/* Hero - The Funnel Hook */}
      <section className="bg-stone-950 py-32 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://picsum.photos/seed/logistics/1920/1080" alt="Logistics" className="h-full w-full object-cover" referrerPolicy="no-referrer" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-3xl"
          >
            <span className="text-red-500 font-bold tracking-widest uppercase mb-4 block">Property Logistics</span>
            <h1 className="text-5xl font-black sm:text-7xl mb-8 leading-none">
              Moving & <span className="text-red-500 italic serif">Clearing</span> Made Simple.
            </h1>
            <p className="text-xl text-stone-400 leading-relaxed">
              From construction debris removal to full-scale commercial relocation, HandyManJa manages the logistics so you don't have to. Professional, insured, and reliable.
            </p>
            <div className="mt-12 flex flex-wrap gap-6">
              <Link to="/request" className="premium-button-glow">
                Book a Clearing Team
              </Link>
              <Link to="/pricing" className="px-8 py-4 rounded-full border border-white/20 font-bold hover:bg-white/5 transition-all">
                View Logistics Rates
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-12 border-b border-stone-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center gap-4">
              <Truck className="h-8 w-8 text-red-600" />
              <div>
                <h4 className="font-bold text-stone-900">Reliable Transport</h4>
                <p className="text-stone-500 text-xs">Modern fleet for any size load.</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <ShieldCheck className="h-8 w-8 text-red-600" />
              <div>
                <h4 className="font-bold text-stone-900">Fully Insured</h4>
                <p className="text-stone-500 text-xs">Your property is protected during transit.</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Clock className="h-8 w-8 text-red-600" />
              <div>
                <h4 className="font-bold text-stone-900">On-Time Clearing</h4>
                <p className="text-stone-500 text-xs">We respect your project timelines.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-base font-bold text-red-600 uppercase tracking-widest mb-4">Our Capabilities</h2>
            <h3 className="text-4xl font-black text-stone-900 italic serif">Comprehensive Property Support</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {logisticsServices.map((service, index) => (
              <motion.div
                key={service.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-10 rounded-[3rem] border border-stone-100 shadow-sm hover:shadow-xl transition-all group"
              >
                <div className="mb-8 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-stone-50 text-stone-900 group-hover:bg-red-600 group-hover:text-white transition-colors duration-500">
                  <service.icon className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold text-stone-900 mb-4">{service.name}</h3>
                <p className="text-stone-500 leading-relaxed mb-8">{service.desc}</p>
                <Link to="/request" className="text-sm font-black uppercase tracking-widest text-red-600 flex items-center gap-2 group-hover:gap-4 transition-all">
                  Request Quote <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us - The Convincer */}
      <section className="py-32 bg-stone-900 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="relative">
              <div className="aspect-square rounded-[4rem] overflow-hidden">
                <img src="https://picsum.photos/seed/truck/800/800" alt="Haulage" className="h-full w-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="absolute -bottom-12 -right-12 bg-red-600 p-12 rounded-[3rem] hidden lg:block">
                <Package className="h-12 w-12 text-white" />
              </div>
            </div>
            <div>
              <h2 className="text-4xl font-black mb-8 leading-tight">
                Professionalism in <br /> <span className="text-red-500 italic serif">Every Load.</span>
              </h2>
              <p className="text-xl text-stone-400 mb-12 leading-relaxed">
                Unlike informal haulage services, HandyManJa provides a managed experience. We track every load, ensure proper disposal at authorized sites, and provide professional crews who respect your property.
              </p>
              <ul className="space-y-6">
                {[
                  "Authorized disposal at legal dump sites.",
                  "Professional packing materials provided.",
                  "Background-checked moving crews.",
                  "Real-time coordination via project managers."
                ].map((item) => (
                  <li key={item} className="flex items-center gap-4">
                    <CheckCircle2 className="h-6 w-6 text-red-500" />
                    <span className="font-bold">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-red-900 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-black mb-8 italic serif">Ready to clear the way?</h2>
          <p className="text-xl text-red-100 mb-12 max-w-2xl mx-auto">
            Get a professional logistics team dispatched to your location. Fast, efficient, and managed.
          </p>
          <Link to="/request" className="premium-button-glow">
            Book Logistics Service
          </Link>
        </div>
      </section>
    </div>
  );
}
