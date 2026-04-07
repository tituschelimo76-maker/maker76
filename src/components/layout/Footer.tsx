import { Link } from 'react-router-dom';
import { Zap, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const footerLinks = {
  Product: [
    { name: 'Smart Thermostat', path: '/shop' },
    { name: 'Aura Sensors', path: '/shop' },
    { name: 'How it Works', path: '/how-it-works' },
    { name: 'Energy Savings', path: '/how-it-works' },
  ],
  Company: [
    { name: 'About Us', path: '/about' },
    { name: 'Sustainability', path: '/about' },
    { name: 'Careers', path: '/about' },
    { name: 'Press', path: '/blog' },
  ],
  Support: [
    { name: 'Help Center', path: '/support' },
    { name: 'Installation Guides', path: '/support' },
    { name: 'Warranty', path: '/support' },
    { name: 'Contact Us', path: '/support' },
  ],
  Resources: [
    { name: 'Blog', path: '/blog' },
    { name: 'Smart Home Guide', path: '/blog' },
    { name: 'Developer API', path: '/support' },
    { name: 'Privacy Policy', path: '/support' },
  ],
};

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6 group">
              <div className="w-10 h-10 bg-brand-500 rounded-xl flex items-center justify-center text-white group-hover:rotate-12 transition-transform">
                <Zap size={24} fill="currentColor" />
              </div>
              <span className="text-2xl font-display font-bold tracking-tighter text-white">AURA</span>
            </Link>
            <p className="text-slate-400 mb-8 max-w-sm leading-relaxed">
              Redefining home comfort through intelligent automation and sustainable energy solutions. Join the million homes saving with Aura.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-brand-600 hover:text-white transition-all"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title} className="lg:col-span-1">
              <h4 className="text-white font-display font-semibold mb-6 uppercase tracking-wider text-sm">{title}</h4>
              <ul className="space-y-4">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link to={link.path} className="hover:text-brand-400 transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-800 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-wrap justify-center gap-8 text-sm text-slate-500">
            <div className="flex items-center gap-2">
              <Mail size={16} /> hello@aura.com
            </div>
            <div className="flex items-center gap-2">
              <Phone size={16} /> +1 (888) AURA-HOME
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={16} /> Silicon Valley, CA
            </div>
          </div>
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Aura Smart Home Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
