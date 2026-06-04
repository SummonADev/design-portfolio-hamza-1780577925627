import { Briefcase } from 'lucide-react';
import type { Experience } from '@/types';
import AnimatedSection from '@/components/AnimatedSection';

interface ExperienceCardProps {
  experience: Experience;
  index: number;
}

export default function ExperienceCard({ experience, index }: ExperienceCardProps) {
  return (
    <AnimatedSection delay={index * 150}>
      <div className="relative pl-8 pb-10 last:pb-0">
        <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-primary to-transparent" />
        <div className="absolute left-[-6px] top-1 w-[13px] h-[13px] rounded-full bg-primary border-2 border-bg shadow-lg shadow-primary/50" />
        <div className="bg-surface/40 rounded-xl p-6 border border-white/5 hover:border-primary/20 transition-all duration-300">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <Briefcase size={18} className="text-primary" />
            <h3 className="text-lg font-semibold text-white">{experience.role}</h3>
          </div>
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="text-primary-light font-medium text-sm">{experience.company}</span>
            <span className="text-slate-500 text-sm">•</span>
            <span className="text-slate-400 text-sm">{experience.period}</span>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed mb-4">{experience.description}</p>
          <div className="flex flex-wrap gap-2">
            {experience.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2 py-1 text-xs rounded bg-surface-light text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
