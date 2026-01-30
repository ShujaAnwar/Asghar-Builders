
import React, { useState } from 'react';
import { Mail, Phone, MapPin, MessageCircle, Send, CheckCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Simulate API call
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-extrabold mb-4">Get In Touch</h1>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            Ready to invest or have questions about our upcoming projects? Our investment consultants are ready to assist you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Contact Info */}
          <div className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-8 bg-slate-100 dark:bg-slate-900 rounded-[40px] border border-slate-200 dark:border-white/10">
                <div className="w-12 h-12 bg-amber-500 text-white rounded-2xl flex items-center justify-center mb-6">
                  <Phone className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-lg mb-2">Phone</h4>
                <p className="text-slate-500 text-sm mb-1">Inquiry: +92 51 123 4567</p>
                <p className="text-slate-500 text-sm">Overseas: +44 700 000 0000</p>
              </div>
              <div className="p-8 bg-slate-100 dark:bg-slate-900 rounded-[40px] border border-slate-200 dark:border-white/10">
                <div className="w-12 h-12 bg-emerald-500 text-white rounded-2xl flex items-center justify-center mb-6">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-lg mb-2">WhatsApp</h4>
                <p className="text-slate-500 text-sm mb-4">Direct chat with our sales team.</p>
                <a href="#" className="text-emerald-500 font-bold hover:underline">Start Chat Now</a>
              </div>
            </div>

            <div className="p-8 bg-slate-900 text-white rounded-[40px] relative overflow-hidden">
              <div className="relative z-10">
                <h4 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <MapPin className="text-amber-500" /> Head Office
                </h4>
                <p className="text-slate-300 mb-6 leading-relaxed">
                  Asghar Builders Corporate Tower,<br />
                  Office #42, Blue Area, Islamabad, Pakistan.
                </p>
                <div className="h-64 rounded-3xl overflow-hidden grayscale opacity-50 contrast-125">
                   <img src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white dark:bg-slate-900 p-8 md:p-12 rounded-[50px] border border-slate-200 dark:border-white/10 shadow-2xl">
            {submitted ? (
              <div className="text-center py-20 animate-in fade-in zoom-in duration-500">
                <div className="w-20 h-20 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                <p className="text-slate-500">Thank you for your interest. One of our consultants will contact you shortly.</p>
                <button onClick={() => setSubmitted(false)} className="mt-8 text-amber-500 font-bold">Send another message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="text-2xl font-bold mb-8">Quick Inquiry</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Full Name</label>
                    <input required type="text" placeholder="John Doe" className="w-full p-4 bg-slate-100 dark:bg-slate-800 border-none rounded-2xl focus:ring-2 focus:ring-amber-500 outline-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Phone Number</label>
                    <input required type="tel" placeholder="+92 --- -------" className="w-full p-4 bg-slate-100 dark:bg-slate-800 border-none rounded-2xl focus:ring-2 focus:ring-amber-500 outline-none" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Email Address</label>
                  <input required type="email" placeholder="john@example.com" className="w-full p-4 bg-slate-100 dark:bg-slate-800 border-none rounded-2xl focus:ring-2 focus:ring-amber-500 outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Interest In</label>
                  <select className="w-full p-4 bg-slate-100 dark:bg-slate-800 border-none rounded-2xl focus:ring-2 focus:ring-amber-500 outline-none">
                    <option>General Inquiry</option>
                    <option>Asghar Heights</option>
                    <option>The Grand Avenue</option>
                    <option>Asghar Villas</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Message</label>
                  <textarea rows={4} placeholder="How can we help you?" className="w-full p-4 bg-slate-100 dark:bg-slate-800 border-none rounded-2xl focus:ring-2 focus:ring-amber-500 outline-none resize-none"></textarea>
                </div>
                <button type="submit" className="w-full py-5 bg-amber-500 text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-amber-600 transition-all group">
                  <span>Send Message</span>
                  <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
