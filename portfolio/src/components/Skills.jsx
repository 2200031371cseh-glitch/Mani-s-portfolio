import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  FiCode, FiBarChart2, FiPieChart, FiCpu,
  FiDatabase, FiTrendingUp, FiGrid, FiLayers
} from 'react-icons/fi';
import {
  SiPandas, SiNumpy, SiScikitlearn, SiJupyter
} from 'react-icons/si';
import { TbBrandMysql } from 'react-icons/tb';
import { MdOutlineAutoGraph } from 'react-icons/md';

// Placeholder icons for unavailable brand icons
const SiPowerbi = FiGrid;
const SiTableau = FiLayers;
const SiMicrosoftexcel = FiDatabase;
const SiPython = FiCode;

const skillGroups = [
  {
    category: 'Programming',
    icon: FiCode,
    color: 'text-accent-400',
    bg: 'bg-accent-500/10',
    skills: [
      { name: 'Python', level: 88, icon: SiPython },
      { name: 'SQL', level: 90, icon: TbBrandMysql },
    ],
  },
  {
    category: 'Libraries & Frameworks',
    icon: FiCpu,
    color: 'text-violet-400',
    bg: 'bg-violet-500/10',
    skills: [
      { name: 'Pandas', level: 85, icon: SiPandas },
      { name: 'NumPy', level: 82, icon: SiNumpy },
      { name: 'Matplotlib', level: 78, icon: MdOutlineAutoGraph },
      { name: 'Scikit-Learn', level: 75, icon: SiScikitlearn },
    ],
  },
  {
    category: 'Visualization Tools',
    icon: FiBarChart2,
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
    skills: [
      { name: 'Power BI', level: 87, icon: SiPowerbi },
      { name: 'Tableau', level: 83, icon: SiTableau },
      { name: 'Excel', level: 90, icon: SiMicrosoftexcel },
    ],
  },
  {
    category: 'Analytics & ML',
    icon: FiTrendingUp,
    color: 'text-green-400',
    bg: 'bg-green-500/10',
    skills: [
      { name: 'Machine Learning', level: 80, icon: FiCpu },
      { name: 'Data Cleaning', level: 92, icon: FiDatabase },
      { name: 'EDA', level: 88, icon: FiPieChart },
      { name: 'Data Analysis', level: 90, icon: FiBarChart2 },
    ],
  },
];

function SkillBar({ name, level, icon: Icon, delay }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="mb-4">
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-2">
          <Icon size={14} className="text-slate-400" />
          <span className="text-sm font-medium text-slate-300">{name}</span>
        </div>
        <span className="text-xs font-mono text-accent-400 font-semibold">{level}%</span>
      </div>
      <div className="progress-bar">
        <motion.div
          className="progress-fill"
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay: delay || 0, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="skills" className="py-24 bg-navy-900 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent-500/3 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-2 mb-3">
            <FiCode className="text-accent-400" />
            <span className="text-accent-400 font-mono text-sm tracking-widest uppercase">Technical Skills</span>
          </div>
          <h2 className="section-title text-white">
            My <span className="text-gradient-blue">Toolkit</span>
          </h2>
          <div className="section-divider mt-4" />
          <p className="text-slate-400 mt-4 max-w-xl mx-auto text-sm leading-relaxed">
            A comprehensive set of tools and technologies I use to analyze data, build models, and deliver insights.
          </p>
        </motion.div>

        {/* Skill groups grid */}
        <motion.div
          variants={container}
          initial="hidden"
          animate={inView ? 'show' : 'hidden'}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.category}
              variants={item}
              className="glass rounded-2xl p-6 border border-white/5 card-glow"
            >
              {/* Group header */}
              <div className="flex items-center gap-3 mb-5 pb-4 border-b border-white/5">
                <div className={`w-9 h-9 rounded-lg ${group.bg} flex items-center justify-center`}>
                  <group.icon className={group.color} size={16} />
                </div>
                <span className={`text-sm font-semibold ${group.color}`}>{group.category}</span>
              </div>

              {/* Skills */}
              <div>
                {group.skills.map((skill, si) => (
                  <SkillBar
                    key={skill.name}
                    {...skill}
                    delay={gi * 0.1 + si * 0.1}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom: quick icon grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-12 glass rounded-2xl p-6 border border-white/5"
        >
          <p className="text-center text-slate-500 text-xs font-mono uppercase tracking-widest mb-6">Core Technologies</p>
          <div className="flex flex-wrap justify-center gap-6">
            {[
              { icon: SiPython, label: 'Python', color: 'text-yellow-400' },
              { icon: TbBrandMysql, label: 'SQL', color: 'text-blue-400' },
              { icon: SiPandas, label: 'Pandas', color: 'text-cyan-400' },
              { icon: SiNumpy, label: 'NumPy', color: 'text-accent-400' },
              { icon: SiScikitlearn, label: 'Sklearn', color: 'text-orange-400' },
              { icon: SiPowerbi, label: 'Power BI', color: 'text-yellow-400' },
              { icon: SiTableau, label: 'Tableau', color: 'text-blue-400' },
              { icon: SiMicrosoftexcel, label: 'Excel', color: 'text-green-400' },
              { icon: SiJupyter, label: 'Jupyter', color: 'text-orange-400' },
            ].map(({ icon: Icon, label, color }) => (
              <div key={label} className="flex flex-col items-center gap-2 group">
                <div className="w-11 h-11 glass rounded-xl flex items-center justify-center group-hover:border-accent-500/40 transition-all border border-white/5">
                  <Icon size={20} className={`${color} group-hover:scale-110 transition-transform`} />
                </div>
                <span className="text-slate-500 text-xs group-hover:text-slate-300 transition-colors">{label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
