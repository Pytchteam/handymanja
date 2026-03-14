import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ShoppingBag, ArrowRight, ShieldCheck, Truck, Star } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Mahogany Dining Table",
    price: "$125,000",
    desc: "Hand-crafted solid mahogany 6-seater. Built for generations.",
    img: "https://picsum.photos/seed/table/600/400",
    tag: "Heirloom Quality"
  },
  {
    id: 2,
    name: "Modern Accent Chair",
    price: "$45,000",
    desc: "Sleek design with local cedar frame and premium upholstery.",
    img: "https://picsum.photos/seed/chair/600/400",
    tag: "Best Seller"
  },
  {
    id: 3,
    name: "Floating Oak Shelves",
    price: "$12,000",
    desc: "Set of 3 minimalist floating shelves. Easy mount system.",
    img: "https://picsum.photos/seed/shelf/600/400"
  },
  {
    id: 4,
    name: "Custom Bed Frame",
    price: "$85,000",
    desc: "Queen size with integrated storage and reinforced slats.",
    img: "https://picsum.photos/seed/bed/600/400"
  },
  {
    id: 5,
    name: "Cedar Coffee Table",
    price: "$32,000",
    desc: "Natural finish cedar with industrial steel legs.",
    img: "https://picsum.photos/seed/coffee/600/400"
  },
  {
    id: 6,
    name: "Office Desk (Hardwood)",
    price: "$55,000",
    desc: "Ergonomic height with cable management and drawer.",
    img: "https://picsum.photos/seed/desk/600/400"
  }
];

export default function FurnitureShop() {
  return (
    <div className="bg-stone-50">
      {/* Hero */}
      <section className="bg-stone-950 py-32 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://picsum.photos/seed/furniture-shop/1920/1080" alt="Furniture" className="h-full w-full object-cover" referrerPolicy="no-referrer" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-red-500 font-bold tracking-widest uppercase mb-4 block">Ready to Ship</span>
            <h1 className="text-5xl font-black sm:text-7xl mb-8 leading-none">
              The <span className="text-red-500 italic serif">Furniture</span> Shop
            </h1>
            <p className="mx-auto max-w-2xl text-xl text-stone-400">
              Premium, builder-direct pieces ready for your home. No retail markups, just pure quality.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Catalog */}
      <section className="py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className="bg-white rounded-[2.5rem] overflow-hidden border border-stone-100 shadow-sm hover:shadow-xl transition-all group"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img src={product.img} alt={product.name} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                  {product.tag && (
                    <span className="absolute top-6 left-6 text-[10px] font-black uppercase tracking-widest text-white bg-red-600 px-3 py-1 rounded-full">
                      {product.tag}
                    </span>
                  )}
                </div>
                <div className="p-10">
                  <h3 className="text-xl font-bold text-stone-900 mb-2">{product.name}</h3>
                  <p className="text-stone-500 text-sm leading-relaxed mb-6">{product.desc}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-black text-stone-900">{product.price}</span>
                    <button className="h-12 w-12 rounded-full bg-stone-900 text-white flex items-center justify-center hover:bg-red-600 transition-colors shadow-lg">
                      <ShoppingBag className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom CTA */}
      <section className="py-24 bg-stone-100 border-y border-stone-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="bg-white rounded-[3rem] p-12 sm:p-20 flex flex-col lg:flex-row items-center justify-between gap-12 shadow-sm border border-stone-200">
            <div className="max-w-xl">
              <h2 className="text-3xl font-black text-stone-900 mb-6 italic serif">Need something unique?</h2>
              <p className="text-stone-500 leading-relaxed">
                If you don't see the perfect piece here, our builders can create it for you. Custom sizes, specific woods, and unique designs.
              </p>
            </div>
            <Link to="/furniture" className="premium-button-glow whitespace-nowrap">
              Explore Custom Builds
            </Link>
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="py-32 bg-stone-950 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: ShieldCheck, title: "Lifetime Warranty", desc: "We stand by the structural integrity of every piece we build." },
              { icon: Truck, title: "Island-wide Delivery", desc: "Safe, professional delivery to any parish in Jamaica." },
              { icon: Star, title: "Artisan Crafted", desc: "No mass production. Every item is finished by hand." }
            ].map((item, i) => (
              <div key={i} className="text-center">
                <item.icon className="h-10 w-10 text-red-500 mx-auto mb-6" />
                <h4 className="text-lg font-bold mb-2">{item.title}</h4>
                <p className="text-stone-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
