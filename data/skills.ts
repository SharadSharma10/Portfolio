export type SkillGroup = {
  key: string;
  label: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    key: 'Languages',
    label: 'Languages',
    items: ['Python', 'JavaScript', 'C++', 'C', 'SQL'],
  },
  {
    key: 'Frontend',
    label: 'Frontend',
    items: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    key: 'Backend',
    label: 'Backend',
    items: ['Node.js', 'REST APIs'],
  },
  {
    key: 'Databases',
    label: 'Databases',
    items: ['MySQL', 'MongoDB'],
  },
  {
    key: 'Concepts',
    label: 'Concepts',
    items: ['DSA', 'OOP', 'DBMS', 'Git & GitHub'],
  },
  {
    key: 'CurrentlyLearning',
    label: 'CurrentlyLearning',
    items: ['Next.js', 'TypeScript', 'AI/ML fundamentals'],
  },
];
