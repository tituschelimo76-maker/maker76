import { motion } from 'motion/react';
import { Wind, Leaf, Zap, Smartphone, Shield, Cloud, Thermometer, Users, BarChart3, Clock } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { cn } from '@/src/lib/utils';

const steps = [
  {
    icon: Thermometer,
    title: 'Precision Sensing',
    desc: 'Aura uses advanced thermal sensors to detect your home\'s temperature with 0.1° accuracy. It doesn\'t just measure air; it understands the thermal mass of your walls and furniture.',
    color: 'bg-brand-50 text-brand-600'
  },
  {
    icon: Users,
    title: 'Occupancy Detection',
    desc: 'Using passive infrared (PIR) and radar technology, Aura knows when you\'re home and which rooms you\'re in. It automatically directs comfort to occupied spaces while saving energy in empty ones.',
    color: 'bg-energy-50 text-energy-600'
  },
  {
    icon: Cloud,
    title: 'Predictive Weather AI',
    desc: 'Aura monitors local weather forecasts and outdoor humidity. It pre-cools or pre-heats your home based on upcoming conditions, ensuring you\'re always comfortable without wasting energy.',
    color: 'bg-blue-50 text-blue-600'
  }
];

export default function HowItWorks() {
  return (
    <div className="pt-32 pb-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Hero */}
        <div className="text-center max-w-3xl mx-auto mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-8">The science of <span className="text-gradient">perfect comfort.</span></h1>
            <p className="text-xl text-slate-600 leading-relaxed">Aura combines aerospace-grade sensors with advanced machine learning to create the world's most intelligent climate control system.</p>
          </motion.div>
        </div>

        {/* Visual Diagram Section */}
        <section className="mb-32 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square bg-slate-100 rounded-[4rem] overflow-hidden relative group">
                <img
                  src="https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=1000"
                  alt="Aura Internals"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-600/10 mix-blend-multiply" />
                
                {/* Hotspots */}
                <div className="absolute top-1/4 left-1/3 w-4 h-4 bg-brand-500 rounded-full animate-ping" />
                <div className="absolute bottom-1/3 right-1/4 w-4 h-4 bg-energy-500 rounded-full animate-ping delay-700" />
              </div>
              
              {/* Floating Stat */}
              <div className="absolute -bottom-10 -right-10 glass p-8 rounded-3xl shadow-2xl z-20">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center">
                    <BarChart3 size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Efficiency Gain</p>
                    <p className="text-2xl font-display font-bold text-slate-900">+26% <span className="text-sm font-medium text-energy-600">Avg.</span></p>
                  </div>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '76%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                    className="h-full bg-brand-500"
                  />
                </div>
              </div>
            </motion.div>

            <div>
              <h2 className="text-4xl font-display font-bold mb-10">How Aura thinks.</h2>
              <div className="space-y-12">
                {steps.map((step, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.2 }}
                    className="flex gap-6"
                  >
                    <div className={cn("flex-shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center", step.color)}>
                      <step.icon size={28} />
                    </div>
                    <div>
                      <h3 className="text-xl font-display font-bold mb-3">{step.title}</h3>
                      <p className="text-slate-600 leading-relaxed">{step.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* The App Experience */}
        <section className="py-24 bg-slate-900 rounded-[4rem] text-white overflow-hidden relative">
          <div className="max-w-5xl mx-auto px-12 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-brand-400 text-sm font-semibold mb-6">
                <Smartphone size={16} />
                <span>The Aura App</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">Control your home from anywhere.</h2>
              <p className="text-xl text-slate-400 mb-10">Get real-time energy reports, adjust schedules, and receive alerts if your home's air quality drops—all from your smartphone.</p>
              
              <div className="grid grid-cols-2 gap-8 mb-12">
                <div>
                  <div className="text-3xl font-display font-bold text-brand-400 mb-2">0.1°</div>
                  <p className="text-sm text-slate-500 uppercase tracking-widest font-bold">Precision Control</p>
                </div>
                <div>
                  <div className="text-3xl font-display font-bold text-brand-400 mb-2">24/7</div>
                  <p className="text-sm text-slate-500 uppercase tracking-widest font-bold">Monitoring</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <Button className="bg-white text-slate-900 hover:bg-slate-100">App Store</Button>
                <Button variant="outline" className="border-white/20 text-white hover:bg-white/10">Google Play</Button>
              </div>
            </div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative z-10 bg-slate-800 rounded-[3rem] p-4 border-8 border-slate-700 shadow-2xl max-w-xs mx-auto">
                <img
                  src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=600"
                  alt="Aura App"
                  className="rounded-[2.5rem] w-full"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-brand-500/10 rounded-full blur-[100px] -z-0" />
            </motion.div>
          </div>
        </section>

        {/* Savings Calculator Placeholder */}
        <section className="py-24 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-4xl font-display font-bold mb-6">See how much you could save.</h2>
            <p className="text-lg text-slate-600 mb-10">Most Aura users pay for their device in energy savings within the first 12 months.</p>
            <Button size="lg" variant="outline">Try the Savings Calculator</Button>
          </div>
        </section>
      </div>
    </div>
  );
}
