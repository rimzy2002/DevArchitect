export interface Skill {
  id: string;
  name: string;
  category: 'frontend' | 'backend' | 'architecture' | 'tools';
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
}

export async function getSkills(): Promise<Skill[]> {
  await new Promise(resolve => setTimeout(resolve, 200));
  return [
    { id: '1',  name: 'React 19',        category: 'frontend',     level: 'expert'       },
    { id: '2',  name: 'Next.js',          category: 'frontend',     level: 'expert'       },
    { id: '3',  name: 'TypeScript',       category: 'frontend',     level: 'advanced'     },
    { id: '4',  name: 'Tailwind CSS',     category: 'frontend',     level: 'advanced'     },
    { id: '5',  name: 'Node.js',          category: 'backend',      level: 'intermediate' },
    { id: '6',  name: 'PostgreSQL',       category: 'backend',      level: 'intermediate' },
    { id: '7',  name: 'System Design',    category: 'architecture', level: 'advanced'     },
    { id: '8',  name: 'Microservices',    category: 'architecture', level: 'intermediate' },
    { id: '9',  name: 'Feature-Sliced Design', category: 'architecture', level: 'expert' },
    { id: '10', name: 'Git & CI/CD',      category: 'tools',        level: 'expert'       },
    { id: '11', name: 'Docker',           category: 'tools',        level: 'intermediate' },
    { id: '12', name: 'AWS / Cloud',      category: 'tools',        level: 'intermediate' },
  ];
}
