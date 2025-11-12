// Mock data for the learning platform

export const mockCourses = [
  {
    id: 'js-fundamentals',
    title: 'JavaScript Fundamentals',
    description: 'Pelajari dasar-dasar JavaScript dari nol hingga mahir',
    difficulty: 'easy',
    duration: '8 minggu',
    lessons: 24,
    enrolled: 1234,
    rating: 4.8,
    thumbnail: '/placeholder-js.jpg',
    topics: ['variables', 'functions', 'arrays', 'objects', 'async', 'dom'],
  },
  {
    id: 'react-mastery',
    title: 'React Mastery',
    description: 'Kuasai React dan bangun aplikasi web modern',
    difficulty: 'medium',
    duration: '10 minggu',
    lessons: 32,
    enrolled: 892,
    rating: 4.9,
    thumbnail: '/placeholder-react.jpg',
    topics: ['components', 'hooks', 'state', 'routing', 'context', 'performance'],
  },
  {
    id: 'typescript-pro',
    title: 'TypeScript Professional',
    description: 'Tingkatkan kualitas kode dengan TypeScript',
    difficulty: 'medium',
    duration: '6 minggu',
    lessons: 18,
    enrolled: 567,
    rating: 4.7,
    thumbnail: '/placeholder-ts.jpg',
    topics: ['types', 'interfaces', 'generics', 'decorators', 'advanced'],
  },
  {
    id: 'nextjs-fullstack',
    title: 'Next.js Full-Stack',
    description: 'Bangun aplikasi full-stack dengan Next.js 14',
    difficulty: 'hard',
    duration: '12 minggu',
    lessons: 40,
    enrolled: 423,
    rating: 4.9,
    thumbnail: '/placeholder-next.jpg',
    topics: ['app-router', 'server-components', 'api-routes', 'deployment'],
  },
  {
    id: 'css-advanced',
    title: 'Advanced CSS & Tailwind',
    description: 'Desain UI yang indah dengan CSS modern',
    difficulty: 'medium',
    duration: '5 minggu',
    lessons: 15,
    enrolled: 789,
    rating: 4.6,
    thumbnail: '/placeholder-css.jpg',
    topics: ['flexbox', 'grid', 'animations', 'tailwind', 'responsive'],
  },
  {
    id: 'node-backend',
    title: 'Node.js Backend Development',
    description: 'Bangun REST API dan backend yang scalable',
    difficulty: 'medium',
    duration: '9 minggu',
    lessons: 28,
    enrolled: 654,
    rating: 4.7,
    thumbnail: '/placeholder-node.jpg',
    topics: ['express', 'database', 'auth', 'security', 'deployment'],
  },
];

export const mockLessons = {
  'js-fundamentals': [
    { id: 'js-1', title: 'Pengenalan JavaScript', type: 'video', duration: 15, completed: true },
    { id: 'js-2', title: 'Variables dan Data Types', type: 'article', duration: 20, completed: true },
    { id: 'js-3', title: 'Functions dan Scope', type: 'video', duration: 25, completed: false },
    { id: 'js-4', title: 'Arrays dan Objects', type: 'exercise', duration: 30, completed: false },
  ],
  'react-mastery': [
    { id: 'react-1', title: 'React Basics', type: 'video', duration: 20, completed: false },
    { id: 'react-2', title: 'Components dan Props', type: 'article', duration: 25, completed: false },
    { id: 'react-3', title: 'State dan Hooks', type: 'video', duration: 30, completed: false },
  ],
};

export const mockBadges = [
  { id: 'badge-1', name: 'First Step', icon: '🎯', description: 'Selesaikan pelajaran pertama', earnedAt: '2025-11-01' },
  { id: 'badge-2', name: 'Week Warrior', icon: '🔥', description: 'Belajar 7 hari berturut-turut', earnedAt: '2025-11-05' },
  { id: 'badge-3', name: 'Quiz Master', icon: '🏆', description: 'Skor sempurna di 5 quiz', earnedAt: '2025-11-08' },
  { id: 'badge-4', name: 'Early Bird', icon: '🌅', description: 'Belajar sebelum jam 7 pagi', earnedAt: null },
  { id: 'badge-5', name: 'Night Owl', icon: '🦉', description: 'Belajar setelah jam 10 malam', earnedAt: null },
];

export const mockQuizQuestions = [
  {
    id: 'q1',
    text: 'Apa output dari: console.log(typeof null)?',
    choices: [
      { id: 'a', text: 'null' },
      { id: 'b', text: 'object' },
      { id: 'c', text: 'undefined' },
      { id: 'd', text: 'number' },
    ],
    correctChoiceId: 'b',
    timeLimitSec: 30,
  },
  {
    id: 'q2',
    text: 'Manakah cara yang benar untuk mendeklarasikan array di JavaScript?',
    choices: [
      { id: 'a', text: 'let arr = []' },
      { id: 'b', text: 'let arr = new Array()' },
      { id: 'c', text: 'let arr = Array()' },
      { id: 'd', text: 'Semua benar' },
    ],
    correctChoiceId: 'd',
    timeLimitSec: 30,
  },
  {
    id: 'q3',
    text: 'Apa perbedaan antara == dan === di JavaScript?',
    choices: [
      { id: 'a', text: '== membandingkan nilai, === membandingkan nilai dan tipe' },
      { id: 'b', text: 'Tidak ada perbedaan' },
      { id: 'c', text: '=== lebih cepat dari ==' },
      { id: 'd', text: '== untuk angka, === untuk string' },
    ],
    correctChoiceId: 'a',
    timeLimitSec: 45,
  },
];

export const mockLeaderboard = [
  { rank: 1, userId: 'user_1', name: 'Ahmad Rizki', score: 2850, streak: 15, avatarUrl: null },
  { rank: 2, userId: 'user_2', name: 'Siti Nurhaliza', score: 2720, streak: 12, avatarUrl: null },
  { rank: 3, userId: 'user_3', name: 'Budi Santoso', score: 2650, streak: 10, avatarUrl: null },
  { rank: 4, userId: 'user_4', name: 'Dewi Lestari', score: 2480, streak: 8, avatarUrl: null },
  { rank: 5, userId: 'user_5', name: 'Eko Prasetyo', score: 2350, streak: 7, avatarUrl: null },
  { rank: 6, userId: 'user_6', name: 'Fitri Handayani', score: 2200, streak: 6, avatarUrl: null },
  { rank: 7, userId: 'user_7', name: 'Gunawan Wijaya', score: 2100, streak: 5, avatarUrl: null },
  { rank: 8, userId: 'user_8', name: 'Hana Permata', score: 1950, streak: 4, avatarUrl: null },
  { rank: 9, userId: 'user_9', name: 'Irfan Hakim', score: 1850, streak: 3, avatarUrl: null },
  { rank: 10, userId: 'user_10', name: 'Joko Widodo', score: 1750, streak: 2, avatarUrl: null },
];
