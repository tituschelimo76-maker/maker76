import { motion } from 'motion/react';
import { Search, Book, MessageSquare, Phone, Mail, ChevronRight, FileText, Settings, HelpCircle } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';

const supportCategories = [
  { icon: Book, title: 'Installation Guides', desc: 'Step-by-step instructions for every home setup.' },
  { icon: Settings, title: 'Troubleshooting', desc: 'Common issues and how to fix them quickly.' },
  { icon: FileText, title: 'User Manuals', desc: 'Downloadable PDFs for all Aura products.' },
  { icon: HelpCircle, title: 'FAQs', desc: 'Answers to the most frequently asked questions.' }
];

export default function Support() {
  return (
    <div className="pt-32 pb-24 px-6 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-8">How can we <span className="text-gradient">help?</span></h1>
          <div className="relative max-w-xl mx-auto">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={24} />
            <input
              type="text"
              placeholder="Search for articles, guides, and more..."
              className="w-full pl-16 pr-6 py-5 rounded-full bg-white border border-slate-200 shadow-xl shadow-slate-200/50 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all text-lg"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {supportCategories.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-[2.5rem] bg-white border border-slate-100 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-500/5 transition-all group cursor-pointer"
            >
              <div className="w-14 h-14 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <cat.icon size={28} />
              </div>
              <h3 className="text-xl font-display font-bold mb-3">{cat.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-6">{cat.desc}</p>
              <div className="text-brand-600 font-bold text-sm flex items-center gap-2 group-hover:translate-x-1 transition-transform">
                Explore <ChevronRight size={16} />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          <div className="p-12 rounded-[3rem] bg-slate-900 text-white flex flex-col justify-between">
            <div>
              <h2 className="text-3xl font-display font-bold mb-6">Can't find what you're looking for?</h2>
              <p className="text-slate-400 text-lg mb-10">Our support team is available 24/7 to help you with any questions or technical issues.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-center gap-4 p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer">
                <div className="w-12 h-12 rounded-xl bg-brand-500 flex items-center justify-center text-white">
                  <MessageSquare size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold">Live Chat</p>
                  <p className="text-xs text-slate-500">Average wait: 2m</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer">
                <div className="w-12 h-12 rounded-xl bg-energy-500 flex items-center justify-center text-white">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold">Call Us</p>
                  <p className="text-xs text-slate-500">+1 (888) AURA</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-12 rounded-[3rem] bg-white border border-slate-100 shadow-sm">
            <h2 className="text-3xl font-display font-bold mb-8 text-slate-900">Send us a message</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-500 uppercase tracking-widest">Full Name</label>
                  <input type="text" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-500 uppercase tracking-widest">Email Address</label>
                  <input type="email" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-500 uppercase tracking-widest">Subject</label>
                <select className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all appearance-none">
                  <option>Technical Support</option>
                  <option>Sales Inquiry</option>
                  <option>Warranty Claim</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-500 uppercase tracking-widest">Message</label>
                <textarea rows={4} className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 transition-all resize-none"></textarea>
              </div>
              <Button size="lg" className="w-full">Send Message</Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
