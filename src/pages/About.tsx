import { motion } from 'motion/react';
import { Leaf, Users, Zap, Shield, Globe, Award } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-24">
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-8">Redefining <span className="text-gradient">home comfort.</span></h1>
          <p className="text-xl text-slate-600 leading-relaxed">Founded in 2020, Aura was born from a simple question: Why is home climate control so complicated and wasteful?</p>
        </div>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000"
              alt="Aura Office"
              className="rounded-[3rem] shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-10 -right-10 glass p-8 rounded-3xl shadow-xl max-w-xs">
              <p className="text-4xl font-display font-bold text-brand-600 mb-2">1M+</p>
              <p className="text-slate-600 font-medium">Homes powered by Aura intelligence across the globe.</p>
            </div>
          </div>
          <div>
            <h2 className="text-4xl font-display font-bold mb-8">Our Mission</h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              We believe that technology should serve humanity and the planet. By combining cutting-edge AI with beautiful hardware, we're helping homeowners save money and reduce their carbon footprint without sacrificing comfort.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {[
                { icon: Leaf, title: 'Sustainability', desc: 'Committed to net-zero operations by 2030.' },
                { icon: Zap, title: 'Innovation', desc: 'Holding 40+ patents in thermal sensing.' },
                { icon: Users, title: 'Community', desc: 'Supporting local energy initiatives.' },
                { icon: Shield, title: 'Privacy', desc: 'Your data stays yours. Always encrypted.' }
              ].map((item, i) => (
                <div key={i}>
                  <div className="w-10 h-10 bg-brand-50 text-brand-600 rounded-xl flex items-center justify-center mb-4">
                    <item.icon size={20} />
                  </div>
                  <h4 className="font-display font-bold mb-2">{item.title}</h4>
                  <p className="text-sm text-slate-500">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 bg-slate-50 rounded-[4rem] px-12 text-center">
          <h2 className="text-4xl font-display font-bold mb-16">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: Globe, title: 'Global Impact', desc: 'Every Aura installed is a step toward a more sustainable future.' },
              { icon: Award, title: 'Quality First', desc: 'We build products that last, using premium materials and rigorous testing.' },
              { icon: Users, title: 'User Centric', desc: 'We listen to our community to build features that actually matter.' }
            ].map((value, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-brand-600 shadow-sm mb-6">
                  <value.icon size={32} />
                </div>
                <h3 className="text-xl font-display font-bold mb-4">{value.title}</h3>
                <p className="text-slate-600 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
