import { Code2, Palette, Zap, Coffee } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import AnimatedSection from '@/components/AnimatedSection';

const highlights = [
  { icon: Code2, label: 'Clean Code', desc: 'Writing maintainable, scalable code' },
  { icon: Palette, label: 'UI/UX Design', desc: 'Creating beautiful interfaces' },
  { icon: Zap, label: 'Performance', desc: 'Optimizing for speed & efficiency' },
  { icon: Coffee, label: '5+ Years', desc: 'Professional experience' },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-bg-light/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="About Me" subtitle="A little bit about who I am and what I do" />

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection>
            <div className="space-y-6">
              <p className="text-slate-300 leading-relaxed">
                I'm a passionate full-stack developer with over 5 years of experience building web applications
                that users love. I specialize in React, TypeScript, and modern CSS — creating interfaces that are
                both beautiful and performant.
              </p>
              <p className="text-slate-300 leading-relaxed">
                When I'm not coding, you'll find me exploring new technologies, contributing to open-source
                projects, or sharing knowledge through technical blog posts and community talks.
              </p>
              <p className="text-slate-300 leading-relaxed">
                I believe in the power of well-crafted software to solve real problems and improve people's lives.
                Every project I take on is an opportunity to push my skills further and deliver exceptional results.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-2 gap-4">
            {highlights.map((item, i) => (
              <AnimatedSection key={item.label} delay={i * 100}>
                <div className="bg-surface/50 rounded-2xl p-6 border border-white/5 hover:border-primary/20 transition-all duration-300 group text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-4 group-hover:scale-110 transition-transform">
                    <item.icon size={24} />
                  </div>
                  <h3 className="text-white font-semibold mb-1">{item.label}</h3>
                  <p className="text-slate-400 text-sm">{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
