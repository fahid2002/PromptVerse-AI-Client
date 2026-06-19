export const aiTools = ['ChatGPT', 'Gemini', 'Claude', 'Midjourney', 'DALL·E', 'Stable Diffusion'];

export const categories = [
  'Writing',
  'Marketing',
  'Coding',
  'Design',
  'Productivity',
  'Education',
  'Business',
  'Art & Image',
];

export const difficultyLevels = ['Beginner', 'Intermediate', 'Pro'];

export const reportReasons = ['Inappropriate Content', 'Spam', 'Copyright Violation', 'Other'];

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'All Prompts', href: '/all-prompts' },
];

export const dashboardRoutes = {
  user: [
    { key: 'overview', label: 'Dashboard Home', href: '/dashboard' },
    { key: 'add', label: 'Add Prompt', href: '/dashboard/add-prompt' },
    { key: 'myPrompts', label: 'My Prompts', href: '/dashboard/my-prompts' },
    { key: 'saved', label: 'Saved Prompts', href: '/dashboard/saved-prompts' },
    { key: 'reviews', label: 'My Reviews', href: '/dashboard/my-reviews' },
    { key: 'profile', label: 'Profile', href: '/dashboard/profile' },
  ],
  creator: [
    { key: 'overview', label: 'Dashboard Home', href: '/dashboard' },
    { key: 'add', label: 'Add Prompt', href: '/dashboard/add-prompt' },
    { key: 'myPrompts', label: 'My Prompts', href: '/dashboard/my-prompts' },
  ],
  admin: [
    { key: 'overview', label: 'Dashboard Home', href: '/dashboard' },
    { key: 'users', label: 'All Users', href: '/dashboard/all-users' },
    { key: 'prompts', label: 'All Prompts', href: '/dashboard/all-prompts' },
    { key: 'payments', label: 'All Payments', href: '/dashboard/all-payments' },
    { key: 'reports', label: 'Reported Prompts', href: '/dashboard/reported-prompts' },
    { key: 'analytics', label: 'Analytics', href: '/dashboard/analytics' },
  ],
};
