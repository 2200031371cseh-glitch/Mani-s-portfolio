import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiAward, FiExternalLink, FiCalendar } from 'react-icons/fi';
import { SiCoursera, SiGoogle, SiUdemy } from 'react-icons/si';
import { FiCloud, FiMonitor } from 'react-icons/fi';

const certifications = [
  {
    title: 'Salesforce AI Associate',
    issuer: 'Salesforce',
    date: '2024',
    icon: FiCloud,
    color: 'text-accent-400',
    bg: 'bg-accent-500/10',
    border: 'border-accent-500/20',
    skills: ['AI Fundamentals', 'CRM Analytics', 'Salesforce Platform', 'Data Ethics'],
    link: 'https://trailhead.salesforce.com/',
    verified: true,
  },
  {
    title: 'Google Data Analytics Professional Certificate',
    issuer: 'Google / Coursera',
    date: '2024',
    icon: SiGoogle,
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
    skills: ['Data Analysis', 'SQL', 'Tableau', 'R'],
    link: 'https://coursera.org/',
  },
  {
    title: 'Python for Data Science & AI',
    issuer: 'IBM / Coursera',
    date: '2024',
    icon: SiCoursera,
    color: 'text-violet-400',
    bg: 'bg-violet-500/10',
    border: 'border-violet-500/20',
    skills: ['Python', 'Pandas', 'NumPy', 'APIs'],
    link: 'https://coursera.org/',
  },
  {
    title: 'Microsoft Power BI Data Analyst',
    issuer: 'Microsoft',
    date: '2024',
    icon: FiMonitor,
    color: 'text-yellow-400',
    bg: 'bg-yellow-500/10',
    border: 'border-yellow-500/20',
    skills: ['Power BI', 'DAX', 'Power Query', 'Reporting'],
    link: 'https://learn.microsoft.com/',
  },
  {
    title: 'Machine Learning A-Z',
    issuer: 'Udemy',
    date: '2023',
    icon: SiUdemy,
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
    border: 'border-cyan-500/20',
    skills: ['Regression', 'Classification', 'Clustering', 'NLP'],
    link: 'https://udemy.com/',
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

export default function Certifications() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="certifications" className="py-24 bg-navy-800 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-violet-500/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-2 mb-3">
            <FiAward className="text-accent-400" />
            <span className="text-accent-400 font-mono text-sm tracking-widest uppercase">Certifications</span>
          </div>
          <h2 className="section-title text-white">
            Professional <span className="text-gradient-blue">Credentials</span>
          </h2>
          <div className="section-divider mt-4" />
          <p className="text-slate-400 mt-4 max-w-xl mx-auto text-sm">
            Industry-recognized certifications validating my data analytics expertise.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={container}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {certifications.map((cert) => (
            <motion.div
              key={cert.title}
              variants={item}
              className={`glass rounded-2xl p-6 border card-glow ${cert.border} group`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl ${cert.bg} flex items-center justify-center`}>
                  <cert.icon className={cert.color} size={22} />
                </div>
                <div className="flex items-center gap-2">
                  {cert.verified && (
                    <span className="text-xs font-mono font-bold text-green-400 bg-green-500/10 border border-green-500/20 px-2 py-0.5 rounded-full flex items-center gap-1">
                      <FiAward size={10} /> Verified
                    </span>
                  )}
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-500 hover:text-accent-400 transition-colors"
                    aria-label="View certificate"
                  >
                    <FiExternalLink size={16} />
                  </a>
                </div>
              </div>

              <h3 className="text-white font-semibold text-sm leading-snug mb-1 group-hover:text-accent-300 transition-colors">
                {cert.title}
              </h3>

              <div className="flex items-center gap-3 mt-2 mb-4">
                <span className={`text-xs font-medium ${cert.color}`}>{cert.issuer}</span>
                <div className="flex items-center gap-1 text-slate-500 text-xs">
                  <FiCalendar size={11} />
                  {cert.date}
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
                {cert.skills.map((s) => (
                  <span key={s} className="tag text-xs">{s}</span>
                ))}
              </div>
            </motion.div>
          ))}

          {/* "More coming" placeholder */}
          <motion.div
            variants={item}
            className="glass rounded-2xl p-6 border border-dashed border-white/10 flex flex-col items-center justify-center text-center gap-3"
          >
            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
              <FiAward className="text-slate-500" size={22} />
            </div>
            <p className="text-slate-500 text-sm">More certifications in progress…</p>
            <span className="tag text-xs">Continuously Learning</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
