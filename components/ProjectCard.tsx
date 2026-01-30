
import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowUpRight } from 'lucide-react';
import { Project, ProjectStatus } from '../types';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const getStatusColor = (status: ProjectStatus) => {
    switch (status) {
      case ProjectStatus.RUNNING: return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case ProjectStatus.UPCOMING: return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case ProjectStatus.COMPLETED: return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      default: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    }
  };

  return (
    <div className="group relative bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-200 dark:border-white/10">
      <div className="relative h-64 overflow-hidden">
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
        
        <div className="absolute top-4 left-4 flex gap-2">
          <span className={`px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full border ${getStatusColor(project.status)} backdrop-blur-md`}>
            {project.status}
          </span>
          <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full bg-white/10 text-white border border-white/20 backdrop-blur-md">
            {project.type}
          </span>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center text-amber-500 text-xs font-semibold mb-2">
          <MapPin className="w-3 h-3 mr-1" />
          {project.location}
        </div>
        <h3 className="text-xl font-bold mb-3 group-hover:text-amber-500 transition-colors">
          {project.name}
        </h3>
        <p className="text-slate-500 dark:text-slate-400 text-sm line-clamp-2 mb-6 leading-relaxed">
          {project.shortDescription}
        </p>

        <Link
          to={`/projects/${project.id}`}
          className="inline-flex items-center space-x-2 text-sm font-bold text-slate-900 dark:text-white group/btn"
        >
          <span>View Details</span>
          <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full transition-all group-hover/btn:bg-amber-500 group-hover/btn:text-white">
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </Link>
      </div>
    </div>
  );
};

export default ProjectCard;
