import { Skill } from '../api/getSkills';
import { cn } from '@/lib/utils';

interface SkillBadgeProps {
  skill: Skill;
  index?: number;
}

const levelConfig = {
  beginner:     { label: 'Beginner',     pct: 25, color: 'var(--text-tertiary)' },
  intermediate: { label: 'Intermediate', pct: 50, color: '#60a5fa' },
  advanced:     { label: 'Advanced',     pct: 75, color: 'var(--accent-secondary)' },
  expert:       { label: 'Expert',       pct: 100, color: 'var(--success)' },
};

const categoryConfig = {
  frontend:     { color: 'rgba(124, 106, 247, 0.12)', border: 'rgba(124, 106, 247, 0.25)', text: 'var(--accent-secondary)' },
  backend:      { color: 'rgba(74, 222, 128, 0.10)',  border: 'rgba(74, 222, 128, 0.25)',  text: 'var(--success)' },
  architecture: { color: 'rgba(96, 165, 250, 0.10)',  border: 'rgba(96, 165, 250, 0.25)',  text: '#60a5fa' },
  tools:        { color: 'rgba(255, 255, 255, 0.06)', border: 'rgba(255, 255, 255, 0.14)', text: 'var(--text-secondary)' },
};

export function SkillBadge({ skill, index = 0 }: SkillBadgeProps) {
  const level = levelConfig[skill.level];
  const cat   = categoryConfig[skill.category];

  return (
    <div
      role="listitem"
      className={cn(
        'group flex flex-col gap-3 p-4 rounded-[12px] border transition-all duration-200 animate-fade-in-up',
        'hover:shadow-[0_0_20px_rgba(124,106,247,0.08)] cursor-default',
      )}
      style={{
        backgroundColor: cat.color,
        borderColor: cat.border,
        animationDelay: `${index * 60}ms`,
      }}
    >
      {/* Header row */}
      <div className="flex items-center justify-between gap-2">
        <span
          className="text-sm font-semibold tracking-tight"
          style={{ color: cat.text }}
        >
          {skill.name}
        </span>
        <span
          className="text-[10px] font-medium uppercase tracking-wider px-2 py-0.5 rounded-full border"
          style={{
            color: level.color,
            borderColor: level.color,
            background: `${level.color}18`,
          }}
        >
          {level.label}
        </span>
      </div>

      {/* Progress bar */}
      <div
        className="skill-bar"
        role="progressbar"
        aria-valuenow={level.pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${skill.name} proficiency: ${level.label}`}
      >
        <div
          className="skill-bar-fill"
          style={{
            width: `${level.pct}%`,
            background: `linear-gradient(90deg, ${cat.text}99, ${level.color})`,
          }}
        />
      </div>
    </div>
  );
}
