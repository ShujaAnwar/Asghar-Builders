
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, Building2 } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <div className="p-2 bg-amber-500 rounded-lg">
                <Building2 className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-bold tracking-tighter text-white">
                ASGHAR <span className="text-amber-500">BUILDERS</span>
              </span>
            </Link>
            <p className="text-slate-400 leading-relaxed">
              Redefining Pakistan's real estate landscape through visionary architecture, legal transparency, and world-class construction standards.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-slate-900 rounded-full hover:bg-amber-500 hover:text-white transition-all"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="p-2 bg-slate-900 rounded-full hover:bg-amber-500 hover:text-white transition-all"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="p-2 bg-slate-900 rounded-full hover:bg-amber-500 hover:text-white transition-all"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="p-2 bg-slate-900 rounded-full hover:bg-amber-500 hover:text-white transition-all"><Linkedin className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link to="/projects" className="hover:text-amber-500 transition-colors">Our Projects</Link></li>
              <li><Link to="/about" className="hover:text-amber-500 transition-colors">About Company</Link></li>
              <li><Link to="/contact" className="hover:text-amber-500 transition-colors">Contact Support</Link></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Investment Plans</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Our Focus</h4>
            <ul className="space-y-4">
              <li className="flex items-center space-x-2"><span>Residential Development</span></li>
              <li className="flex items-center space-x-2"><span>Commercial Hubs</span></li>
              <li className="flex items-center space-x-2"><span>Legal Consultancy</span></li>
              <li className="flex items-center space-x-2"><span>Smart Construction</span></li>
              <li className="flex items-center space-x-2"><span>Urban Planning</span></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="text-amber-500 w-5 h-5 flex-shrink-0 mt-1" />
                <span>Office #42, Corporate Center, Blue Area, Islamabad</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="text-amber-500 w-5 h-5" />
                <span>+92 51 123 4567</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="text-amber-500 w-5 h-5" />
                <span>info@asgharbuilders.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p>© {new Date().getFullYear()} Asghar Builders. All rights reserved.</p>
          <div className="mt-4 md:mt-0 space-x-6">
            <a href="#" className="hover:text-slate-300">Terms of Service</a>
            <a href="#" className="hover:text-slate-300">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
