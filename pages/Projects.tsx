
import React, { useState, useMemo } from 'react';
import { Search, Filter } from 'lucide-react';
import { PROJECTS } from '../constants.tsx';
import { ProjectStatus } from '../types.ts';
import ProjectCard from '../components/ProjectCard.tsx';

const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<ProjectStatus | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter(project => {
      const matchesFilter = activeFilter === 'All' || project.status === activeFilter;
      const matchesSearch = project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            project.location.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 text-center">
          <h1 className="text-5xl font-extrabold mb-6">Our Portfolio</h1>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            From luxury vertical living to sprawling commercial business hubs, explore our diverse range of real estate masterpieces.
          </p>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row gap-6 items-center justify-between mb-12">
          <div className="flex bg-slate-100 dark:bg-slate-900 p-1.5 rounded-2xl border border-slate-200 dark:border-white/10 overflow-x-auto max-w-full">
            {['All', ProjectStatus.RUNNING, ProjectStatus.UPCOMING, ProjectStatus.COMPLETED].map((status) => (
              <button
                key={status}
                onClick={() => setActiveFilter(status as any)}
                className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${activeFilter === status ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/30' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'}`}
              >
                {status} Projects
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-2xl focus:ring-2 focus:ring-amber-500 outline-none transition-all shadow-sm"
            />
          </div>
        </div>

        {/* Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-slate-100 dark:bg-slate-900 rounded-[40px] border border-dashed border-slate-300 dark:border-slate-800">
            <div className="inline-flex p-5 bg-slate-200 dark:bg-slate-800 rounded-full mb-6 text-slate-400">
              <Filter className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold mb-2">No Projects Found</h3>
            <p className="text-slate-500">Try adjusting your filters or search keywords.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Projects;
