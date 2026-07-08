export type Project = {
  slug: string;
  name: string;
  fileName: string;
  description: string;
  tech: string[];
  features: string[];
  challenge: string;
  learning: string;
  github: string;
  live?: string;
  icon: 'voice' | 'weather' | 'leetcode' | 'hotel' | 'tictactoe';
};

export const projects: Project[] = [
  {
    slug: 'weatherly',
    name: 'Weatherly',
    fileName: 'weatherly.js',
    description:
      'A responsive weather dashboard that fetches live conditions from a public REST API and presents them through a clean, glanceable interface.',
    tech: ['HTML', 'CSS', 'JavaScript', 'REST API'],
    features: [
      'Real-time weather lookup by city with async/await data fetching',
      'Dynamic UI that updates icons and colors based on conditions',
      'Fully responsive layout for mobile and desktop',
    ],
    challenge:
      'Handling inconsistent API responses and network failures without breaking the UI — cities with partial data, rate limits, and slow connections all needed graceful fallbacks.',
    learning:
      'Got comfortable with async/await error handling and designing UI states (loading, empty, error) as first-class citizens, not afterthoughts.',
    github: 'https://github.com/SharadSharma10/Weather-Application',
    icon: 'weather',
  },
  {
    slug: 'voice-assistant',
    name: 'Voice Assistant',
    fileName: 'voiceAssistant.js',
    description:
      'A browser-based voice assistant using the Web Speech API for real-time speech recognition and synthesis, capable of opening sites and running contextual browser actions.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Web Speech API'],
    features: [
      'Real-time speech-to-text using the Web Speech API',
      'Voice-triggered navigation to websites and browser actions',
      'Spoken feedback via speech synthesis for a two-way interaction',
    ],
    challenge:
      'The Web Speech API behaves inconsistently across browsers, and parsing free-form spoken commands into reliable actions took real trial and error.',
    learning:
      'Learned to design command-matching logic that tolerates natural, imperfect speech instead of expecting exact phrasing.',
    github: 'https://github.com/SharadSharma10/Voice-Assistant',
    icon: 'voice',
  },
  {
    slug: 'leetmetrics',
    name: 'LeetMetrics',
    fileName: 'leetMetrics.js',
    description:
      'A data visualization tool that fetches LeetCode statistics via REST API and displays difficulty-wise problem-solving metrics through an interactive interface.',
    tech: ['HTML', 'CSS', 'JavaScript', 'REST API', 'Data Viz'],
    features: [
      'Fetches live LeetCode profile stats by username',
      'Breaks down solved problems by Easy / Medium / Hard',
      'Interactive charts for quick visual comparison',
    ],
    challenge:
      'Structuring raw API data into meaningful visual proportions, so the chart tells a story at a glance instead of just listing numbers.',
    learning:
      'Practiced turning JSON data into visual hierarchy — deciding what deserves size, color, and position on screen.',
    github: 'https://github.com/SharadSharma10/LeetMetrics',
    icon: 'leetcode',
  },
  {
    slug: 'hotel-management-system',
    name: 'Hotel Management System',
    fileName: 'hotel_management.py',
    description:
      'A modular hotel management system covering customer registration, room booking, check-in/check-out, and billing with structured file-based storage.',
    tech: ['Python', 'File I/O', 'OOP'],
    features: [
      'Customer registration and room booking workflows',
      'Check-in / check-out tracking',
      'Automated billing calculation',
      'Persistent file-based data storage',
    ],
    challenge:
      'Keeping the data model consistent across bookings, billing, and check-out without a real database — every read/write had to stay in sync.',
    learning:
      'Built a real appreciation for why databases exist, by feeling the friction of not having one.',
    github: 'https://github.com/SharadSharma10/HOTEL-MANAGEMENT-SYSTEM',
    icon: 'hotel',
  },
  {
    slug: 'tic-tac-toe',
    name: 'Tic Tac Toe',
    fileName: 'tic_tac_toe.py',
    description:
      'A desktop GUI game built with Python and Tkinter — classic two-player Tic Tac Toe with a clean, click-driven interface.',
    tech: ['Python', 'Tkinter', 'GUI'],
    features: [
      'Interactive grid-based GUI built with Tkinter',
      'Turn-based two-player logic with win/draw detection',
      'Instant restart for another round',
    ],
    challenge:
      'Managing game state cleanly inside an event-driven GUI loop, where every click has to update the board, check for a winner, and re-render without lag.',
    learning:
      'First real hands-on experience with GUI programming outside the browser — thinking in widgets, events, and callbacks instead of the DOM.',
    github: 'https://github.com/SharadSharma10/TIC_TAC_TOE',
    icon: 'tictactoe',
  },
];
