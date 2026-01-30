
import React from 'react';
import { Target, Eye, Shield, Award, Map } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <div>
            <h2 className="text-amber-500 font-bold uppercase tracking-widest text-sm mb-4">Our Journey</h2>
            <h1 className="text-5xl font-extrabold mb-8 leading-tight">Heritage of Quality Construction</h1>
            <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed mb-6">
              Founded in 2008, Asghar Builders has grown from a local boutique construction firm into one of Pakistan's most respected real estate developers. Our journey is paved with a commitment to legal transparency and architectural excellence.
            </p>
            <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed">
              We believe that a building is more than just concrete and steel; it's a sanctuary for families and a foundation for business growth. Our goal is to set international standards in Pakistan's urban development.
            </p>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-[60px] overflow-hidden">
              <img src="https://images.unsplash.com/photo-1541913057814-fa018b080127?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-8 -left-8 p-10 bg-amber-500 rounded-[40px] text-white shadow-2xl">
              <div className="text-4xl font-black mb-1">15+</div>
              <div className="text-sm font-bold uppercase tracking-widest opacity-80">Years of Legacy</div>
            </div>
          </div>
        </div>

        {/* Vision/Mission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-32">
          <div className="p-12 bg-slate-900 text-white rounded-[60px] relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
              <Target className="w-32 h-32" />
            </div>
            <h3 className="text-3xl font-extrabold mb-6">Our Mission</h3>
            <p className="text-slate-300 leading-relaxed text-lg">
              To deliver high-quality, legally compliant, and modern living spaces that offer high returns on investment while elevating the lifestyle of our clients through innovation and trust.
            </p>
          </div>
          <div className="p-12 bg-amber-500 text-white rounded-[60px] relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
              <Eye className="w-32 h-32" />
            </div>
            <h3 className="text-3xl font-extrabold mb-6">Our Vision</h3>
            <p className="text-white/90 leading-relaxed text-lg">
              To be the most trusted and futuristic real estate developer in the region, known for reshaping skylines and creating sustainable, smart communities for the next generation.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="text-center mb-16">
          <h2 className="text-amber-500 font-bold uppercase tracking-widest text-sm mb-4">Core Principles</h2>
          <h3 className="text-4xl font-extrabold">What Drives Us</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: <Shield className="w-8 h-8" />, title: "Legality & Trust", desc: "Every project is meticulously approved by governing bodies ensuring zero legal risk." },
            { icon: <Award className="w-8 h-8" />, title: "Elite Quality", desc: "We use premium materials and world-class engineers to ensure durability and luxury." },
            { icon: <Map className="w-8 h-8" />, title: "Prime Locations", desc: "Our projects are strategically located in high-growth areas to maximize value appreciation." }
          ].map((v, idx) => (
            <div key={idx} className="p-8 text-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-[40px]">
              <div className="w-16 h-16 bg-amber-500/10 text-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                {v.icon}
              </div>
              <h4 className="text-xl font-bold mb-4">{v.title}</h4>
              <p className="text-slate-500 dark:text-slate-400">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
