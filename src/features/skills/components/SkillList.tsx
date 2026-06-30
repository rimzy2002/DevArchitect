import { getSkills } from '../api/getSkills';
import { SkillBadge } from './SkillBadge';
import { Skill } from '../api/getSkills';

const CATEGORY_META: Record<Skill['category'], { label: string; description: string }> = {
  frontend:     { label: 'Frontend',     description: 'UI & Web Platform' },
  backend:      { label: 'Backend',      description: 'APIs & Databases'  },
  architecture: { label: 'Architecture', description: 'Design & Systems'  },
  tools:        { label: 'Tools',        description: 'DevOps & Tooling'  },
};

export async function SkillList() {
  const skills = await getSkills();

  const grouped = Object.entries(CATEGORY_META).map(([cat, meta]) => ({
    category: cat as Skill['category'],
    meta,
    skills: skills.filter(s => s.category === cat),
  }));

  return (
    <section id="skills" aria-labelledby="skills-heading" className="section-container">
      <div className="mb-12 text-center">
        <div
          className="inline-flex items-center gap-2 px-3 py-1 mb-5 rounded-full text-xs font-semibold
                     border border-[rgba(124,106,247,0.30)] bg-[var(--accent-glow)] text-[var(--accent-secondary)]"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-secondary)] opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[var(--accent-primary)]" />
          </span>
          Technical Expertise
        </div>
        <h2 id="skills-heading" className="text-4xl font-extrabold tracking-tight mb-4">
          Skills &amp; Technologies
        </h2>
        <p className="text-[var(--text-secondary)] max-w-xl mx-auto text-base leading-relaxed">
          A curated stack of technologies I use to build production-grade, scalable applications.
        </p>
      </div>

      {/* Bento Grid by Category */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        {grouped.map(({ category, meta, skills: catSkills }) => (
          <div
            key={category}
            className="glass-card rounded-[16px] p-6 flex flex-col gap-5"
          >
            {/* Category header */}
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-sm font-bold text-[var(--text-primary)] tracking-tight">
                  {meta.label}
                </h3>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">{meta.description}</p>
              </div>
              <span className="text-xs text-[var(--text-muted)] font-medium tabular-nums">
                {catSkills.length} skills
              </span>
            </div>

            {/* Skills within category */}
            <div role="list" className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {catSkills.map((skill, i) => (
                <SkillBadge key={skill.id} skill={skill} index={i} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
