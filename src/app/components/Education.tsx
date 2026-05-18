import { motion } from 'motion/react';
import { GraduationCap, Award, BookOpen } from 'lucide-react';

export function Education() {
  const education = [
    {
      degree: 'Bachelor of Arts in International Studies (BAIS)',
      institution: 'Strathmore University',
      duration: '2022 – Present',
      coursework: [
        'International Relations Theory',
        'Diplomacy & Foreign Policy',
        'Global Governance & Organizations',
        'Regional Studies & Cooperation',
      ],
      honors: ['Completed – Awaiting Graduation', 'Active in Kenya Model United Nations (KMUN)'],
    },
    {
      degree: 'Kenya Certificate of Secondary Education (K.C.S.E)',
      institution: 'Moi High School Kabarak (MHSK)',
      duration: '2018 – 2022',
      coursework: [
        'Leadership & Team Development',
        'Academic Excellence',
        'Sports & Athletics',
        'Drama & Music',
      ],
      honors: ['Basketball Team Captain (2021-2022)', 'Sports Captain (2022)', 'Christian Union Treasury Holder (2021-2022)'],
    },
  ];

  const certifications = [
    'Certificate in Association of Chartered Certified Accountants (ACCA) – In Progress (2 units completed)',
    'ACCA Student Member',
    'Certified competence in the Kenyan Red Cross',
    'Certified competence in St. John Ambulance Association',
  ];

  return (
    <section id="education" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Educational{' '}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Background
            </span>
          </h2>
          <p className="text-gray-400 text-lg">My academic journey</p>
        </motion.div>

        <div className="space-y-8 mb-16">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:border-blue-500/30 transition-all group hover:bg-white/10"
            >
              <div className="grid md:grid-cols-[auto,1fr] gap-8">
                {/* Icon */}
                <div className="flex items-start">
                  <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30">
                    <GraduationCap className="w-12 h-12 text-blue-400" />
                  </div>
                </div>

                {/* Content */}
                <div>
                  <div className="mb-6">
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                      {edu.degree}
                    </h3>
                    <p className="text-blue-400 font-semibold mb-2">{edu.institution}</p>
                    <p className="text-gray-400">{edu.duration}</p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Coursework */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <BookOpen className="w-5 h-5 text-cyan-400" />
                        <h4 className="text-white font-semibold">Key Coursework</h4>
                      </div>
                      <ul className="space-y-2">
                        {edu.coursework.map((course, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2"></div>
                            <span className="text-gray-300">{course}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Honors */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <Award className="w-5 h-5 text-yellow-400" />
                        <h4 className="text-white font-semibold">Honors & Recognition</h4>
                      </div>
                      <ul className="space-y-2">
                        {edu.honors.map((honor, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 mt-2"></div>
                            <span className="text-gray-300">{honor}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl font-bold text-white mb-8 text-center">
            Professional Certifications
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex items-center gap-4 bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-cyan-500/30 transition-all group hover:bg-white/10"
              >
                <Award className="w-8 h-8 text-cyan-400 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <p className="text-gray-300 font-medium">{cert}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
