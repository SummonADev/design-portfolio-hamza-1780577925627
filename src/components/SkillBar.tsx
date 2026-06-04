import { useInView } from '@/hooks/useInView';
import type { Skill } from '@/types';

interface SkillBarProps {
  skill: Skill;
  index: number;
}

export default function SkillBar({ skill, index }: SkillBarProps) {
  const [ref, isInView] = useInView<HTMLDivElement>(0.1);

  return (
    <div
      ref={ref}
      className="transition-all duration-500 ease-out"
      style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? 'translateX(0)' : 'translateX(-20px)',
        transitionDelay: `${index * 50}ms`,
      }}
    >
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-slate-200">{skill.name}</span>
        <span className="text-xs text-primary-light font-mono">{skill.level}%</span>
      </div>
      <div className="h-2 bg-surface-light rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-primary to-primary-light rounded-full transition-all duration-1000 ease-out"
          style={{ width: isInView ? `${skill.level}%` : '0%' }}
        />
      </div>
    </div>
  );
}
