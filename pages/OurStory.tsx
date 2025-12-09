import React from 'react';
import { Award, Users, Globe, Shield } from 'lucide-react';
import Layout from '../components/Layout';
import SafeImage from '../components/SafeImage';
import { MILESTONES, TEAM } from '../constants';

const OurStory: React.FC = () => {
  return (
    <Layout>
      <div className="pt-32 px-6 pb-20">
         <div className="container mx-auto">
            <h1 className="text-5xl md:text-8xl font-black font-heading text-white mb-12 opacity-90">
               THE <br /> MAKEOVER <br /> LEGACY
            </h1>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-32">
               <div className="text-xl md:text-2xl text-gray-300 leading-relaxed font-light">
                  <p className="mb-8">
                     We don't just pour concrete. We pour our soul into the very fabric of the city. For over two decades, Makeover has been the silent force behind the region's most iconic structures.
                  </p>
                  <p>
                     Founded on the principles of integrity and innovation, we have grown from a small family operation to a tier-one infrastructure partner.
                  </p>
               </div>
               <div className="grid grid-cols-2 gap-4">
                  {[
                     { l: 'Award Winning', i: Award }, 
                     { l: 'Safety First', i: Shield },
                     { l: 'Expert Team', i: Users }, 
                     { l: 'Sustainable', i: Globe }
                  ].map((item, i) => (
                     <div key={i} className="glass p-6 rounded-lg flex flex-col items-center justify-center text-center hover:bg-primary hover:text-black transition-colors duration-500 group">
                        <item.i size={32} className="mb-4 text-primary group-hover:text-black transition-colors" />
                        <span className="font-bold text-sm uppercase tracking-wider">{item.l}</span>
                     </div>
                  ))}
               </div>
            </div>

            {/* Timeline */}
            <div className="relative mb-32 container mx-auto max-w-5xl">
               {/* Center Line (Desktop) / Left Line (Mobile) */}
               <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gray-800 transform md:-translate-x-1/2"></div>
               
               <div className="space-y-12">
                  {MILESTONES.map((m, i) => (
                     <div key={i} className={`relative flex flex-col md:flex-row items-center ${i % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                        
                        {/* Content */}
                        <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${i % 2 !== 0 ? 'md:pl-12 text-left' : 'md:pr-12 md:text-right'}`}>
                           <div className="relative">
                              <span className={`text-6xl font-black text-white/5 absolute -top-6 z-0 ${i % 2 !== 0 ? 'left-0' : 'md:right-0 left-0'}`}>
                                 {m.year}
                              </span>
                              <div className="relative z-10">
                                 <h3 className="text-2xl font-bold text-white mb-2">{m.title}</h3>
                                 <p className="text-gray-400 text-sm leading-relaxed">{m.description}</p>
                              </div>
                           </div>
                        </div>

                        {/* Dot */}
                        <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-dark border-2 border-primary rounded-full z-10 shadow-[0_0_15px_rgba(245,158,11,0.8)]"></div>
                        
                        {/* Empty Space for the other side */}
                        <div className="hidden md:block w-1/2"></div>
                     </div>
                  ))}
               </div>
            </div>

            {/* Team */}
            <div className="mb-20">
               <h2 className="text-4xl font-black text-white font-heading mb-12">THE LEADERSHIP</h2>
               <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {TEAM.map((member) => (
                     <div key={member.id} className="group relative">
                        <div className="aspect-[3/4] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700 rounded-lg">
                           <SafeImage src={member.image} className="w-full h-full object-cover" fallbackType="people" />
                        </div>
                        <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black to-transparent">
                           <h3 className="text-xl font-bold text-white">{member.name}</h3>
                           <p className="text-primary text-xs uppercase tracking-widest">{member.role}</p>
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         </div>
      </div>
    </Layout>
  );
};

export default OurStory;