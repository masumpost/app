import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { footerLinks } from '../../data/mock';

export const Footer = () => {
  return (
    <footer className="relative bg-[#040a15] border-t border-slate-800/40">
      {/* Subtle top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-white text-lg font-['Syne']">
                A
              </div>
              <span className="text-xl font-bold font-['Syne'] text-white tracking-tight">
                Apixel
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              We craft digital experiences that drive growth. From stunning websites to data-driven marketing, we help brands thrive online.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-slate-400 hover:text-blue-400 text-sm transition-colors duration-300 flex items-center gap-1 group"
                  >
                    {link.name}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-0.5 translate-x-0 group-hover:opacity-100 transition-all duration-300" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-slate-400 hover:text-blue-400 text-sm transition-colors duration-300 flex items-center gap-1 group"
                  >
                    {link.name}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-0.5 translate-x-0 group-hover:opacity-100 transition-all duration-300" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Get In Touch</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${footerLinks.contact.email}`}
                  className="text-slate-400 hover:text-blue-400 text-sm transition-colors duration-300 flex items-center gap-2"
                >
                  <Mail className="w-4 h-4 text-blue-500/60" />
                  {footerLinks.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${footerLinks.contact.phone}`}
                  className="text-slate-400 hover:text-blue-400 text-sm transition-colors duration-300 flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 text-blue-500/60" />
                  {footerLinks.contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-blue-500/60 mt-0.5 shrink-0" />
                <span className="text-slate-400 text-sm">{footerLinks.contact.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-8 border-t border-slate-800/40 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} Apixel. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            {Object.entries(footerLinks.social).map(([platform, url]) => (
              <a
                key={platform}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-500 hover:text-blue-400 text-sm capitalize transition-colors duration-300"
              >
                {platform}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
