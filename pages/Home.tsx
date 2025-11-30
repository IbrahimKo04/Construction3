import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MoveRight, ChevronDown } from 'lucide-react';
import Layout from '../components/Layout';
import Button from '../components/Button';
import SafeImage from '../components/SafeImage';
import { PROJECTS, SERVICES } from '../constants';

const Home: React.FC = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center px-6">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-8 relative z-20">
             <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 backdrop-blur-md animate-fade-in-up">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
                <span className="text-xs font-bold text-primary tracking-[0.2em] uppercase">The New Standard</span>
             </div>
             
             <h1 className="text-6xl md:text-8xl font-black font-heading text-white leading-[0.9] tracking-tighter animate-fade-in-up [animation-delay:200ms]">
                VISION <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-yellow-200 to-primary/50 text-glow">BUILT</span> <br/>
                REALITY
             </h1>
             
             <p className="text-lg md:text-xl text-gray-400 max-w-lg leading-relaxed border-l-2 border-primary/50 pl-6 animate-fade-in-up [animation-delay:400ms]">
                We are orchestrating the future of infrastructure. Where architectural dreams meet engineering precision in a 3D world.
             </p>
             
             <div className="flex flex-wrap gap-6 pt-4 animate-fade-in-up [animation-delay:600ms]">
                <Button to="/projects">Explore Projects</Button>
                <Button to="/enquiry" variant="outline">Start Enquiry</Button>
             </div>
          </div>
          {/* Right side is open for the 3D model visibility */}
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce text-gray-500 opacity-50">
           <span className="text-[10px] uppercase tracking-widest">Scroll</span>
           <ChevronDown size={20} />
        </div>
      </section>

      {/* Floating Glass Stats - sticky-ish feel */}
      <section className="py-20">
         <div className="container mx-auto px-6">
            <div className="glass-card rounded-2xl p-8 md:p-12 grid grid-cols-2 md:grid-cols-4 gap-8">
               {[
                 { k: '28', l: 'Years' },
                 { k: '$2B+', l: 'Value Delivered' },
                 { k: '150+', l: 'Projects' },
                 { k: '0', l: 'Incidents' }
               ].map((stat, i) => (
                  <div key={i} className="text-center">
                     <div className="text-4xl md:text-5xl font-black font-heading text-white mb-2">{stat.k}</div>
                     <div className="text-xs font-bold text-primary uppercase tracking-widest">{stat.l}</div>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* Services Scrollytelling */}
      <section className="py-32 relative">
         <div className="container mx-auto px-6">
            <div className="mb-20">
               <h2 className="text-4xl md:text-6xl font-black text-white font-heading mb-6">CAPABILITIES</h2>
               <div className="h-1 w-20 bg-primary"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
               {SERVICES.map((service, i) => (
                  <div 
                     key={service.id} 
                     className={`group relative ${i % 2 !== 0 ? 'md:translate-y-24' : ''}`}
                  >
                     <div className="glass p-8 rounded-t-2xl border-b-2 border-primary transition-all duration-500 hover:bg-white/5 hover:border-white">
                        <span className="text-6xl font-black text-white/5 absolute top-4 right-4 group-hover:text-primary/10 transition-colors">0{i+1}</span>
                        <h3 className="text-2xl font-bold text-white mb-4 font-heading group-hover:text-primary transition-colors">{service.title}</h3>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6">{service.description}</p>
                        <div className="flex items-center text-primary text-xs font-bold uppercase tracking-widest group-hover:translate-x-2 transition-transform">
                           Details <MoveRight size={14} className="ml-2" />
                        </div>
                     </div>
                     {/* Glow behind */}
                     <div className="absolute inset-0 bg-primary/20 blur-[50px] -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* Holographic Projects */}
      <section className="py-32">
         <div className="container mx-auto px-6">
            <div className="flex justify-between items-end mb-16">
               <h2 className="text-4xl md:text-6xl font-black text-white font-heading">SELECTED WORKS</h2>
               <Button to="/projects" variant="ghost" className="hidden md:flex">View All</Button>
            </div>

            <div className="space-y-32">
               {PROJECTS.slice(0,3).map((project, i) => (
                  <div key={project.id} className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-center group`}>
                     {/* Image Hologram */}
                     <div className="w-full md:w-3/5 relative perspective-1000">
                        <div className="relative rounded-lg overflow-hidden border border-white/10 shadow-2xl transform transition-transform duration-700 group-hover:scale-[1.02] group-hover:rotate-1">
                           <SafeImage src={project.image} className="w-full aspect-[16/9] object-cover opacity-80 group-hover:opacity-100 transition-opacity" fallbackType="building" />
                           <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent opacity-60"></div>
                           
                           {/* Holographic lines */}
                           <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none"></div>
                        </div>
                     </div>

                     {/* Content */}
                     <div className="w-full md:w-2/5 space-y-6">
                        <span className="text-primary font-bold tracking-widest uppercase text-sm">{project.category}</span>
                        <h3 className="text-4xl md:text-5xl font-bold text-white font-heading leading-tight">{project.title}</h3>
                        <p className="text-gray-400 leading-relaxed text-lg">{project.description}</p>
                        <ul className="space-y-2 border-l border-white/10 pl-6">
                           <li className="text-sm text-gray-500"><strong className="text-white">Location:</strong> {project.location}</li>
                           <li className="text-sm text-gray-500"><strong className="text-white">Year:</strong> {project.year}</li>
                        </ul>
                        <div className="pt-4">
                           <Button to="/projects" variant="outline">View Case Study</Button>
                        </div>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* CTA */}
      <section className="py-32 relative overflow-hidden">
         <div className="absolute inset-0 bg-primary/10 blur-[100px]"></div>
         <div className="container mx-auto px-6 relative z-10 text-center">
            <h2 className="text-5xl md:text-8xl font-black text-white font-heading mb-8 tracking-tighter">
               LET'S BUILD <br /> THE IMPOSSIBLE
            </h2>
            <div className="flex justify-center">
               <Button to="/enquiry" className="text-xl px-12 py-6 bg-white text-black hover:bg-primary hover:text-black">
                  Start Your Project
               </Button>
            </div>
         </div>
      </section>
    </Layout>
  );
};

export default Home;