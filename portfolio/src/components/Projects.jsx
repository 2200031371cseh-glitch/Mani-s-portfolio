import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import {
  FiGithub, FiExternalLink, FiFolder, FiHeart, FiFilm,
  FiShield, FiAnchor, FiTrendingUp, FiPieChart
} from 'react-icons/fi';

const projects = [
  {
    id: 1,
    title: 'Patient Health & Cardiac Risk Analysis',
    desc: 'Analyzed healthcare datasets, performed comprehensive EDA, and built predictive ML models to identify cardiac risk factors. Visualized patient data to reveal actionable health patterns.',
    tags: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Machine Learning'],
    icon: FiHeart,
    color: 'text-red-400',
    bg: 'bg-red-500/10',
    border: 'border-red-500/20',
    accent: '#ef4444',
    highlights: ['Healthcare EDA', 'Predictive Modeling', 'Risk Visualization', 'Feature Engineering'],
    github: 'https://github.com/2200031371cseh-glitch',
  },
  {
    id: 2,
    title: 'Movie Rating Prediction',
    desc: 'Built a machine learning pipeline to predict movie ratings. Included extensive feature engineering, data preprocessing, and evaluation of multiple regression and classification models.',
    tags: ['Python', 'Machine Learning', 'Scikit-Learn', 'Pandas'],
    icon: FiFilm,
    color: 'text-violet-400',
    bg: 'bg-violet-500/10',
    border: 'border-violet-500/20',
    accent: '#8b5cf6',
    highlights: ['Feature Engineering', 'Data Preprocessing', 'Model Evaluation', 'Cross-validation'],
    github: 'https://github.com/2200031371cseh-glitch',
  },
  {
    id: 3,
    title: 'Credit Card Fraud Detection',
    desc: 'Developed a robust fraud detection system using classification models, with special handling for imbalanced datasets using SMOTE and ensemble techniques.',
    tags: ['Python', 'Machine Learning', 'Scikit-Learn', 'Imbalanced-Learn'],
    icon: FiShield,
    color: 'text-green-400',
    bg: 'bg-green-500/10',
    border: 'border-green-500/20',
    accent: '#22c55e',
    highlights: ['Fraud Detection', 'Class Imbalance', 'Ensemble Models', 'Precision-Recall'],
    github: 'https://github.com/2200031371cseh-glitch',
  },
  {
    id: 4,
    title: 'Titanic Survival Prediction',
    desc: 'Classic classification problem — cleaned and engineered features from the Titanic dataset, then applied logistic regression and random forest models for survival prediction.',
    tags: ['Python', 'Pandas', 'Scikit-Learn', 'Seaborn'],
    icon: FiAnchor,
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
    accent: '#3b82f6',
    highlights: ['Data Cleaning', 'Feature Engineering', 'Classification', 'Model Tuning'],
    github: 'https://github.com/2200031371cseh-glitch',
  },
  {
    id: 5,
    title: 'Sales Forecasting',
    desc: 'Built a time-series forecasting model to predict future sales. Performed trend and seasonality analysis to generate actionable business insights for inventory and planning.',
    tags: ['Python', 'Machine Learning', 'Time Series', 'Prophet'],
    icon: FiTrendingUp,
    color: 'text-yellow-400',
    bg: 'bg-yellow-500/10',
    border: 'border-yellow-500/20',
    accent: '#eab308',
    highlights: ['Time Series', 'Trend Analysis', 'Forecasting', 'Business Insights'],
    github: 'https://github.com/2200031371cseh-glitch',
  },
  {
    id: 6,
    title: 'Social Media Analytics Dashboard',
    desc: 'Designed an interactive Power BI dashboard for social media KPI tracking, engagement metrics, and audience insights, powered by SQL data pipelines.',
    tags: ['Power BI', 'SQL', 'DAX', 'Data Visualization'],
    icon: FiPieChart,
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
    border: 'border-cyan-500/20',
    accent: '#22d3ee',
    highlights: ['Dashboard Design', 'KPI Tracking', 'DAX Measures', 'SQL Pipeline'],
    github: 'https://github.com/2200031371cseh-glitch',
  },
];

function ProjectCard({ project, index, inView }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`glass rounded-2xl overflow-hidden border card-glow ${project.border} flex flex-col group`}
    >
      {/* Top bar */}
      <div
        className="h-1 w-full transition-all duration-300"
        style={{ background: `linear-gradient(90deg, ${project.accent}80, ${project.accent}30)` }}
      />

      <div className="p-6 flex flex-col flex-1">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className={`w-10 h-10 rounded-xl ${project.bg} flex items-center justify-center`}>
            <project.icon className={`${project.color}`} size={18} />
          </div>
          <div className="flex items-center gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-accent-400 transition-colors"
              title="View on GitHub"
            >
              <FiGithub size={16} />
            </a>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-accent-400 transition-colors"
              title="Live Demo"
            >
              <FiExternalLink size={16} />
            </a>
          </div>
        </div>

        {/* Title & desc */}
        <h3 className="text-white font-bold text-base mb-2 leading-snug group-hover:text-accent-300 transition-colors">
          {project.title}
        </h3>
        <p className="text-slate-400 text-sm leading-relaxed flex-1 mb-4">{project.desc}</p>

        {/* Highlights */}
        <div className="grid grid-cols-2 gap-1.5 mb-4">
          {project.highlights.map((h) => (
            <div key={h} className="flex items-center gap-1.5">
              <div
                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                style={{ background: project.accent }}
              />
              <span className="text-xs text-slate-500">{h}</span>
            </div>
          ))}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
          {project.tags.map((t) => (
            <span key={t} className="tag text-xs">{t}</span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="projects" className="py-24 bg-navy-800 relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-violet-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-2 mb-3">
            <FiFolder className="text-accent-400" />
            <span className="text-accent-400 font-mono text-sm tracking-widest uppercase">Projects</span>
          </div>
          <h2 className="section-title text-white">
            Featured <span className="text-gradient-blue">Work</span>
          </h2>
          <div className="section-divider mt-4" />
          <p className="text-slate-400 mt-4 max-w-xl mx-auto text-sm leading-relaxed">
            A selection of data analytics and machine learning projects built with real-world datasets.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} inView={inView} />
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7 }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/2200031371cseh-glitch"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            <FiGithub size={16} />
            View All Projects on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
