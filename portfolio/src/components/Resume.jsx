import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  FiDownload, FiEye, FiFileText, FiCheckCircle
} from 'react-icons/fi';

const resumeHighlights = [
  'Data Analytics & Visualization',
  'SQL & Database Management',
  'Python (Pandas, NumPy, Matplotlib)',
  'Power BI & Tableau Dashboards',
  'Machine Learning Models',
  'Exploratory Data Analysis (EDA)',
  'Statistical Analysis',
  'Business Intelligence',
];

export default function Resume() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="resume" className="py-24 bg-navy-900 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-accent-500/4 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-2 mb-3">
            <FiFileText className="text-accent-400" />
            <span className="text-accent-400 font-mono text-sm tracking-widest uppercase">Resume</span>
          </div>
          <h2 className="section-title text-white">
            Download My <span className="text-gradient-blue">Resume</span>
          </h2>
          <div className="section-divider mt-4" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass rounded-2xl overflow-hidden border border-accent-500/20"
        >
          <div className="h-1 bg-gradient-to-r from-accent-600 to-cyan-400" />
          <div className="p-8 sm:p-10">
            <div className="flex flex-col sm:flex-row items-center gap-8">
              {/* Icon */}
              <div className="w-24 h-28 rounded-xl bg-accent-500/10 border border-accent-500/20 flex flex-col items-center justify-center gap-2 flex-shrink-0">
                <FiFileText className="text-accent-400" size={30} />
                <span className="text-accent-400 font-mono text-xs font-bold">PDF</span>
              </div>

              {/* Details */}
              <div className="flex-1 text-center sm:text-left">
                <h3 className="text-white font-bold text-xl mb-1">
                  Kakumanu Sai Manikanta — Resume
                </h3>
                <p className="text-slate-400 text-sm mb-5">
                  Data Analyst | SQL · Python · Power BI · Tableau · Machine Learning
                </p>

                <div className="grid grid-cols-2 gap-2 mb-6">
                  {resumeHighlights.map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <FiCheckCircle className="text-accent-400 flex-shrink-0" size={13} />
                      <span className="text-slate-400 text-xs">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3 justify-center sm:justify-start">
                  <a
                    href="/resume.pdf"
                    download="Kakumanu_Sai_Manikanta_Resume.pdf"
                    className="btn-primary"
                  >
                    <FiDownload size={16} />
                    Download Resume
                  </a>
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline"
                  >
                    <FiEye size={16} />
                    View Online
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7 }}
          className="text-center text-slate-500 text-xs mt-6"
        >
          Replace <span className="font-mono text-slate-400">/public/resume.pdf</span> with your actual resume file before deploying.
        </motion.p>
      </div>
    </section>
  );
}
