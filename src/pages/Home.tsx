import { motion } from 'motion/react';
import { Zap, Shield, Smartphone, Wind, Leaf, Star, ArrowRight, CheckCircle2, Play, ChevronRight } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { Link } from 'react-router-dom';
import { cn } from '@/src/lib/utils';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: { staggerChildren: 0.1 }
};

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen pt-32 pb-20 px-6 flex items-center bg-gradient-to-b from-brand-50 to-white overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-100 text-brand-700 text-sm font-semibold mb-6">
              <Zap size={16} fill="currentColor" />
              <span>New: Aura Pro Gen 3 is here</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-[1.1] mb-6 tracking-tight">
              Comfort that <span className="text-gradient">saves energy</span> automatically.
            </h1>
            <p className="text-xl text-slate-600 mb-10 max-w-lg leading-relaxed">
              Aura learns your lifestyle and adjusts your home's climate to maximize comfort while reducing energy bills by up to 26%.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="group">
                Shop Aura Pro
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Button>
              <Button variant="outline" size="lg" className="group">
                <Play className="mr-2 fill-slate-900" size={16} />
                See How It Works
              </Button>
            </div>
            
            <div className="mt-12 flex items-center gap-6">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    src={`https://i.pravatar.cc/100?u=${i}`}
                    alt="User"
                    className="w-10 h-10 rounded-full border-2 border-white"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-yellow-400 mb-0.5">
                  {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="text-sm text-slate-500 font-medium">Trusted by 2.4M+ homeowners</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 bg-white rounded-[3rem] shadow-2xl p-4 border-8 border-slate-100 max-w-md mx-auto aspect-square flex items-center justify-center overflow-hidden group">
              <img
                src="https://images.unsplash.com/photo-1594315522277-f9a4444463d7?auto=format&fit=crop&q=80&w=800"
                alt="Aura Smart Thermostat"
                className="w-full h-full object-cover rounded-[2.5rem] group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex items-end p-8">
                <div className="text-white">
                  <p className="text-sm font-medium opacity-80 mb-1 uppercase tracking-widest">Current Temp</p>
                  <p className="text-6xl font-display font-bold">72°</p>
                </div>
              </div>
            </div>
            
            {/* Floating UI Elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 glass p-6 rounded-2xl shadow-xl z-20 hidden md:block"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-energy-100 text-energy-600 rounded-full flex items-center justify-center">
                  <Leaf size={24} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Energy Saved</p>
                  <p className="text-xl font-display font-bold text-slate-900">$42.50 <span className="text-sm font-medium text-energy-600">this month</span></p>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-10 -left-10 glass p-6 rounded-2xl shadow-xl z-20 hidden md:block"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center">
                  <Smartphone size={24} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Remote Control</p>
                  <p className="text-xl font-display font-bold text-slate-900">Active <span className="text-sm font-medium text-brand-600">via App</span></p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
        
        {/* Background Decorations */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-50/50 -skew-x-12 transform translate-x-1/4 -z-0" />
      </section>

      {/* Social Proof / Trust */}
      <section className="py-12 border-y border-slate-100 bg-slate-50/50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-sm font-bold text-slate-400 uppercase tracking-[0.2em] mb-10">Works with your smart home</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-50 grayscale hover:grayscale-0 transition-all">
            {['Apple HomeKit', 'Amazon Alexa', 'Google Home', 'Samsung SmartThings', 'IFTTT'].map((brand) => (
              <span key={brand} className="text-xl font-display font-bold text-slate-900">{brand}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Built for comfort, designed for efficiency.</h2>
            <p className="text-lg text-slate-600">Aura isn't just a thermostat. It's an intelligent climate control system that understands your home's unique thermal profile.</p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {[
              {
                icon: Leaf,
                title: 'Unmatched Savings',
                desc: 'Save up to 26% on heating and cooling costs with AI-driven scheduling.',
                color: 'bg-energy-50 text-energy-600'
              },
              {
                icon: Wind,
                title: 'Smart Comfort',
                desc: 'Sensors detect occupancy and adjust temperature in the rooms that matter most.',
                color: 'bg-brand-50 text-brand-600'
              },
              {
                icon: Shield,
                title: 'Air Quality Monitoring',
                desc: 'Built-in sensors track indoor air quality and alert you when it\'s time to change filters.',
                color: 'bg-purple-50 text-purple-600'
              },
              {
                icon: Smartphone,
                title: 'Remote Control',
                desc: 'Adjust your home temperature from anywhere in the world with the Aura App.',
                color: 'bg-blue-50 text-blue-600'
              },
              {
                icon: Zap,
                title: 'Easy Installation',
                desc: 'Install in 45 minutes or less with our step-by-step guided setup.',
                color: 'bg-yellow-50 text-yellow-600'
              },
              {
                icon: CheckCircle2,
                title: 'Voice Control',
                desc: 'Hands-free control with Siri, Alexa, or Google Assistant integration.',
                color: 'bg-indigo-50 text-indigo-600'
              }
            ].map((benefit, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="p-8 rounded-3xl bg-white border border-slate-100 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-500/5 transition-all group"
              >
                <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform", benefit.color)}>
                  <benefit.icon size={28} />
                </div>
                <h3 className="text-xl font-display font-bold mb-3">{benefit.title}</h3>
                <p className="text-slate-600 leading-relaxed">{benefit.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Product Preview */}
      <section className="py-24 px-6 bg-slate-900 text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 leading-tight">Meet the Aura Pro.<br /><span className="text-brand-400">Our most advanced yet.</span></h2>
            <ul className="space-y-6 mb-12">
              {[
                'Brilliant 4-inch touch display',
                'Built-in air quality sensor',
                'Advanced occupancy detection',
                'Premium glass and metal finish',
                'Includes 2 Smart Room Sensors'
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-4 text-lg text-slate-300">
                  <div className="w-6 h-6 rounded-full bg-brand-500/20 flex items-center justify-center text-brand-400">
                    <CheckCircle2 size={18} />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-6">
              <Button size="lg">Buy Aura Pro — $249</Button>
              <Link to="/shop" className="text-brand-400 font-bold flex items-center gap-2 hover:underline">
                Compare Models <ChevronRight size={20} />
              </Link>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?auto=format&fit=crop&q=80&w=1000"
              alt="Aura Pro"
              className="rounded-[3rem] shadow-2xl shadow-brand-500/20"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-500 rounded-full flex flex-col items-center justify-center text-white rotate-12 shadow-2xl">
              <p className="text-xs font-bold uppercase tracking-widest">Save Up To</p>
              <p className="text-4xl font-display font-black">26%</p>
              <p className="text-xs font-medium">Annually</p>
            </div>
          </motion.div>
        </div>
        
        {/* Background elements */}
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_70%_30%,rgba(14,165,233,0.15),transparent_70%)] pointer-events-none" />
      </section>

      {/* How It Works */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-display font-bold mb-4">Simple to set up. Smarter every day.</h2>
            <p className="text-slate-600">Three steps to a more comfortable, efficient home.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                step: '01',
                title: 'Easy Install',
                desc: 'Replace your old thermostat in under 45 minutes with our guided app setup.'
              },
              {
                step: '02',
                title: 'Connect & Learn',
                desc: 'Aura connects to your Wi-Fi and begins learning your schedule and preferences.'
              },
              {
                step: '03',
                title: 'Save & Relax',
                desc: 'Aura takes over, optimizing your home climate for maximum savings and comfort.'
              }
            ].map((step, i) => (
              <div key={i} className="relative group">
                <div className="text-8xl font-display font-black text-slate-100 absolute -top-10 -left-4 group-hover:text-brand-50 transition-colors -z-10">{step.step}</div>
                <h3 className="text-2xl font-display font-bold mb-4 pt-4">{step.title}</h3>
                <p className="text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6 bg-brand-600 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-8">Ready to upgrade your home?</h2>
          <p className="text-xl text-brand-100 mb-10">Join millions of happy customers and start saving on your energy bills today.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" className="bg-white text-brand-600 hover:bg-brand-50">Shop Now</Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">Contact Sales</Button>
          </div>
        </div>
        
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,white_1px,transparent_1px)] bg-[length:40px_40px]" />
        </div>
      </section>
    </div>
  );
}
