import React, { useState } from 'react';
import { X, MapPin, Calendar, DollarSign } from 'lucide-react';
import Layout from '../components/Layout';
import Button from '../components/Button';
import SafeImage from '../components/SafeImage';
import { PROJECTS } from '../constants';
import { Project } from '../types';

const Projects: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Residential' | 'Commercial' | 'Infrastructure'>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = filter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter);

  const categories = ['All', 'Residential', 'Commercial', 'Infrastructure'];

  return (
    <Layout>
      <div className="pt-32 pb-16 px-6">
        <div className="container mx-auto text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-black font-heading text-white mb-6">PORTFOLIO</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
             Engineering excellence across the built environment.
          </p>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-20 container mx-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat as any)}
              className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 border clickable ${
                filter === cat
                  ? 'bg-white text-black border-white shadow-[0_0_20px_rgba(255,255,255,0.3)]'
                  : 'bg-transparent text-gray-500 border-gray-800 hover:border-primary hover:text-primary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => (
            <div 
              key={project.id} 
              className="group relative cursor-pointer clickable"
              onClick={() => setSelectedProject(project)}
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-white/5 bg-dark-lighter/50">
                <SafeImage
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-70 group-hover:opacity-100"
                  fallbackType="building"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent opacity-90"></div>
                
                <div className="absolute bottom-0 left-0 p-8 w-full">
                   <span className="text-primary text-[10px] font-bold uppercase tracking-widest mb-2 block">{project.category}</span>
                   <h3 className="text-2xl font-bold text-white font-heading mb-2 leading-tight group-hover:text-primary transition-colors">{project.title}</h3>
                   <div className="h-px w-full bg-white/20 mt-4 group-hover:bg-primary transition-colors"></div>
                   <div className="flex justify-between mt-4 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-4 group-hover:translate-y-0 duration-500">
                      <span className="text-xs text-gray-300">{project.location}</span>
                      <span className="text-xs text-white">View Details &rarr;</span>
                   </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      {selectedProject && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl"
          onClick={() => setSelectedProject(null)}
        >
          <div 
            className="w-full max-w-5xl bg-dark/50 border border-white/10 rounded-2xl overflow-hidden shadow-2xl relative animate-fade-in-up flex flex-col md:flex-row max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 p-2 bg-white/10 text-white rounded-full hover:bg-white hover:text-black transition-colors z-20 clickable"
            >
              <X size={20} />
            </button>

            <div className="w-full md:w-1/2 h-64 md:h-auto relative">
               <SafeImage src={selectedProject.image} className="w-full h-full object-cover" />
            </div>

            <div className="w-full md:w-1/2 p-10 md:p-14 overflow-y-auto">
               <span className="text-primary font-bold tracking-widest uppercase text-xs mb-4 block">{selectedProject.category}</span>
               <h2 className="text-4xl md:text-5xl font-black font-heading text-white mb-8">{selectedProject.title}</h2>
               
               <div className="grid grid-cols-2 gap-6 mb-10">
                  <div className="p-4 rounded border border-white/5 bg-white/5">
                     <MapPin size={16} className="text-primary mb-2" />
                     <span className="text-xs text-gray-500 uppercase block">Location</span>
                     <span className="text-white text-sm">{selectedProject.location}</span>
                  </div>
                  <div className="p-4 rounded border border-white/5 bg-white/5">
                     <Calendar size={16} className="text-primary mb-2" />
                     <span className="text-xs text-gray-500 uppercase block">Year</span>
                     <span className="text-white text-sm">{selectedProject.year}</span>
                  </div>
                  {selectedProject.value && (
                    <div className="p-4 rounded border border-white/5 bg-white/5 col-span-2">
                       <DollarSign size={16} className="text-primary mb-2" />
                       <span className="text-xs text-gray-500 uppercase block">Value</span>
                       <span className="text-white text-sm">{selectedProject.value}</span>
                    </div>
                  )}
               </div>

               <p className="text-gray-400 leading-relaxed mb-8">
                  {selectedProject.description}
               </p>

               <Button to="/enquiry" fullWidth>Request Similar Project</Button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Projects;