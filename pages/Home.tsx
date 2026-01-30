
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Clock, CheckCircle2, TrendingUp, Users } from 'lucide-react';
import { PROJECTS, STATS } from '../constants.tsx';
import ProjectCard from '../components/ProjectCard.tsx';

const Home: React.FC = () => {
  const featuredProjects = PROJECTS.slice(0, 3);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center pt-10">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000"
            className="w-full h-full object-cover"
            alt="Hero Background"
          />
          <div className="absolute inset-0 bg-slate-950/70" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-xs font-bold uppercase tracking-widest mb-6 animate-in fade-in slide-in-from-left duration-700">
              <ShieldCheck className="w-4 h-4" />
              <span>Leading Developers in Pakistan</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-8 animate-in fade-in slide-in-from-left duration-1000">
              Building <span className="text-amber-500">Trust.</span><br />
              Creating Landmarks.
            </h1>
            <p className="text-lg text-slate-300 mb-10 leading-relaxed max-w-2xl animate-in fade-in slide-in-from-bottom duration-1000">
              Transforming the urban skyline with premium residential and commercial spaces designed for the future. Experience luxury, legality, and excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-in fade-in slide-in-from-bottom duration-1000">
              <Link
                to="/projects"
                className="px-8 py-4 bg-amber-500 text-white rounded-xl font-bold text-lg hover:bg-amber-600 transition-all flex items-center justify-center space-x-2 hover:shadow-[0_0_30px_rgba(245,158,11,0.5)]"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/contact"
                className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-xl font-bold text-lg hover:bg-white/20 transition-all text-center"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights / Stats */}
      <section className="relative z-20 -mt-16 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {STATS.map((stat, idx) => (
              <div key={idx} className="glass-morphism-dark p-8 rounded-3xl border border-white/10 shadow-2xl text-center group">
                <div className="text-4xl font-extrabold text-amber-500 mb-2 group-hover:scale-110 transition-transform">
                  {stat.value}{stat.suffix}
                </div>
                <div className="text-slate-400 text-sm font-medium uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Asghar Builders */}
      <section className="py-24 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-amber-500 font-bold uppercase tracking-widest text-sm mb-4">Why Choose Us</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">The Foundation of Excellence</h3>
            <p className="text-slate-500 dark:text-slate-400">With over 15 years of industry leadership, we don't just build structures; we build enduring legacies based on three core pillars.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                icon: <CheckCircle2 className="w-10 h-10" />,
                title: "Legal Transparency",
                desc: "All projects are LDA/CDA/NOC approved. We ensure your investment is safe, legal, and hassle-free."
              },
              {
                icon: <Clock className="w-10 h-10" />,
                title: "On-Time Delivery",
                desc: "We value your time. Our advanced project management ensures we hand over keys exactly when promised."
              },
              {
                icon: <TrendingUp className="w-10 h-10" />,
                title: "Investor Focused",
                desc: "Custom payment plans and high ROI potential projects designed for overseas and local investors."
              }
            ].map((feature, i) => (
              <div key={i} className="p-10 bg-white dark:bg-slate-900 rounded-[40px] border border-slate-200 dark:border-white/5 hover:border-amber-500 transition-all group">
                <div className="w-16 h-16 bg-amber-500/10 text-amber-500 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-amber-500 group-hover:text-white transition-all">
                  {feature.icon}
                </div>
                <h4 className="text-2xl font-bold mb-4">{feature.title}</h4>
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects Preview */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div className="max-w-xl">
              <h2 className="text-amber-500 font-bold uppercase tracking-widest text-sm mb-4">Latest Ventures</h2>
              <h3 className="text-4xl font-extrabold mb-4">Featured Projects</h3>
              <p className="text-slate-500 dark:text-slate-400">Discover our signature developments across Pakistan's major cities.</p>
            </div>
            <Link to="/projects" className="mt-6 md:mt-0 flex items-center space-x-2 text-amber-500 font-bold hover:underline">
              <span>View All Projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-[60px] overflow-hidden bg-slate-900 p-12 md:p-24 text-center">
            <div className="absolute inset-0 opacity-20">
              <img src="https://images.unsplash.com/photo-1448630360428-65426d25ce35?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-amber-500 mix-blend-multiply" />
            </div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-8">Invest with Confidence</h2>
              <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
                Join thousands of satisfied families and investors who trusted Asghar Builders with their future homes and commercial assets.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center space-x-3 px-10 py-5 bg-white text-slate-950 rounded-2xl font-black text-xl hover:bg-slate-100 transition-all hover:scale-105"
              >
                <span>Get Expert Consultation</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
