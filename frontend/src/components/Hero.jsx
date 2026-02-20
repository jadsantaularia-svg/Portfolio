import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Sparkles } from 'lucide-react';
import HeroScene from './HeroScene';

export const Hero = () => {
  const scrollToServices = () => {
    const element = document.querySelector('#services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      data-testid="hero-section"
    >
      {/* 3D Background */}
      <HeroScene />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#050505] z-10 pointer-events-none" />
      
      {/* Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(112,0,255,0.12),transparent_60%)] pointer-events-none z-5" />
      
      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-12 text-center md:text-left w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
              data-testid="hero-badge"
            >
              <Sparkles className="w-4 h-4 text-[#00FF94]" />
              <span className="text-sm font-medium text-[#A1A1AA]">Creative Web Design Studio</span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-7xl lg:text-8xl font-extrabold leading-[0.9] tracking-tighter mb-6"
              data-testid="hero-heading"
            >
              We craft
              <br />
              <span className="gradient-text">digital</span>
              <br />
              experiences
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-lg md:text-xl text-[#A1A1AA] max-w-md mb-10 leading-relaxed"
              data-testid="hero-subheading"
            >
              Award-winning design studio specializing in immersive 3D websites, 
              brand identities, and unforgettable digital experiences.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
            >
              <motion.a
                href="#contact"
                onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="bg-white text-black font-bold px-8 py-4 rounded-full text-lg hover:bg-zinc-200 transition-all duration-300 inline-flex items-center justify-center gap-2 group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                data-testid="hero-cta-primary"
              >
                Start a Project
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </motion.a>
              <motion.a
                href="#portfolio"
                onClick={(e) => { e.preventDefault(); document.querySelector('#portfolio')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="border border-white/20 text-white font-medium px-8 py-4 rounded-full text-lg hover:bg-white/10 transition-all duration-300 inline-flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                data-testid="hero-cta-secondary"
              >
                View Our Work
              </motion.a>
            </motion.div>
          </div>

          {/* Stats or visual element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="order-1 md:order-2 hidden lg:flex justify-center items-center"
          >
            <div className="glass rounded-3xl p-8 text-center">
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-2">
                  <span className="text-5xl font-extrabold gradient-text">150+</span>
                  <p className="text-[#A1A1AA] text-sm">Projects Delivered</p>
                </div>
                <div className="space-y-2">
                  <span className="text-5xl font-extrabold gradient-text">8+</span>
                  <p className="text-[#A1A1AA] text-sm">Years Experience</p>
                </div>
                <div className="space-y-2">
                  <span className="text-5xl font-extrabold gradient-text">50+</span>
                  <p className="text-[#A1A1AA] text-sm">Happy Clients</p>
                </div>
                <div className="space-y-2">
                  <span className="text-5xl font-extrabold gradient-text">12</span>
                  <p className="text-[#A1A1AA] text-sm">Awards Won</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.button
          onClick={scrollToServices}
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-[#A1A1AA] hover:text-white transition-colors cursor-pointer"
          data-testid="scroll-indicator"
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ArrowDown className="w-5 h-5" />
        </motion.button>
      </motion.div>
    </section>
  );
};

export default Hero;
