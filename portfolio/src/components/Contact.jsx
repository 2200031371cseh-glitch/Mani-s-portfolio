import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import {
  FiMail, FiLinkedin, FiGithub, FiSend,
  FiUser, FiMessageSquare, FiCheckCircle
} from 'react-icons/fi';

const contactInfo = [
  {
    icon: FiMail,
    label: 'Email',
    value: 'saimanikantakakumanu@gmail.com',
    href: 'mailto:saimanikantakakumanu@gmail.com',
    color: 'text-accent-400',
    bg: 'bg-accent-500/10',
  },
  {
    icon: FiLinkedin,
    label: 'LinkedIn',
    value: 'kakumanu-sai-manikanta',
    href: 'https://www.linkedin.com/in/kakumanu-sai-manikanta-89893928a/',
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
  },
  {
    icon: FiGithub,
    label: 'GitHub',
    value: '2200031371cseh-glitch',
    href: 'https://github.com/2200031371cseh-glitch',
    color: 'text-slate-300',
    bg: 'bg-white/5',
  },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate submission — replace with your own form handler (Formspree, EmailJS, etc.)
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 bg-navy-800 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-80 h-80 bg-accent-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-violet-500/5 rounded-full blur-3xl" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-2 mb-3">
            <FiMail className="text-accent-400" />
            <span className="text-accent-400 font-mono text-sm tracking-widest uppercase">Contact</span>
          </div>
          <h2 className="section-title text-white">
            Let's <span className="text-gradient-blue">Connect</span>
          </h2>
          <div className="section-divider mt-4" />
          <p className="text-slate-400 mt-4 max-w-lg mx-auto text-sm leading-relaxed">
            Open to Data Analyst, Business Analyst, MIS Analyst, and Data Science opportunities.
            Let's talk!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left: Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="space-y-5"
          >
            <h3 className="text-white font-semibold text-lg mb-6">Get in Touch</h3>
            {contactInfo.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.label !== 'Email' ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="flex items-center gap-4 glass rounded-xl p-4 border border-white/5 card-glow group"
              >
                <div className={`w-10 h-10 rounded-lg ${c.bg} flex items-center justify-center flex-shrink-0`}>
                  <c.icon className={c.color} size={18} />
                </div>
                <div>
                  <div className="text-slate-500 text-xs font-mono mb-0.5">{c.label}</div>
                  <div className="text-slate-300 text-sm group-hover:text-accent-300 transition-colors font-medium break-all">
                    {c.value}
                  </div>
                </div>
              </a>
            ))}

            {/* Availability badge */}
            <div className="glass rounded-xl p-4 border border-green-500/20 flex items-center gap-3 mt-4">
              <div className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse flex-shrink-0" />
              <div>
                <div className="text-green-400 font-semibold text-sm">Available for Opportunities</div>
                <div className="text-slate-400 text-xs mt-0.5">
                  Open to full-time roles & internships from 2026
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="glass rounded-2xl p-7 border border-white/5"
          >
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center gap-4 py-10">
                <FiCheckCircle className="text-green-400" size={40} />
                <h4 className="text-white font-bold text-lg">Message Sent!</h4>
                <p className="text-slate-400 text-sm">
                  Thanks for reaching out. I'll get back to you soon.
                </p>
                <button
                  className="btn-outline text-sm mt-2"
                  onClick={() => { setSubmitted(false); setForm({ name: '', email: '', message: '' }); }}
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="text-white font-semibold text-base mb-1">Send a Message</h3>

                {/* Name */}
                <div>
                  <label className="text-slate-400 text-xs font-mono mb-1.5 block">Your Name</label>
                  <div className="relative">
                    <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Recruiter Name"
                      className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-accent-500/50 focus:ring-1 focus:ring-accent-500/20 transition-all"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="text-slate-400 text-xs font-mono mb-1.5 block">Email Address</label>
                  <div className="relative">
                    <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@company.com"
                      className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-accent-500/50 focus:ring-1 focus:ring-accent-500/20 transition-all"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="text-slate-400 text-xs font-mono mb-1.5 block">Message</label>
                  <div className="relative">
                    <FiMessageSquare className="absolute left-3 top-3 text-slate-500" size={14} />
                    <textarea
                      name="message"
                      required
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Hi Manikanta, we have an opportunity…"
                      rows={5}
                      className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-accent-500/50 focus:ring-1 focus:ring-accent-500/20 transition-all resize-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.37 0 0 5.37 0 12h4z" />
                      </svg>
                      Sending…
                    </span>
                  ) : (
                    <>
                      <FiSend size={15} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
