import { FiGithub, FiLinkedin, FiMail, FiDatabase, FiHeart } from 'react-icons/fi';

const quickLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="bg-navy-900 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid sm:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-accent-500/20 border border-accent-500/40 flex items-center justify-center">
                <FiDatabase className="text-accent-400 text-sm" />
              </div>
              <span className="font-mono font-semibold text-white text-sm">
                KSM<span className="text-accent-400">.</span>dev
              </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-4">
              Data Analyst passionate about transforming data into decisions.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/2200031371cseh-glitch"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 glass rounded-lg flex items-center justify-center text-slate-400 hover:text-accent-400 hover:border-accent-500/30 transition-all border border-white/5"
                aria-label="GitHub"
              >
                <FiGithub size={16} />
              </a>
              <a
                href="https://www.linkedin.com/in/kakumanu-sai-manikanta-89893928a/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 glass rounded-lg flex items-center justify-center text-slate-400 hover:text-accent-400 hover:border-accent-500/30 transition-all border border-white/5"
                aria-label="LinkedIn"
              >
                <FiLinkedin size={16} />
              </a>
              <a
                href="mailto:saimanikantakakumanu@gmail.com"
                className="w-9 h-9 glass rounded-lg flex items-center justify-center text-slate-400 hover:text-accent-400 hover:border-accent-500/30 transition-all border border-white/5"
                aria-label="Email"
              >
                <FiMail size={16} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-slate-500 hover:text-accent-400 text-sm transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Contact</h4>
            <div className="space-y-3">
              <a
                href="mailto:saimanikantakakumanu@gmail.com"
                className="flex items-center gap-2 text-slate-500 hover:text-accent-400 transition-colors text-sm break-all"
              >
                <FiMail size={14} className="flex-shrink-0" />
                saimanikantakakumanu@gmail.com
              </a>
              <div className="text-slate-500 text-sm">KL University, Andhra Pradesh</div>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                <span className="text-green-400 text-xs font-medium">Open to opportunities</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-600 text-xs text-center">
            © {new Date().getFullYear()} Kakumanu Sai Manikanta. All rights reserved.
          </p>
          <p className="text-slate-600 text-xs flex items-center gap-1">
            Built with <FiHeart className="text-red-500/70" size={11} /> using React + Vite + Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
