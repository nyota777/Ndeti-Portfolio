import { motion } from 'motion/react';
import { FileText, Award, GraduationCap, Briefcase, Download, Lock } from 'lucide-react';

export function Documents() {
  const documents = [
    {
      icon: FileText,
      title: 'Resume / CV',
      description: 'Comprehensive professional resume highlighting experience and skills',
      size: '220 KB',
      format: 'PDF',
      color: 'from-blue-500 to-blue-600',
      file: '/documents/Faith Ndeti C.V.pdf',
    },
    {
      icon: Award,
      title: 'Recommendation Letter (MFA)',
      description: 'Professional endorsement from Ministry of Foreign Affairs',
      size: '2.6 MB',
      format: 'PDF',
      color: 'from-purple-500 to-purple-600',
      file: '/documents/Letter of Recommendation 1.pdf',
    },
    {
      icon: Award,
      title: 'Recommendation Letter (KATA)',
      description: 'Professional endorsement from KATA',
      size: '2.6 MB',
      format: 'PDF',
      color: 'from-indigo-500 to-indigo-600',
      file: '/documents/Letter of Recommendation 2.pdf',
    },
    {
      icon: GraduationCap,
      title: 'Certificates',
      description: 'Red Cross, St. John Ambulance, and ACCA certifications',
      size: '2.8 MB',
      format: 'PDF',
      color: 'from-cyan-500 to-cyan-600',
      file: '/documents/Certificates.pdf',
    },
    {
      icon: GraduationCap,
      title: 'Academic Transcripts',
      description: 'Official records from Strathmore University and MHSK',
      size: '980 KB',
      format: 'PDF',
      color: 'from-green-500 to-green-600',
      file: '/documents/Academic_Transcripts.pdf',
    },
    {
      icon: Briefcase,
      title: 'Reference Contacts',
      description: 'Professional references from diplomatic and business sectors',
      size: '320 KB',
      format: 'PDF',
      color: 'from-pink-500 to-pink-600',
      file: '/documents/Reference_Contacts.pdf',
    },
    {
      icon: FileText,
      title: 'Cover Letter',
      description: 'Personalized professional cover letter template',
      size: '280 KB',
      format: 'PDF',
      color: 'from-orange-500 to-orange-600',
      file: '/documents/Cover_Letter.pdf',
    },
  ];

  return (
    <section id="documents" className="py-20 px-6">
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
              Documents
            </span>
          </h2>
          <p className="text-gray-400 text-lg">Download credentials and certifications</p>
          <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/30 rounded-full">
            <Lock className="w-4 h-4 text-green-400" />
            <span className="text-green-400 text-sm">All documents are secured and verified</span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {documents.map((doc, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:border-blue-500/30 transition-all group hover:bg-white/10"
            >
              {/* Icon */}
              <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${doc.color} bg-opacity-20 mb-6 group-hover:scale-110 transition-transform`}>
                <doc.icon className="w-10 h-10 text-white" />
              </div>

              {/* Content */}
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                  {doc.title}
                </h3>
                <p className="text-gray-400 leading-relaxed mb-4">{doc.description}</p>

                <div className="flex items-center gap-4 text-sm">
                  <span className="px-3 py-1 bg-white/5 rounded-lg text-gray-300 border border-white/10">
                    {doc.format}
                  </span>
                  <span className="text-gray-400">{doc.size}</span>
                </div>
              </div>

              {/* Download Button */}
              <a 
                href={doc.file}
                download
                className={`w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r ${doc.color} text-white rounded-xl hover:shadow-lg transition-all hover:scale-105`}
              >
                <Download className="w-5 h-5" />
                <span className="font-semibold">Download</span>
              </a>
            </motion.div>
          ))}
        </div>

        {/* Notice */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <div className="inline-block bg-white/5 backdrop-blur-sm rounded-2xl px-8 py-6 border border-white/10">
            <p className="text-gray-300">
              📧 Need additional documents or have specific requirements?{' '}
              <a href="#contact" className="text-blue-400 hover:text-blue-300 font-semibold underline">
                Contact me
              </a>{' '}
              for customized documentation.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
