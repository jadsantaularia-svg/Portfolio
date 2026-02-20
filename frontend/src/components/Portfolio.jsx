import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ArrowUpRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Nebula Finance',
    category: 'Web3 Platform',
    description: 'A decentralized finance platform with immersive 3D visualizations and real-time data streams.',
    image: 'https://images.unsplash.com/photo-1670834416076-103a2f7d1a27?crop=entropy&cs=srgb&fm=jpg&q=85&w=800',
    tags: ['Three.js', 'React', 'Web3'],
    color: '#7000FF',
  },
  {
    id: 2,
    title: 'Aurora Studios',
    category: 'Creative Agency',
    description: 'Award-winning portfolio site featuring smooth animations and interactive storytelling.',
    image: 'https://images.unsplash.com/photo-1767481732759-ac03db215634?crop=entropy&cs=srgb&fm=jpg&q=85&w=800',
    tags: ['GSAP', 'Next.js', 'Design'],
    color: '#00FF94',
  },
  {
    id: 3,
    title: 'Quantum Labs',
    category: 'Tech Startup',
    description: 'Futuristic brand identity and website for an AI-powered analytics company.',
    image: 'https://images.pexels.com/photos/28428587/pexels-photo-28428587.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=800',
    tags: ['Branding', 'WebGL', 'AI'],
    color: '#7000FF',
  },
  {
    id: 4,
    title: 'Prism Gallery',
    category: 'Digital Art',
    description: 'Virtual gallery experience showcasing digital artists with 3D exhibition spaces.',
    image: 'https://images.unsplash.com/photo-1748466694158-3e172aac0968?crop=entropy&cs=srgb&fm=jpg&q=85&w=800',
    tags: ['Three.js', 'NFT', 'Art'],
    color: '#00FF94',
  },
  {
    id: 5,
    title: 'Vertex Architecture',
    category: 'Architecture Firm',
    description: 'Elegant portfolio showcasing architectural projects with detailed 3D walkthroughs.',
    image: 'https://images.unsplash.com/photo-1662476894382-088ef55f059c?crop=entropy&cs=srgb&fm=jpg&q=85&w=800',
    tags: ['3D Tours', 'React', 'Design'],
    color: '#7000FF',
  },
  {
    id: 6,
    title: 'Sonic Wave',
    category: 'Music Platform',
    description: 'Interactive music streaming platform with audio-reactive visualizations.',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?crop=entropy&cs=srgb&fm=jpg&q=85&w=800',
    tags: ['WebAudio', 'Canvas', 'React'],
    color: '#00FF94',
  },
];

const categories = ['All', 'Web3 Platform', 'Creative Agency', 'Tech Startup', 'Digital Art', 'Architecture Firm', 'Music Platform'];

export const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [hoveredProject, setHoveredProject] = useState(null);

  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter(project => project.category === selectedCategory);

  return (
    <section
      id="portfolio"
      className="relative py-24 md:py-32 lg:py-40 overflow-hidden bg-[#0A0A0A]"
      data-testid="portfolio-section"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(112,0,255,0.05),transparent_70%)]" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12 md:mb-16">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block text-sm uppercase tracking-widest text-[#00FF94] mb-4"
            >
              Our Work
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-extrabold tracking-tight"
              data-testid="portfolio-heading"
            >
              Selected
              <br />
              <span className="gradient-text">projects</span>
            </motion.h2>
          </div>

          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap gap-2"
          >
            {['All', 'Web3 Platform', 'Creative Agency', 'Tech Startup'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedCategory === cat
                    ? 'bg-white text-black'
                    : 'bg-white/5 text-[#A1A1AA] hover:bg-white/10 hover:text-white'
                }`}
                data-testid={`filter-${cat.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 gap-6 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="group relative"
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
                data-testid={`project-card-${project.id}`}
              >
                {/* Card */}
                <div
                  className="relative overflow-hidden rounded-2xl bg-zinc-900/50 border border-white/10 transition-all duration-500 group-hover:border-white/20"
                  style={{
                    transform: hoveredProject === project.id ? 'perspective(1000px) rotateX(2deg) rotateY(-2deg)' : 'none',
                    transition: 'transform 0.4s ease-out',
                  }}
                >
                  {/* Image */}
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-60" />
                    
                    {/* Hover Overlay */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{
                        background: `linear-gradient(135deg, ${project.color}40, transparent)`,
                      }}
                    />

                    {/* View Button */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: hoveredProject === project.id ? 1 : 0, scale: hoveredProject === project.id ? 1 : 0.5 }}
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                    >
                      <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center">
                        <ArrowUpRight className="w-6 h-6 text-black" />
                      </div>
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm text-[#A1A1AA]">{project.category}</span>
                      <ExternalLink className="w-4 h-4 text-[#A1A1AA] opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold mb-2 group-hover:text-white transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-[#A1A1AA] text-sm mb-4 line-clamp-2">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 text-xs rounded-full bg-white/5 text-[#A1A1AA]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="border border-white/20 text-white font-medium px-8 py-4 rounded-full hover:bg-white/10 transition-all duration-300 inline-flex items-center gap-2"
            data-testid="view-all-projects"
          >
            View All Projects
            <ArrowUpRight className="w-4 h-4" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;
