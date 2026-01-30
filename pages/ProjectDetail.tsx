import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, ArrowLeft, Download, Building, Ruler, Calendar, Check } from 'lucide-react';
import { PROJECTS } from '../constants.tsx';

const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const project = PROJECTS.find(p => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <h2 className="text-3xl font-bold mb-4">Project Not Found</h2>
        <Link to="/projects" className="text-amber-500 font-bold flex items-center gap-2">
          <ArrowLeft /> Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <div className="pb-24">
      {/* Hero Banner */}
      <section className="relative h-[60vh]">
        <img src={project.image} alt={project.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-slate-950/40" />
        <div className="absolute bottom-12 left-0 right-0">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link to="/projects" className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md text-white rounded-full text-sm font-bold border border-white/20 mb-8 hover:bg-white/20">
              <ArrowLeft className="w-4 h-4" /> Back to Listing
            </Link>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4">{project.name}</h1>
            <div className="flex items-center text-white/90 font-medium">
              <MapPin className="w-5 h-5 mr-2 text-amber-500" />
              {project.location}
            </div>
          </div>
        </div>
      </section>

      {/* Content Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-12">
            <div>
              <h2 className="text-3xl font-bold mb-6">Overview</h2>
              <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed mb-8">
                {project.description}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 bg-slate-100 dark:bg-slate-900 rounded-3xl">
                  <Building className="text-amber-500 mb-4" />
                  <div className="text-sm text-slate-500 mb-1">Type</div>
                  <div className="font-bold">{project.type}</div>
                </div>
                <div className="p-6 bg-slate-100 dark:bg-slate-900 rounded-3xl">
                  <Calendar className="text-amber-500 mb-4" />
                  <div className="text-sm text-slate-500 mb-1">Status</div>
                  <div className="font-bold">{project.status}</div>
                </div>
                <div className="p-6 bg-slate-100 dark:bg-slate-900 rounded-3xl">
                  <Ruler className="text-amber-500 mb-4" />
                  <div className="text-sm text-slate-500 mb-1">Development Area</div>
                  <div className="font-bold">Prime Urban Land</div>
                </div>
              </div>
            </div>

            {/* Features */}
            <div>
              <h3 className="text-2xl font-bold mb-6">Project Highlights</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.highlights.map((item, idx) => (
                  <div key={idx} className="flex items-center p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-2xl">
                    <div className="w-8 h-8 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center mr-4">
                      <Check className="w-4 h-4" />
                    </div>
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Gallery */}
            <div>
              <h3 className="text-2xl font-bold mb-6">Gallery</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {project.gallery.map((img, idx) => (
                  <div key={idx} className="rounded-3xl overflow-hidden h-72 group">
                    <img src={img} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar / Actions */}
          <div className="space-y-8">
            <div className="p-8 bg-slate-900 text-white rounded-[40px] sticky top-28 shadow-2xl">
              <h3 className="text-2xl font-bold mb-6">Interested?</h3>
              {project.paymentPlan && (
                <div className="mb-8 p-6 bg-white/5 rounded-3xl border border-white/10">
                  <div className="text-amber-500 font-bold mb-2 uppercase text-xs tracking-widest">{project.paymentPlan.title}</div>
                  <p className="text-slate-400 text-sm mb-4">{project.paymentPlan.description}</p>
                  <div className="text-xl font-bold">{project.paymentPlan.installments}</div>
                </div>
              )}
              
              <div className="space-y-4">
                <button className="w-full py-4 bg-amber-500 text-white rounded-2xl font-bold hover:bg-amber-600 transition-all">
                  Inquire Now
                </button>
                <button className="w-full py-4 bg-white/10 border border-white/20 text-white rounded-2xl font-bold hover:bg-white/20 transition-all flex items-center justify-center gap-2">
                  <Download className="w-5 h-5" /> Download Brochure
                </button>
              </div>

              <div className="mt-8 pt-8 border-t border-white/10">
                <div className="flex items-center gap-4">
                  <img src="https://picsum.photos/id/64/100/100" className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <div className="font-bold">Project Manager</div>
                    <div className="text-slate-400 text-sm">+92 300 123 4567</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 bg-slate-100 dark:bg-slate-900 rounded-[40px] border border-slate-200 dark:border-white/10">
              <h3 className="text-xl font-bold mb-4">Plot/Unit Sizes</h3>
              <ul className="space-y-3">
                {project.plotSizes.map((size, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-600 dark:text-slate-400 font-medium">
                    <div className="w-2 h-2 rounded-full bg-amber-500" />
                    {size}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;