import { motion } from 'motion/react';
import { MapPin, Calendar, Languages, Heart } from 'lucide-react';

export function About() {
  const infoCards = [
    { icon: MapPin, label: 'Location', value: 'Nairobi, Kenya' },
    { icon: Calendar, label: 'Availability', value: 'Open to opportunities' },
    { icon: Languages, label: 'Languages', value: 'English, Swahili, French' },
    { icon: Heart, label: 'Interests', value: 'Fitness, Travel, Reading' },
  ];

  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Me</span>
          </h2>
          <p className="text-gray-400 text-lg">Get to know who I am</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left - Who I Am Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:border-blue-500/30 transition-all"
          >
            <h3 className="text-2xl font-bold text-white mb-6">Who I Am</h3>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                I am a dedicated professional with a strong academic foundation in International Studies
                and practical experience in diplomacy, finance, and administrative operations. My journey
                has been shaped by meaningful experiences at Kenya's Ministry of Foreign and Diaspora Affairs
                and the Kenya Association of Travel Agents.
              </p>
              <p>
                With expertise in diplomatic protocol, policy research, financial administration, and
                stakeholder engagement, I bring a multidisciplinary approach to every opportunity. I thrive
                in environments where professionalism meets purpose, and where collaboration drives meaningful outcomes.
              </p>
              <p>
                My work philosophy centers on attention to detail, continuous learning, and maintaining
                strong professional relationships. I believe in making tangible contributions that create
                lasting impact for organizations and communities.
              </p>
              <p>
                Beyond my professional pursuits, I am committed to leadership, teamwork, and wellness.
                Whether through my role as a sports captain or my involvement with Kenya Model United Nations,
                I continuously seek opportunities to grow, connect, and contribute to initiatives that matter.
              </p>
            </div>
          </motion.div>

          {/* Right - Image and Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Profile Image */}
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-white/10">
              <div className="aspect-[4/3] flex items-center justify-center">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 opacity-20"></div>
              </div>
            </div>

            {/* Info Cards Grid */}
            <div className="grid grid-cols-2 gap-4">
              {infoCards.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-white/5 backdrop-blur-sm rounded-2xl p-5 border border-white/10 hover:border-blue-500/30 transition-all group hover:bg-white/10"
                >
                  <item.icon className="w-8 h-8 text-blue-400 mb-3 group-hover:scale-110 transition-transform" />
                  <p className="text-gray-400 text-sm mb-1">{item.label}</p>
                  <p className="text-white font-semibold">{item.value}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
