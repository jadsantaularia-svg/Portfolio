import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Palette, Layers, Sparkles, Code, Smartphone } from 'lucide-react';

const services = [
  {
    icon: Globe,
    title: '3D Web Experiences',
    description: 'Immersive websites with stunning 3D graphics, WebGL effects, and interactive elements that captivate your audience.',
    color: '#7000FF',
  },
  {
    icon: Palette,
    title: 'Brand Identity',
    description: 'Complete brand systems including logos, color palettes, typography, and visual guidelines that define your presence.',
    color: '#00FF94',
  },
  {
    icon: Layers,
    title: 'UI/UX Design',
    description: 'User-centered design that combines aesthetics with functionality, creating seamless digital journeys.',
    color: '#7000FF',
  },
  {
    icon: Code,
    title: 'Web Development',
    description: 'High-performance, scalable websites built with cutting-edge technologies and clean, maintainable code.',
    color: '#00FF94',
  },
  {
    icon: Sparkles,
    title: 'Motion Design',
    description: 'Dynamic animations and micro-interactions that bring your digital products to life with personality.',
    color: '#7000FF',
  },
  {
    icon: Smartphone,
    title: 'Responsive Design',
    description: 'Pixel-perfect experiences across all devices, from desktop monitors to mobile screens and everything in between.',
    color: '#00FF94',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export const Services = () => {
  return (
    <section
      id="services"
      className="relative py-24 md:py-32 lg:py-40 overflow-hidden"
      data-testid="services-section"
    >
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(112,0,255,0.08),transparent_60%)] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(0,255,148,0.06),transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 md:mb-24">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-block text-sm uppercase tracking-widest text-[#00FF94] mb-4"
          >
            What We Do
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6"
            data-testid="services-heading"
          >
            Services that
            <br />
            <span className="gradient-text">transform brands</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-[#A1A1AA] leading-relaxed"
          >
            We blend creativity with technology to deliver digital experiences 
            that not only look stunning but also drive real business results.
          </motion.p>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              className="group relative bg-zinc-900/50 border border-white/10 rounded-2xl p-8 hover:border-white/20 transition-all duration-500 overflow-hidden"
              data-testid={`service-card-${index}`}
            >
              {/* Hover Glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at 50% 0%, ${service.color}15, transparent 70%)`,
                }}
              />

              {/* Icon */}
              <div
                className="relative w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: `${service.color}20` }}
              >
                <service.icon
                  className="w-7 h-7 transition-colors duration-300"
                  style={{ color: service.color }}
                />
              </div>

              {/* Content */}
              <h3 className="relative text-xl font-bold mb-3 group-hover:text-white transition-colors">
                {service.title}
              </h3>
              <p className="relative text-[#A1A1AA] leading-relaxed text-sm">
                {service.description}
              </p>

              {/* Arrow */}
              <div className="relative mt-6 flex items-center text-sm font-medium text-[#A1A1AA] group-hover:text-white transition-colors">
                <span>Learn more</span>
                <span className="ml-2 group-hover:translate-x-2 transition-transform duration-300">→</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
