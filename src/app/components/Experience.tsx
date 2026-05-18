import { motion } from 'motion/react';
import { Briefcase, Calendar } from 'lucide-react';

export function Experience() {
  const experiences = [
    {
      title: 'Internship – African Union (AU) Directorate',
      company: 'Ministry of Foreign and Diaspora Affairs',
      duration: 'April – June 2025',
      achievements: [
        'Supported departmental operations within the African Union, Regional and Continental Organizations Directorate',
        "Assisted in drafting formal correspondence, internal memos, and briefing notes aligned with Kenya's continental engagements",
        'Conducted research on African Union initiatives, regional cooperation frameworks, and policy developments',
        'Managed incoming and outgoing diplomatic correspondence, including logging, tracking, and dispatch',
        'Maintained and reorganized physical and digital filing systems to improve document accessibility and workflow efficiency',
        'Supported meeting and delegation preparations, including document collation, logistics coordination, and communication follow-ups',
        'Contributed to biographical writing and documentation preparation for officers attending regional engagements',
        'Demonstrated initiative by organizing archived materials and assisting in onboarding new interns',
      ],
      technologies: ['Diplomatic Protocol', 'Policy Research', 'Document Management', 'Stakeholder Coordination'],
    },
    {
      title: 'Internship - Finance and Administration',
      company: 'Kenya Association of Travel Agents (KATA)',
      duration: 'May - July 2024',
      achievements: [
        'Compiled, filed and organized financial reports and documents',
        'Managed data entry, financial budgeting and planning for organization expenses',
        'Supported administrative communication including emails, calls and client interactions',
        'Invoice processing and tracking of pending payments, ensuring accuracy and timely follow-up',
        'Coordinated and verified client travel documentation and verification processes',
        'Attended Annual General Meeting (AGM), assisting in logistics, report preparation, and stakeholder coordination',
      ],
      technologies: ['Financial Management', 'Administrative Coordination', 'Client Relations', 'Event Logistics'],
    },
    {
      title: 'Volunteer',
      company: 'Kileleshwa Primary School',
      duration: 'May – July 2023',
      achievements: [
        'Operated general office equipment such as photocopiers and printers',
        'Built rapport with clients and staff and provided customer service',
        'Exposed to office operations in an education setting',
        'Familiarized with Microsoft applications',
        'Drafted important official documents',
      ],
      technologies: ['Office Administration', 'Microsoft Office', 'Customer Service', 'Documentation'],
    },
  ];

  return (
    <section id="experience" className="py-20 px-6 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Work <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Experience</span>
          </h2>
          <p className="text-gray-400 text-lg">My professional journey</p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-cyan-500 hidden md:block"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative grid md:grid-cols-2 gap-8 ${
                  index % 2 === 0 ? '' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline dot */}
                <div className="hidden md:block absolute left-1/2 top-8 w-4 h-4 bg-blue-500 rounded-full -translate-x-1/2 ring-4 ring-[#0a1128] shadow-lg shadow-blue-500/50"></div>

                {/* Content */}
                <div className={index % 2 === 0 ? 'md:pr-12' : 'md:col-start-2 md:pl-12'}>
                  <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:border-blue-500/30 transition-all group hover:bg-white/10">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                          {exp.title}
                        </h3>
                        <p className="text-blue-400 font-semibold mb-2">{exp.company}</p>
                      </div>
                      <Briefcase className="w-8 h-8 text-blue-400 flex-shrink-0" />
                    </div>

                    <div className="flex items-center gap-2 text-gray-400 mb-6">
                      <Calendar className="w-4 h-4" />
                      <span>{exp.duration}</span>
                    </div>

                    <div className="space-y-3 mb-6">
                      {exp.achievements.map((achievement, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <div className="w-2 h-2 rounded-full bg-cyan-400 mt-2 flex-shrink-0"></div>
                          <p className="text-gray-300">{achievement}</p>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1.5 rounded-lg bg-blue-500/10 text-blue-400 text-sm border border-blue-500/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
