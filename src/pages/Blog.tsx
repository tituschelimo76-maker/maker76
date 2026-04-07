import { motion } from 'motion/react';
import { Calendar, Clock, ArrowRight, ChevronRight, Tag } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';

const posts = [
  {
    id: 1,
    title: '10 Ways to Save on Your Energy Bill This Winter',
    excerpt: 'Discover simple yet effective tips to keep your home warm without breaking the bank.',
    category: 'Energy Savings',
    date: 'Oct 24, 2025',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 2,
    title: 'The Future of Smart Home Automation',
    excerpt: 'How AI and machine learning are transforming the way we interact with our living spaces.',
    category: 'Technology',
    date: 'Oct 18, 2025',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 3,
    title: 'Understanding Indoor Air Quality',
    excerpt: 'Why monitoring CO2 and VOC levels is crucial for your family\'s health and well-being.',
    category: 'Health',
    date: 'Oct 12, 2025',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800'
  }
];

export default function Blog() {
  return (
    <div className="pt-32 pb-24 px-6 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <div className="max-w-2xl">
            <h1 className="text-5xl font-display font-bold mb-6">Aura <span className="text-gradient">Insights.</span></h1>
            <p className="text-xl text-slate-600">Expert advice on energy efficiency, smart home technology, and sustainable living.</p>
          </div>
          <div className="flex gap-4">
            {['All', 'Energy', 'Tech', 'Health'].map((cat) => (
              <Button key={cat} variant={cat === 'All' ? 'primary' : 'outline'} size="sm" className="px-6">
                {cat}
              </Button>
            ))}
          </div>
        </div>

        {/* Featured Post */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative rounded-[3rem] overflow-hidden bg-white border border-slate-100 shadow-sm mb-16 group cursor-pointer"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="aspect-[16/9] lg:aspect-auto overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?auto=format&fit=crop&q=80&w=1200"
                alt="Featured Post"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-12 flex flex-col justify-center">
              <div className="flex items-center gap-4 mb-6">
                <span className="px-4 py-1.5 rounded-full bg-brand-50 text-brand-600 text-xs font-bold uppercase tracking-widest">Featured</span>
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <Calendar size={14} /> Oct 28, 2025
                </div>
              </div>
              <h2 className="text-4xl font-display font-bold mb-6 group-hover:text-brand-600 transition-colors leading-tight">Aura Pro Gen 3: Designing the Next Generation of Smart Comfort</h2>
              <p className="text-lg text-slate-500 mb-10 leading-relaxed">Go behind the scenes with our design team to see how we created our most advanced and beautiful thermostat yet.</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img src="https://i.pravatar.cc/100?u=aura" alt="Author" className="w-10 h-10 rounded-full" referrerPolicy="no-referrer" />
                  <div>
                    <p className="text-sm font-bold text-slate-900">Sarah Jenkins</p>
                    <p className="text-xs text-slate-500">Head of Design</p>
                  </div>
                </div>
                <div className="text-brand-600 font-bold flex items-center gap-2 group-hover:translate-x-1 transition-transform">
                  Read Article <ArrowRight size={20} />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Post Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {posts.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all group cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 left-6 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-sm text-slate-900 text-xs font-bold uppercase tracking-widest">
                  {post.category}
                </div>
              </div>

              <div className="p-8 flex flex-col flex-grow">
                <div className="flex items-center gap-4 text-xs text-slate-400 mb-4 font-bold uppercase tracking-widest">
                  <div className="flex items-center gap-1"><Calendar size={12} /> {post.date}</div>
                  <div className="flex items-center gap-1"><Clock size={12} /> {post.readTime}</div>
                </div>
                <h3 className="text-xl font-display font-bold mb-4 group-hover:text-brand-600 transition-colors flex-grow">{post.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-8">{post.excerpt}</p>
                <div className="text-brand-600 font-bold text-sm flex items-center gap-2 group-hover:translate-x-1 transition-transform">
                  Read More <ChevronRight size={16} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Newsletter */}
        <section className="mt-24 py-20 px-12 rounded-[3rem] bg-slate-900 text-white text-center overflow-hidden relative">
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Stay updated with Aura.</h2>
            <p className="text-slate-400 mb-10">Get the latest smart home tips and exclusive offers delivered straight to your inbox.</p>
            <form className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-grow px-8 py-4 rounded-full bg-white/5 border border-white/10 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all"
              />
              <Button size="lg" className="px-10">Subscribe</Button>
            </form>
            <p className="text-xs text-slate-500 mt-6">By subscribing, you agree to our Privacy Policy and Terms of Service.</p>
          </div>
          
          {/* Background decoration */}
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(14,165,233,0.1),transparent_70%)] pointer-events-none" />
        </section>
      </div>
    </div>
  );
}
