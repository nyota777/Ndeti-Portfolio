import { motion } from 'motion/react';
import { Users, MessageSquare, Briefcase, Target, FileText, Database, Globe, BookOpen } from 'lucide-react';

export function ProfessionalSkills() {
  const skillCategories = [
    {
      icon: Users,
      title: 'Professional & Interpersonal Skills',
      color: 'from-blue-500 to-blue-600',
      skills: [
        'Networking and stakeholder engagement',
        'Effective communication and professional correspondence',
        'Team collaboration and adaptability',
        'Attention to detail, analytics and problem solving',
      ],
    },
    {
      icon: Briefcase,
      title: 'Administrative Skills',
      color: 'from-cyan-500 to-cyan-600',
      skills: [
        'Microsoft applications familiarization and proficiency',
        'Document management, filing and archiving systems',
        'Data entry, analysis and administrative coordination',
        'Financial record handling and invoice processing',
        'Physical and digital document management',
      ],
    },
    {
      icon: Globe,
      title: 'International Relations & Research',
      color: 'from-purple-500 to-purple-600',
      skills: [
        'Policy research and report writing',
        'Understanding of multilateral diplomacy and regional organizations',
        'Diplomatic protocol and formal communication',
        'Briefing notes and memo drafting',
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 px-6 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Professional{' '}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Skills
            </span>
          </h2>
          <p className="text-gray-400 text-lg">My expertise and capabilities</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:border-blue-500/30 transition-all group hover:bg-white/10"
            >
              {/* Header */}
              <div className="flex items-center gap-4 mb-6">
                <div className={`p-3 rounded-2xl bg-gradient-to-br ${category.color} bg-opacity-20`}>
                  <category.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">{category.title}</h3>
              </div>

              {/* Skills */}
              <ul className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <li key={skillIndex} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-blue-400 mt-2 flex-shrink-0"></div>
                    <span className="text-gray-300">{skill}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Additional Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl font-bold text-white mb-8 text-center">
            Achievements & Activities
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-blue-500/30 transition-all">
              <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Target className="w-5 h-5 text-yellow-400" />
                Leadership Positions
              </h4>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-gray-300">
                  <span className="text-yellow-400 mt-1">•</span>
                  Basketball team captain in Moi High School Kabarak (2021 – 2022)
                </li>
                <li className="flex items-start gap-2 text-gray-300">
                  <span className="text-yellow-400 mt-1">•</span>
                  High school Christian Union treasury holder (2021 - 2022)
                </li>
                <li className="flex items-start gap-2 text-gray-300">
                  <span className="text-yellow-400 mt-1">•</span>
                  High school sports captain (2022)
                </li>
              </ul>
            </div>

            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-blue-500/30 transition-all">
              <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-green-400" />
                Notable Achievements
              </h4>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-gray-300">
                  <span className="text-green-400 mt-1">•</span>
                  Acknowledged exemplary performance in drama/music and sports
                </li>
                <li className="flex items-start gap-2 text-gray-300">
                  <span className="text-green-400 mt-1">•</span>
                  Annual Standard Chartered Marathon performance
                </li>
                <li className="flex items-start gap-2 text-gray-300">
                  <span className="text-green-400 mt-1">•</span>
                  Member of Kenya Model United Nations (KMUN)
                </li>
                <li className="flex items-start gap-2 text-gray-300">
                  <span className="text-green-400 mt-1">•</span>
                  Fitness and marathon champion
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
