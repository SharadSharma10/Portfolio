export type JourneyEntry = {
  period: string;
  title: string;
  place: string;
  description: string;
  tag: 'education' | 'milestone';
};

export const journey: JourneyEntry[] = [
  {
    period: '2023 — Present',
    title: 'BTech, Computer Science (AI & ML)',
    place: 'AKTU · CGPA 8.4',
    description:
      'Specializing in AI & ML while building a parallel, self-taught track in web development — React, JavaScript, and REST APIs learned outside the syllabus, by shipping projects.',
    tag: 'education',
  },
  {
    period: '2023',
    title: 'Class 12th, CBSE',
    place: 'L.N.P.S.',
    description: 'Completed senior secondary education under the CBSE board.',
    tag: 'education',
  },
  {
    period: '2021',
    title: 'Class 10th, CBSE',
    place: 'L.N.P.S.',
    description: 'Completed secondary education under the CBSE board.',
    tag: 'education',
  },
];
