import { Heart, Linkedin, Mail } from 'lucide-react';

export function Footer() {
  const socialLinks = [
    { icon: Linkedin, href: 'https://www.linkedin.com/in/faith-n-471923286', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:faithndeti99@gmail.com', label: 'Email' },
  ];

  return (
    <footer className="relative py-12 px-6 bg-white/[0.02] border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Left - Name and tagline */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">
              Faith Ndinda Ndeti
            </h3>
            <p className="text-gray-400 flex items-center gap-2 justify-center md:justify-start">
              Built with passion & innovation
              <Heart className="w-4 h-4 text-red-400 fill-red-400" />
            </p>
          </div>

          {/* Center - Social Links */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="p-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-blue-500/30 transition-all group"
              >
                <social.icon className="w-5 h-5 text-gray-400 group-hover:text-blue-400 transition-colors" />
              </a>
            ))}
          </div>

          {/* Right - Copyright */}
          <div className="text-center md:text-right">
            <p className="text-gray-400">
              © {new Date().getFullYear()} All rights reserved.
            </p>
            <p className="text-gray-500 text-sm mt-1">
              Designed & Developed by{' '}
              <span className="text-blue-400 font-semibold">Faith Ndinda Ndeti</span>
            </p>
          </div>
        </div>

        {/* Bottom decorative line */}
        <div className="mt-8 pt-8 border-t border-white/10">
          <p className="text-center text-gray-500 text-sm">
            Made with React, TypeScript, Tailwind CSS, and Motion
          </p>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
      </div>
    </footer>
  );
}
