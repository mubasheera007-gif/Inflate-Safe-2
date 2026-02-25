import React from 'react';
import { Link } from 'react-router-dom';
import { Twitter, Facebook, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-black pt-20 pb-10 border-t border-brand-marron/30 overflow-hidden relative">
      {/* Background Glow */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-brand-navy/10 blur-[120px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-brand-marron/10 blur-[100px] rounded-full pointer-events-none -z-10" />

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="flex flex-col gap-6">
            <Link to="/" className="flex items-center gap-3">
              <img 
                src="https://miaoda-conversation-file.s3cdn.medo.dev/user-9swen2wwapkw/conv-9sweoe9tuwao/20260222/file-9t6empp4efwg.png" 
                alt="InflateSafe Logo" 
                className="w-12 h-12 object-contain"
              />
              <span className="text-3xl font-bold tracking-tighter text-white uppercase">
                INFLATE<span className="text-brand-orange">SAFE</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Next-generation AI-powered smart airbag technology for motorcyclists. Engineered for speed, safety, and ultimate protection on every ride.
            </p>
            <div className="flex gap-4 items-center">
              <Link to="#" className="text-gray-400 hover:text-brand-orange transition-colors"><Twitter className="w-5 h-5" /></Link>
              <Link to="#" className="text-gray-400 hover:text-brand-orange transition-colors"><Instagram className="w-5 h-5" /></Link>
              <Link to="#" className="text-gray-400 hover:text-brand-orange transition-colors"><Facebook className="w-5 h-5" /></Link>
              <Link to="#" className="text-gray-400 hover:text-brand-orange transition-colors"><Linkedin className="w-5 h-5" /></Link>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold tracking-widest uppercase text-xs mb-8">Navigation</h4>
            <ul className="flex flex-col gap-4">
              <li><Link to="/features" className="text-gray-400 hover:text-brand-orange text-sm transition-colors uppercase tracking-widest">Features</Link></li>
              <li><Link to="/technology" className="text-gray-400 hover:text-brand-orange text-sm transition-colors uppercase tracking-widest">Technology</Link></li>
              <li><Link to="/pricing" className="text-gray-400 hover:text-brand-orange text-sm transition-colors uppercase tracking-widest">Pricing</Link></li>
              <li><Link to="/blog" className="text-gray-400 hover:text-brand-orange text-sm transition-colors uppercase tracking-widest">Blog</Link></li>
              <li><Link to="/faq" className="text-gray-400 hover:text-brand-orange text-sm transition-colors uppercase tracking-widest">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold tracking-widest uppercase text-xs mb-8">Customer Support</h4>
            <ul className="flex flex-col gap-4">
              <li><Link to="/contact" className="text-gray-400 hover:text-brand-orange text-sm transition-colors uppercase tracking-widest">Contact Us</Link></li>
              <li><Link to="/shipping" className="text-gray-400 hover:text-brand-orange text-sm transition-colors uppercase tracking-widest">Shipping & Returns</Link></li>
              <li><Link to="/warranty" className="text-gray-400 hover:text-brand-orange text-sm transition-colors uppercase tracking-widest">Warranty</Link></li>
              <li><Link to="/tos" className="text-gray-400 hover:text-brand-orange text-sm transition-colors uppercase tracking-widest">Terms of Service</Link></li>
              <li><Link to="/privacy" className="text-gray-400 hover:text-brand-orange text-sm transition-colors uppercase tracking-widest">Privacy Policy</Link></li>
            </ul>
          </div>

          <div className="flex flex-col gap-8">
            <div>
              <h4 className="text-white font-bold tracking-widest uppercase text-xs mb-4">Contact Info</h4>
              <ul className="flex flex-col gap-4">
                <li className="flex items-center gap-3 text-gray-400 text-sm"><Mail className="w-4 h-4 text-brand-orange" /> support@inflatesafe.com</li>
                <li className="flex items-center gap-3 text-gray-400 text-sm"><Phone className="w-4 h-4 text-brand-orange" /> +1 (800) 555-SAFE</li>
                <li className="flex items-center gap-3 text-gray-400 text-sm"><MapPin className="w-4 h-4 text-brand-orange" /> Berlin, Germany</li>
              </ul>
            </div>
            <div className="p-4 border border-brand-marron/50 bg-brand-marron/10">
              <p className="text-xs text-brand-orange font-bold uppercase tracking-widest mb-2">Subscribe to News</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Email" 
                  className="bg-brand-black border border-brand-marron/30 px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-orange flex-1" 
                />
                <button className="bg-brand-orange text-white text-[10px] font-bold px-4 py-2 uppercase tracking-widest">Join</button>
              </div>
            </div>
          </div>
        </div>

        <Separator className="bg-brand-marron/20 mb-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-[10px] uppercase tracking-widest">
            © 2026 InflateSafe. All rights reserved. Cinematic Safety.
          </p>
          <div className="flex items-center gap-8">
            <span className="text-gray-500 text-[10px] uppercase tracking-widest">Crafted for Excellence</span>
            <div className="flex gap-4">
              <div className="w-12 h-8 bg-gray-900 rounded border border-gray-800 flex items-center justify-center grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer">
                <span className="text-[10px] text-white font-bold">VISA</span>
              </div>
              <div className="w-12 h-8 bg-gray-900 rounded border border-gray-800 flex items-center justify-center grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer">
                <span className="text-[10px] text-white font-bold">AMEX</span>
              </div>
              <div className="w-12 h-8 bg-gray-900 rounded border border-gray-800 flex items-center justify-center grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer">
                <span className="text-[10px] text-white font-bold">PAYPAL</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
