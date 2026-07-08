export const profile = {
  name: 'Sharad Sharma',
  title: 'Web Developer',
  subtitle: 'BTech CS (AI & ML) · AKTU',
  location: 'Ghaziabad, Uttar Pradesh, India',
  email: 'sharadsharma560@gmail.com',
  phone: '+91 8126721164',
  languages: ['English', 'Hindi'],
  availability: 'Actively seeking a Web Developer Internship',
  resumeUrl: '/resume.pdf',
  heroLine:
    'I turn ideas into interfaces — clean, responsive, and built to actually ship.',
  bioShort:
    "I'm a CS (AI & ML) undergrad who taught himself to build for the web because reading about it wasn't enough — I wanted to see things work. Somewhere between a voice assistant that listens and a weather app that talks back, I found the part of engineering I actually love: making software that feels obvious to use.",
  bioLong: [
    "I'm Sharad — a third-year Computer Science student at AKTU, specializing in AI & ML, but spending most of my free time a few layers up the stack: in the browser, with React, JavaScript, and whatever REST API I've decided to wrestle with that week.",
    "My path here wasn't linear. I started with HTML and CSS the way most people do — curious, and slightly stubborn about getting a `div` to sit where I wanted. That stubbornness turned into a habit of finishing things: a voice assistant that opens websites on command, a weather dashboard that pulls live data and actually looks like something you'd want to check every morning, a tool that turns raw LeetCode stats into something readable.",
    "I care about the details recruiters actually look for — code that reads clearly, interfaces that respond instantly, and products that work the same whether you're on a laptop or a cracked-screen phone on 3G. I'm currently looking for a Web Developer Internship where I can trade my self-taught instincts for real feedback loops, and get better, faster.",
  ],
  socials: [
    { label: 'GitHub', href: 'https://github.com/SharadSharma10', key: 'github' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/sharad-sharma01', key: 'linkedin' },
    { label: 'HackerRank', href: 'https://www.hackerrank.com/profile/sharadsharma560', key: 'hackerrank' },
    { label: 'Email', href: 'mailto:sharadsharma560@gmail.com', key: 'email' },
  ],
} as const;

export const stats = [
  { value: '5', label: 'Projects shipped' },
  { value: '8.4', label: 'CGPA' },
  { value: '3+', label: 'Languages & frameworks' },
  { value: '100%', label: 'Self-driven' },
] as const;
