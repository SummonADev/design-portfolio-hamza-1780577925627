import { useState } from 'react';
import SectionHeading from '@/components/SectionHeading';
import SkillBar from '@/components/SkillBar';
import { skills } from '@/lib/data';

const categories = ['All', 'Frontend', 'Backend', 'DevOps', 'Design'];

export default function SkillsSection() {
  const [active, setActive] = useState('All');

  const filteredSkills = active === 'All' ? skills : skills.filter((s) => s.category === active);

  return (
    <section id="skills" className="py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Skills & Expertise" subtitle="Technologies I work with on a daily basis" />

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                active === cat
                  ? 'bg-primary text-white shadow-lg shadow-primary/25'
                  : 'bg-surface/50 text-slate-300 hover:bg-surface border border-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-x-12 gap-y-6">
          {filteredSkills.map((skill, i) => (
            <SkillBar key={skill.name} skill={skill} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
