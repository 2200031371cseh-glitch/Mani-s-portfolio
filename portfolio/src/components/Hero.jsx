import { motion } from 'framer-motion';
import {
  FiDownload, FiFolder, FiMail, FiGithub, FiLinkedin,
  FiChevronDown, FiDatabase, FiBarChart2, FiCode
} from 'react-icons/fi';

const techStack = ['SQL', 'Python', 'Power BI', 'Tableau', 'Excel', 'Machine Learning'];

// Floating data particles
const particles = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 3 + 1,
  duration: Math.random() * 8 + 6,
  delay: Math.random() * 4,
}));

// Mini data viz elements
const dataPoints = [78, 92, 65, 88, 74, 96, 83, 70, 91, 85];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-navy-900"
    >
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-100" />

      {/* Radial gradient backdrop */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-accent-500/5 rounded-full blur-3xl" />
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-violet-500/4 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      {/* Floating particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-accent-400/30"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
          animate={{ y: [-15, 15, -15], opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      {/* Floating data cards */}
      <motion.div
        className="absolute left-8 top-1/3 hidden xl:block"
        animate={{ y: [-10, 10, -10] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="glass rounded-xl p-4 w-44">
          <div className="flex items-center gap-2 mb-3">
            <FiBarChart2 className="text-accent-400" size={14} />
            <span className="text-xs text-slate-400 font-mono">Analytics</span>
          </div>
          <div className="flex items-end gap-1 h-10">
            {dataPoints.map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-sm bg-accent-500/60"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <div className="mt-2 text-accent-400 text-xs font-mono font-bold">+24.8%</div>
        </div>
      </motion.div>

      <motion.div
        className="absolute right-8 top-1/3 hidden xl:block"
        animate={{ y: [10, -10, 10] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="glass rounded-xl p-4 w-44">
          <div className="flex items-center gap-2 mb-2">
            <FiDatabase className="text-cyan-400" size={14} />
            <span className="text-xs text-slate-400 font-mono">SQL Query</span>
          </div>
          <div className="font-mono text-xs space-y-1">
            <div><span className="text-violet-400">SELECT</span> <span className="text-accent-400">*</span></div>
            <div><span className="text-violet-400">FROM</span> <span className="text-green-400">insights</span></div>
            <div><span className="text-violet-400">WHERE</span></div>
            <div className="pl-2 text-slate-300">value <span className="text-accent-400">&gt;</span> avg</div>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="absolute right-8 bottom-1/3 hidden xl:block"
        animate={{ y: [-8, 12, -8] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="glass rounded-xl p-4 w-44">
          <div className="flex items-center gap-2 mb-2">
            <FiCode className="text-green-400" size={14} />
            <span className="text-xs text-slate-400 font-mono">Python</span>
          </div>
          <div className="font-mono text-xs space-y-1">
            <div><span className="text-violet-400">import</span> <span className="text-yellow-300">pandas</span></div>
            <div><span className="text-blue-300">df</span><span className="text-white"> = pd.</span><span className="text-accent-400">read_csv</span></div>
            <div className="text-slate-400 pl-2 truncate">"data.csv"</div>
          </div>
        </div>
      </motion.div>

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        {/* Profile image */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, type: 'spring', stiffness: 120 }}
          className="mb-8 flex justify-center"
        >
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-accent-500 to-violet-500 blur-xl opacity-30 scale-110 animate-pulse-slow" />
            <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-full border-2 border-accent-500/50 overflow-hidden ring-4 ring-accent-500/20">
              <img
                src="/profile.jpg"
                alt="Kakumanu Sai Manikanta"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-400 rounded-full border-2 border-navy-900" title="Available for work" />
          </div>
        </motion.div>

        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center justify-center gap-2 mb-4"
        >
          <div className="h-px w-12 bg-accent-500/50" />
          <span className="text-accent-400 font-mono text-sm font-medium tracking-widest uppercase">
            Data Analyst Portfolio
          </span>
          <div className="h-px w-12 bg-accent-500/50" />
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-black text-white mb-3 leading-tight"
        >
          Kakumanu{' '}
          <span className="text-gradient">Sai Manikanta</span>
        </motion.h1>

        {/* Role */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="text-xl sm:text-2xl text-slate-300 font-semibold mb-6"
        >
          Data Analyst{' '}
          <span className="text-accent-400 font-mono text-lg">|</span>
          {' '}Turning Data Into Decisions
        </motion.div>

        {/* Tech stack pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="flex flex-wrap items-center justify-center gap-2 mb-10"
        >
          {techStack.map((tech, i) => (
            <motion.span
              key={tech}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 + i * 0.07 }}
              className="tag"
            >
              {tech}
            </motion.span>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-12"
        >
          <a href="/resume.pdf" download className="btn-primary">
            <FiDownload size={16} />
            Download Resume
          </a>
          <a href="#projects" className="btn-outline">
            <FiFolder size={16} />
            View Projects
          </a>
          <a href="#contact" className="btn-outline">
            <FiMail size={16} />
            Contact Me
          </a>
        </motion.div>

        {/* Social icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="flex items-center justify-center gap-5 mb-12"
        >
          <a
            href="https://github.com/2200031371cseh-glitch"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-500 hover:text-accent-400 transition-colors"
            aria-label="GitHub"
          >
            <FiGithub size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/kakumanu-sai-manikanta-89893928a/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-500 hover:text-accent-400 transition-colors"
            aria-label="LinkedIn"
          >
            <FiLinkedin size={20} />
          </a>
          <a
            href="mailto:saimanikantakakumanu@gmail.com"
            className="text-slate-500 hover:text-accent-400 transition-colors"
            aria-label="Email"
          >
            <FiMail size={20} />
          </a>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-500 hover:text-accent-400 transition-colors"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        aria-label="Scroll down"
      >
        <FiChevronDown size={28} />
      </motion.a>
    </section>
  );
}
