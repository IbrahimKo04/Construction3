import React, { useState } from 'react';
import { Send, CheckCircle, ArrowRight } from 'lucide-react';
import Layout from '../components/Layout';
import Button from '../components/Button';

const Enquiry: React.FC = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    setTimeout(() => setFormStatus('success'), 1500);
  };

  return (
    <Layout>
      <div className="min-h-screen pt-32 px-6 flex items-center">
         <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div>
               <h1 className="text-6xl md:text-8xl font-black font-heading text-white mb-8">
                  START <br /> THE <span className="text-primary">SHIFT</span>
               </h1>
               <p className="text-xl text-gray-400 mb-12 max-w-md">
                  Ready to engineer the extraordinary? Tell us about your project and let's define the future together.
               </p>
               
               <div className="space-y-8 text-sm">
                  <div className="border-t border-white/10 pt-8">
                     <span className="text-gray-500 uppercase tracking-widest block mb-2">Office</span>
                     <p className="text-white text-lg">123 Construction Blvd, Metro City</p>
                  </div>
                  <div className="border-t border-white/10 pt-8">
                     <span className="text-gray-500 uppercase tracking-widest block mb-2">Contact</span>
                     <p className="text-white text-lg">hello@apexcivil.com</p>
                     <p className="text-white text-lg">+1 (555) 000-0000</p>
                  </div>
               </div>
            </div>

            <div className="glass p-10 md:p-16 rounded-3xl relative">
               {formStatus === 'success' ? (
                  <div className="text-center py-20 animate-fade-in-up">
                     <CheckCircle className="mx-auto w-16 h-16 text-primary mb-6" />
                     <h3 className="text-3xl font-bold text-white mb-4">Received</h3>
                     <p className="text-gray-400 mb-8">We will be in touch shortly.</p>
                     <Button onClick={() => setFormStatus('idle')} variant="outline">Back</Button>
                  </div>
               ) : (
                  <form onSubmit={handleSubmit} className="space-y-8">
                     <div className="group">
                        <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2 group-focus-within:text-primary transition-colors">Name</label>
                        <input 
                           type="text" 
                           required
                           className="w-full bg-transparent border-b border-gray-700 py-4 text-white text-xl focus:outline-none focus:border-primary transition-colors"
                           placeholder="John Doe"
                        />
                     </div>
                     <div className="group">
                        <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2 group-focus-within:text-primary transition-colors">Email</label>
                        <input 
                           type="email" 
                           required
                           className="w-full bg-transparent border-b border-gray-700 py-4 text-white text-xl focus:outline-none focus:border-primary transition-colors"
                           placeholder="john@example.com"
                        />
                     </div>
                     <div className="group">
                        <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2 group-focus-within:text-primary transition-colors">Message</label>
                        <textarea 
                           rows={3}
                           required
                           className="w-full bg-transparent border-b border-gray-700 py-4 text-white text-xl focus:outline-none focus:border-primary transition-colors resize-none"
                           placeholder="Tell us about your project..."
                        ></textarea>
                     </div>
                     
                     <div className="pt-8">
                        <Button type="submit" fullWidth disabled={formStatus === 'submitting'}>
                           {formStatus === 'submitting' ? 'Sending...' : 'Send Enquiry'}
                        </Button>
                     </div>
                  </form>
               )}
            </div>
         </div>
      </div>
    </Layout>
  );
};

export default Enquiry;