import { ArrowDown, MapPin, Mail } from 'lucide-react';

export default function HeroSection() {
  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary-light text-sm">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Available for hire
          </div>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
          Hi, I'm{' '}
          <span className="bg-gradient-to-r from-primary via-primary-light to-accent bg-clip-text text-transparent">
            Alex Chen
          </span>
        </h1>

        <p className="text-xl sm:text-2xl text-slate-300 mb-4 font-light">
          Full Stack Developer & UI/UX Enthusiast
        </p>

        <p className="text-slate-400 max-w-2xl mx-auto mb-8 leading-relaxed">
          I craft beautiful, performant web experiences with modern technologies.
          Passionate about clean code, thoughtful design, and pushing the boundaries of what's possible on the web.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mb-10 text-sm text-slate-400">
          <span className="flex items-center gap-1">
            <MapPin size={14} className="text-primary" /> San Francisco, CA
          </span>
          <span className="flex items-center gap-1">
            <Mail size={14} className="text-primary" /> alex@example.com
          </span>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={scrollToProjects}
            className="px-8 py-3 bg-primary hover:bg-primary-dark text-white font-medium rounded-xl transition-all duration-300 shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5"
          >
            View My Work
          </button>
          <button
            onClick={scrollToContact}
            className="px-8 py-3 border border-white/20 hover:border-primary/50 text-white font-medium rounded-xl transition-all duration-300 hover:bg-white/5 hover:-translate-y-0.5"
          >
            Get in Touch
          </button>
        </div>

        <button
          onClick={scrollToProjects}
          className="mt-16 inline-flex items-center justify-center animate-bounce text-slate-500 hover:text-primary transition-colors"
          aria-label="Scroll down"
        >
          <ArrowDown size={24} />
        </button>
      </div>
    </section>
  );
}
