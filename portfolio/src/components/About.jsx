import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  FiUser, FiMapPin, FiBook, FiTarget,
  FiTrendingUp, FiAward, FiLayers
} from 'react-icons/fi';

const highlights = [
  {
    icon: FiBook,
    title: 'Final Year B.Tech CSE',
    desc: 'KL University, Computer Science Engineering (2022–2026)',
    color: 'text-accent-400',
    bg: 'bg-accent-500/10',
    border: 'border-accent-500/20',
  },
  {
    icon: FiTrendingUp,
    title: 'Data Analytics & BI',
    desc: 'Passion for transforming raw data into meaningful business insights',
    color: 'text-violet-400',
    bg: 'bg-violet-500/10',
    border: 'border-violet-500/20',
  },
  {
    icon: FiLayers,
    title: 'Visualization & ML',
    desc: 'Building dashboards and predictive models using Power BI, Tableau, Python',
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
    border: 'border-cyan-500/20',
  },
  {
    icon: FiTarget,
    title: 'Open to Opportunities',
    desc: 'Data Analyst · Business Analyst · MIS Analyst · Data Science roles',
    color: 'text-green-400',
    bg: 'bg-green-500/10',
    border: 'border-green-500/20',
  },
];

const stats = [
  { label: 'Projects Completed', value: '6+' },
  { label: 'Technologies', value: '12+' },
  { label: 'Certifications', value: '5+' },
  { label: 'CGPA', value: '8.7' },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="about" className="py-24 bg-navy-800 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-accent-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-violet-500/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-2 mb-3">
            <FiUser className="text-accent-400" />
            <span className="text-accent-400 font-mono text-sm tracking-widest uppercase">About Me</span>
          </div>
          <h2 className="section-title text-white">
            Who I <span className="text-gradient-blue">Am</span>
          </h2>
          <div className="section-divider mt-4" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: bio */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="glass rounded-2xl p-8 relative">
              <div className="absolute -top-3 -left-3 w-6 h-6 border-t-2 border-l-2 border-accent-500 rounded-tl-lg" />
              <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b-2 border-r-2 border-accent-500 rounded-br-lg" />

              <div className="flex items-start gap-3 mb-5">
                <div className="w-10 h-10 rounded-lg bg-accent-500/20 flex items-center justify-center flex-shrink-0">
                  <FiUser className="text-accent-400" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">Kakumanu Sai Manikanta</h3>
                  <div className="flex items-center gap-1 text-slate-400 text-sm mt-0.5">
                    <FiMapPin size={12} />
                    <span>KL University, Andhra Pradesh, India</span>
                  </div>
                </div>
              </div>

              <p className="text-slate-300 leading-relaxed mb-5">
                I'm a final-year B.Tech Computer Science student at KL University (graduating 2026)
                with hands-on experience in Data Analytics, SQL, Python, Power BI, Tableau, and Machine Learning.
              </p>
              <p className="text-slate-300 leading-relaxed mb-5">
                I enjoy transforming raw, messy data into meaningful insights and building interactive
                dashboards that empower decision-makers. My analytical mindset combined with a
                strong foundation in programming enables me to bridge the gap between data and business value.
              </p>
              <p className="text-slate-400 leading-relaxed">
                Currently pursuing opportunities in Data Analytics, Business Intelligence, and Data Science
                to contribute to data-driven organizations.
              </p>

              <div className="mt-6 pt-6 border-t border-white/5 flex flex-wrap gap-2">
                {['Python', 'SQL', 'Power BI', 'Tableau', 'Machine Learning', 'EDA'].map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
              {stats.map((s) => (
                <div key={s.label} className="glass rounded-xl p-4 text-center card-glow border border-white/5">
                  <div className="text-2xl font-black text-gradient-blue">{s.value}</div>
                  <div className="text-xs text-slate-400 mt-1 leading-tight">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: highlight cards */}
          <motion.div
            variants={container}
            initial="hidden"
            animate={inView ? 'show' : 'hidden'}
            className="space-y-4"
          >
            {highlights.map((h) => (
              <motion.div
                key={h.title}
                variants={item}
                className={`glass rounded-xl p-5 flex items-start gap-4 border card-glow ${h.border}`}
              >
                <div className={`w-10 h-10 rounded-lg ${h.bg} flex items-center justify-center flex-shrink-0`}>
                  <h.icon className={h.color} size={18} />
                </div>
                <div>
                  <h4 className={`font-semibold text-sm mb-1 ${h.color}`}>{h.title}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">{h.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
