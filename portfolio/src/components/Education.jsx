import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiBook, FiCalendar, FiMapPin, FiAward, FiCheckCircle } from 'react-icons/fi';

const courses = [
  'Data Structures & Algorithms',
  'Database Management Systems',
  'Machine Learning',
  'Statistics & Probability',
  'Data Mining',
  'Python Programming',
  'Big Data Analytics',
  'Business Intelligence',
];

export default function Education() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="education" className="py-24 bg-navy-900 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 bg-accent-500/5 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-2 mb-3">
            <FiBook className="text-accent-400" />
            <span className="text-accent-400 font-mono text-sm tracking-widest uppercase">Education</span>
          </div>
          <h2 className="section-title text-white">
            Academic <span className="text-gradient-blue">Background</span>
          </h2>
          <div className="section-divider mt-4" />
        </motion.div>

        {/* Education card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass rounded-2xl overflow-hidden border border-accent-500/20"
        >
          {/* Top gradient bar */}
          <div className="h-1.5 bg-gradient-to-r from-accent-600 via-accent-400 to-cyan-400" />

          <div className="p-8 sm:p-10">
            <div className="flex flex-col sm:flex-row items-start gap-6">
              {/* University logo placeholder */}
              <div className="w-16 h-16 rounded-2xl bg-accent-500/15 border border-accent-500/30 flex items-center justify-center flex-shrink-0">
                <span className="text-xl font-black text-accent-400">KL</span>
              </div>

              <div className="flex-1">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-1">
                  <h3 className="text-white font-bold text-xl">KL University</h3>
                  <div className="flex items-center gap-1.5 text-accent-400 font-mono text-sm glass px-3 py-1 rounded-full">
                    <FiCalendar size={13} />
                    <span>2022 – 2026</span>
                  </div>
                </div>

                <div className="text-accent-300 font-semibold text-base mb-1">
                  Bachelor of Technology (B.Tech)
                </div>
                <div className="text-slate-300 font-medium mb-2">
                  Computer Science Engineering
                </div>

                <div className="flex items-center gap-1.5 text-slate-400 text-sm mb-5">
                  <FiMapPin size={13} />
                  <span>Vaddeswaram, Andhra Pradesh, India</span>
                </div>

                {/* Badges */}
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="tag">Final Year Student</span>
                  <span className="tag">CSE</span>
                  <span className="tag">Data Analytics Specialization</span>
                  <span className="inline-flex items-center gap-1 tag border-green-500/25 text-green-400 bg-green-500/10">
                    <FiAward size={11} />
                    CGPA 8.7 / 10
                  </span>
                </div>

                {/* Relevant Coursework */}
                <div>
                  <p className="text-slate-500 text-xs font-mono uppercase tracking-widest mb-3">
                    Relevant Coursework
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {courses.map((c) => (
                      <div key={c} className="flex items-start gap-2">
                        <FiCheckCircle className="text-accent-400 flex-shrink-0 mt-0.5" size={12} />
                        <span className="text-slate-400 text-xs leading-tight">{c}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Timeline note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-6 glass rounded-xl p-5 flex items-center gap-4 border border-green-500/20"
        >
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse flex-shrink-0" />
          <p className="text-slate-400 text-sm">
            <span className="text-green-400 font-semibold">Currently enrolled</span> — Final year, graduating in 2026.
            Open to internships and full-time Data Analyst opportunities.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
