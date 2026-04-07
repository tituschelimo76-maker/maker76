import { motion } from 'motion/react';
import { Star, ShoppingCart, Check, Info, Filter, ChevronDown } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { cn } from '@/src/lib/utils';

const products = [
  {
    id: 1,
    name: 'Aura Pro Gen 3',
    price: 249,
    rating: 4.9,
    reviews: 1240,
    image: 'https://images.unsplash.com/photo-1594315522277-f9a4444463d7?auto=format&fit=crop&q=80&w=800',
    features: ['Air Quality Sensor', '4" Touch Display', '2 Room Sensors Included', 'Voice Control Built-in'],
    tag: 'Best Seller',
    color: 'bg-brand-600'
  },
  {
    id: 2,
    name: 'Aura Lite',
    price: 169,
    rating: 4.7,
    reviews: 850,
    image: 'https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?auto=format&fit=crop&q=80&w=800',
    features: ['Energy Savings AI', '3" Touch Display', 'Remote App Control', 'Works with Alexa/Google'],
    tag: 'Best Value',
    color: 'bg-energy-600'
  },
  {
    id: 3,
    name: 'Aura Smart Sensor (2-Pack)',
    price: 79,
    rating: 4.8,
    reviews: 420,
    image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=800',
    features: ['Occupancy Detection', 'Temperature Monitoring', '5-Year Battery Life', 'Easy Peel-and-Stick'],
    tag: 'Essential Accessory',
    color: 'bg-slate-600'
  }
];

export default function Shop() {
  return (
    <div className="pt-32 pb-24 px-6 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <div className="max-w-2xl">
            <h1 className="text-5xl font-display font-bold mb-6">Upgrade your home climate.</h1>
            <p className="text-xl text-slate-600">Choose the Aura system that fits your lifestyle and start saving on energy bills from day one.</p>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="outline" className="gap-2">
              <Filter size={18} /> Filter
            </Button>
            <Button variant="outline" className="gap-2">
              Sort By: Popular <ChevronDown size={18} />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-brand-500/10 transition-all group flex flex-col"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className={cn("absolute top-6 left-6 px-4 py-1.5 rounded-full text-white text-xs font-bold uppercase tracking-widest", product.color)}>
                  {product.tag}
                </div>
              </div>

              <div className="p-8 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-display font-bold mb-1">{product.name}</h3>
                    <div className="flex items-center gap-1 text-yellow-400">
                      <Star size={14} fill="currentColor" />
                      <span className="text-sm font-bold text-slate-900">{product.rating}</span>
                      <span className="text-sm font-medium text-slate-400">({product.reviews})</span>
                    </div>
                  </div>
                  <div className="text-3xl font-display font-bold text-brand-600">${product.price}</div>
                </div>

                <ul className="space-y-3 mb-8 flex-grow">
                  {product.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-3 text-slate-600 text-sm">
                      <div className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                        <Check size={12} />
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="flex gap-3">
                  <Button className="flex-grow gap-2">
                    <ShoppingCart size={18} /> Add to Cart
                  </Button>
                  <Button variant="outline" className="px-4">
                    <Info size={18} />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bundle Offer */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-24 p-12 rounded-[3rem] bg-brand-600 text-white relative overflow-hidden"
        >
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block px-4 py-1.5 rounded-full bg-white/20 text-white text-xs font-bold uppercase tracking-widest mb-6">Limited Time Offer</div>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">The Whole Home Bundle</h2>
              <p className="text-xl text-brand-100 mb-8">Get the Aura Pro Gen 3 + 4 Smart Sensors and save $60. Perfect for multi-story homes.</p>
              <div className="flex items-center gap-6">
                <div className="text-4xl font-display font-bold">$349 <span className="text-xl font-medium text-brand-200 line-through ml-2">$409</span></div>
                <Button className="bg-white text-brand-600 hover:bg-brand-50">Shop Bundle</Button>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-square rounded-3xl bg-white/10 backdrop-blur-sm p-4 flex items-center justify-center">
                  <img src="https://images.unsplash.com/photo-1594315522277-f9a4444463d7?auto=format&fit=crop&q=80&w=400" alt="Aura Pro" className="rounded-2xl" referrerPolicy="no-referrer" />
                </div>
                <div className="aspect-square rounded-3xl bg-white/10 backdrop-blur-sm p-4 flex items-center justify-center">
                  <img src="https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=400" alt="Sensor" className="rounded-2xl" referrerPolicy="no-referrer" />
                </div>
              </div>
            </div>
          </div>
          
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 -skew-x-12 transform translate-x-1/4" />
        </motion.div>
      </div>
    </div>
  );
}
