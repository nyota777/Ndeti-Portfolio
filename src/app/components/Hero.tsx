import { motion } from 'motion/react';
import { ArrowRight, Download, Linkedin, Mail } from 'lucide-react';

export function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 px-6">
      <div className="max-w-7xl w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-6">
              <div className="inline-block">
                <span className="px-4 py-2 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  Welcome to my portfolio
                </span>
              </div>

              <h1 className="text-5xl md:text-7xl font-bold text-white">
                Hi, I'm{' '}
                <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent">
                  Faith Ndinda Ndeti
                </span>
              </h1>

              <h2 className="text-2xl md:text-3xl text-gray-300">
                International Relations | Diplomacy | Business Administration
              </h2>

              <p className="text-lg text-gray-400 leading-relaxed max-w-xl">
                Dedicated professional with expertise in international relations, finance, and administrative operations.
                Committed to making tangible contributions in diplomacy, business operations, and stakeholder engagement.
              </p>

              <div className="flex flex-wrap gap-4">
                <a
                  href="#experience"
                  className="px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl hover:shadow-lg hover:shadow-blue-500/50 transition-all hover:scale-105 flex items-center gap-2"
                >
                  View My Work
                  <ArrowRight className="w-5 h-5" />
                </a>
                <a
                  href="#documents"
                  className="px-8 py-4 bg-white/5 backdrop-blur-sm text-white rounded-xl border border-white/10 hover:bg-white/10 transition-all hover:scale-105 flex items-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  Download CV
                </a>
              </div>

              <div className="flex gap-4 pt-4">
                <a
                  href="https://www.linkedin.com/in/faith-n-471923286"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors group"
                >
                  <Linkedin className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors" />
                </a>
                <a
                  href="mailto:faithndeti99@gmail.com"
                  className="p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors group"
                >
                  <Mail className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Content - Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative">
              {/* Glowing background effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl"></div>

              {/* Profile image */}
              <div className="relative w-full aspect-square max-w-md mx-auto rounded-3xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-white/10 overflow-hidden shadow-2xl">
                <img 
                  src="/images/profile.jpeg" 
                  alt="Faith Ndinda Ndeti" 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-4 -right-4 px-6 py-3 rounded-xl bg-blue-500/10 backdrop-blur-sm border border-blue-500/20"
              >
                <p className="text-blue-400 font-semibold">BAIS Graduate</p>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                className="absolute -bottom-4 -left-4 px-6 py-3 rounded-xl bg-cyan-500/10 backdrop-blur-sm border border-cyan-500/20"
              >
                <p className="text-cyan-400 font-semibold">ACCA Student</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Animated background shapes */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"
        ></motion.div>
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"
        ></motion.div>
      </div>
    </section>
  );
}
