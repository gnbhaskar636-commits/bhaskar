import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Sparkles, Cpu, BookOpen, Users, ArrowRight, Zap, Globe, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

const FeatureCard = ({ icon: Icon, title, description, delay }: { icon: any, title: string, description: string, delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    whileHover={{ y: -10, scale: 1.02 }}
    className="glass-panel p-8 rounded-[32px] group cursor-pointer relative overflow-hidden"
  >
    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity" />
    <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-cyan-500 group-hover:text-black transition-all duration-500">
      <Icon size={28} />
    </div>
    <h3 className="text-xl font-black uppercase tracking-tighter mb-3 group-hover:text-cyan-400 transition-colors">{title}</h3>
    <p className="text-gray-500 leading-relaxed text-sm">{description}</p>
  </motion.div>
);

const Home = () => {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 45]);

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center px-4 relative overflow-hidden">
        {/* Animated Background Elements */}
        <motion.div 
          style={{ y: y1, rotate }}
          className="absolute top-20 -left-20 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px]" 
        />
        <motion.div 
          style={{ y: y2, rotate: -rotate }}
          className="absolute bottom-20 -right-20 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[150px]" 
        />

        <div className="max-w-5xl w-full text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8">
              <Sparkles size={14} className="text-cyan-400" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">The Future of Intelligence</span>
            </div>
            
            <h1 className="text-6xl md:text-9xl font-black tracking-tighter uppercase leading-[0.85] mb-8">
              <span className="block bg-gradient-to-b from-white to-gray-500 bg-clip-text text-transparent">Architecting</span>
              <span className="block text-cyan-500">Tomorrow</span>
            </h1>

            <p className="text-gray-500 text-lg md:text-2xl max-w-2xl mx-auto mb-12 leading-relaxed font-medium">
              A premium ecosystem for AI creators, developers, and visionaries. 
              Build, learn, and scale with the most advanced AI tools.
            </p>

            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <Link to="/community">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-5 bg-white text-black font-black rounded-2xl flex items-center space-x-3 shadow-2xl shadow-white/10 hover:bg-cyan-400 transition-all uppercase tracking-widest text-sm"
                >
                  <span>Enter the Hub</span>
                  <ArrowRight size={20} />
                </motion.button>
              </Link>
              <Link to="/about">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-5 bg-white/5 border border-white/10 text-white font-black rounded-2xl hover:bg-white/10 transition-all uppercase tracking-widest text-sm"
                >
                  Explore Vision
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2"
        >
          <div className="w-px h-12 bg-gradient-to-b from-cyan-500 to-transparent" />
          <span className="text-[10px] uppercase tracking-widest text-gray-600 font-bold">Scroll</span>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="py-32 px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard 
            icon={Cpu} 
            title="AI Laboratory" 
            description="Experiment with cutting-edge neural networks and generative models in our sandboxed environment."
            delay={0.1}
          />
          <FeatureCard 
            icon={Users} 
            title="Elite Community" 
            description="Connect with top-tier AI researchers and developers from across the globe."
            delay={0.2}
          />
          <FeatureCard 
            icon={BookOpen} 
            title="Neural Academy" 
            description="Master the complexities of machine learning through our curated, high-impact curriculum."
            delay={0.3}
          />
        </div>
      </section>

      {/* 3D-ish Interactive Section */}
      <section className="py-32 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto glass-panel rounded-[64px] p-12 md:p-24 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-cyan-500/5 to-purple-500/5" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center relative z-10">
            <div>
              <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none mb-8">
                Unleash the <br /> <span className="text-cyan-500">Power of AI</span>
              </h2>
              <ul className="space-y-6">
                {[
                  { icon: Zap, text: "Real-time model inference" },
                  { icon: Globe, text: "Global collaborative workspace" },
                  { icon: Shield, text: "Secure enterprise-grade infrastructure" }
                ].map((item, i) => (
                  <motion.li 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center space-x-4 text-gray-400"
                  >
                    <div className="w-10 h-10 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-400">
                      <item.icon size={20} />
                    </div>
                    <span className="font-bold uppercase tracking-widest text-xs">{item.text}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <motion.div 
              style={{ perspective: 1000 }}
              className="relative"
            >
              <motion.div
                animate={{ 
                  rotateY: [0, 15, 0, -15, 0],
                  rotateX: [0, 10, 0, -10, 0]
                }}
                transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
                className="w-full aspect-square bg-gradient-to-br from-cyan-500 to-purple-500 rounded-[40px] shadow-2xl shadow-cyan-500/20 flex items-center justify-center p-1"
              >
                <div className="w-full h-full bg-black rounded-[38px] flex items-center justify-center overflow-hidden relative">
                  <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/ai/800/800')] opacity-40 mix-blend-overlay grayscale" />
                  <Sparkles size={120} className="text-white relative z-10 animate-pulse" />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-4 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-8">Ready to <span className="text-cyan-500">Evolve?</span></h2>
          <p className="text-gray-500 text-xl mb-12">Join 10,000+ creators building the future today.</p>
          <Link to="/community">
            <button className="px-12 py-6 bg-cyan-500 text-black font-black rounded-2xl hover:bg-cyan-400 transition-all uppercase tracking-[0.2em] shadow-2xl shadow-cyan-500/40">
              Join the Collective
            </button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
