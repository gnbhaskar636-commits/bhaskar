import React from 'react';
import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { auth } from '../firebase';
import { motion } from 'framer-motion';
import { Sparkles, LogIn } from 'lucide-react';

const Login = () => {
  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Error signing in:", error);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center px-4 relative overflow-hidden atmosphere-bg">
      {/* Background Glows */}
      <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[150px] animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[150px] animate-pulse delay-1000" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full glass-panel rounded-[64px] p-12 md:p-16 text-center relative z-10"
      >
        <div className="w-24 h-24 bg-white text-black rounded-[32px] mx-auto mb-10 flex items-center justify-center shadow-2xl shadow-white/10 group-hover:bg-cyan-400 transition-all duration-500">
          <Sparkles size={48} />
        </div>

        <h1 className="text-5xl font-black tracking-tighter uppercase mb-6 bg-gradient-to-b from-white to-gray-500 bg-clip-text text-transparent">
          Bhaskar <br /> AI Hub
        </h1>
        <p className="text-gray-500 mb-12 text-lg font-medium leading-relaxed">
          The premium ecosystem for <br /> AI visionaries and creators.
        </p>

        <button
          onClick={handleLogin}
          className="w-full py-6 bg-white text-black font-black rounded-3xl flex items-center justify-center space-x-4 hover:bg-cyan-400 transition-all shadow-2xl shadow-white/10 group active:scale-95"
        >
          <LogIn size={24} className="group-hover:translate-x-1 transition-transform" />
          <span className="text-sm uppercase tracking-[0.2em]">Login with Google</span>
        </button>

        <p className="mt-10 text-[10px] text-gray-700 uppercase tracking-[0.2em] font-bold">
          Secure • Decentralized • Intelligent
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
