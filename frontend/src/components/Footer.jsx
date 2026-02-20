import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const socialLinks = [
  { name: 'Twitter', href: 'https://twitter.com' },
  { name: 'Instagram', href: 'https://instagram.com' },
  { name: 'LinkedIn', href: 'https://linkedin.com' },
  { name: 'Dribbble', href: 'https://dribbble.com' },
  { name: 'Behance', href: 'https://behance.net' },
];

const footerLinks = [
  {
    title: 'Services',
    links: [
      { name: '3D Web Experiences', href: '#services' },
      { name: 'Brand Identity', href: '#services' },
      { name: 'UI/UX Design', href: '#services' },
      { name: 'Web Development', href: '#services' },
    ],
  },
  {
    title: 'Company',
    links: [
      { name: 'About Us', href: '#' },
      { name: 'Our Work', href: '#portfolio' },
      { name: 'Careers', href: '#' },
      { name: 'Contact', href: '#contact' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { name: 'Blog', href: '#' },
      { name: 'Case Studies', href: '#portfolio' },
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
    ],
  },
];

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#050505] pt-24 pb-8 overflow-hidden" data-testid="footer">
      {/* Top Border Gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#7000FF]/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <motion.a
              href="#home"
              onClick={(e) => { e.preventDefault(); scrollToTop(); }}
              className="inline-block mb-6"
              whileHover={{ scale: 1.05 }}
            >
              <span className="text-2xl md:text-3xl font-bold tracking-tight">
                jadsantaularia<span className="text-[#00FF94]">&co</span>
              </span>
            </motion.a>
            <p className="text-[#A1A1AA] leading-relaxed mb-6 max-w-sm">
              Award-winning creative studio crafting immersive digital experiences 
              that captivate audiences and drive results.
            </p>
            
            {/* Social Links */}
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-[#A1A1AA] hover:text-white hover:border-[#7000FF]/50 transition-all duration-300"
                  data-testid={`social-${social.name.toLowerCase()}`}
                >
                  {social.name}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {footerLinks.map((column) => (
            <div key={column.title}>
              <h4 className="text-sm uppercase tracking-widest text-[#A1A1AA] mb-6">
                {column.title}
              </h4>
              <ul className="space-y-4">
                {column.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        if (link.href.startsWith('#')) {
                          e.preventDefault();
                          document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className="text-[#A1A1AA] hover:text-white transition-colors duration-300 inline-flex items-center group"
                    >
                      {link.name}
                      <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl p-8 md:p-12 mb-16 overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(112, 0, 255, 0.15), rgba(0, 255, 148, 0.1))',
          }}
        >
          <div className="absolute inset-0 glass opacity-50" />
          <div className="relative flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-2">
                Ready to start your project?
              </h3>
              <p className="text-[#A1A1AA]">
                Let's create something extraordinary together.
              </p>
            </div>
            <motion.a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-black font-bold px-8 py-4 rounded-full hover:bg-zinc-200 transition-all duration-300 inline-flex items-center gap-2 whitespace-nowrap"
              data-testid="footer-cta"
            >
              Get in Touch
              <ArrowUpRight className="w-5 h-5" />
            </motion.a>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-white/10">
          <p className="text-sm text-[#A1A1AA]">
            © {new Date().getFullYear()} jadsantaularia & co. All rights reserved.
          </p>
          
          <div className="flex items-center gap-6 text-sm text-[#A1A1AA]">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>

          {/* Back to Top */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors"
            data-testid="back-to-top"
          >
            <svg className="w-4 h-4 text-white rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
