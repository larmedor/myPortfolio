export type Project = {
  name: string
  category: string
  description: string
  problem: string
  contribution: string
  stack: string[]
  live: string | null
  repo: string | null
  visualClass: string
}

export const projects: Project[] = [
  {
    name: 'Aroko AI',
    category: 'AI-Powered Full-Stack Application',
    description:
      'An AI-powered creative content generation platform designed to transform a single idea into structured marketing and creative content.',
    problem:
      'The challenge was to turn a broad concept into a usable creative workflow that helps teams move from idea generation to structured output faster.',
    contribution:
      'I contributed to the technical architecture, implemented backend REST API functionality with Python and FastAPI, and supported authentication, project management, and AI-driven content generation workflows.',
    stack: ['Next.js', 'React', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL', 'Supabase', 'Google Gemini API'],
    live: null,
    repo: null,
    visualClass: 'aroko',
  },
  {
    name: 'KoLo Connect (MyKolo)',
    category: 'Fintech / Cooperative Savings Platform',
    description:
      'A digital cooperative savings platform inspired by Nigeria’s traditional Ajo/Esusu savings system, developed as part of a Nomba Hackathon project.',
    problem:
      'The product needed to make cooperative savings easier to understand, track, and manage across mobile-first users who needed clarity and confidence in their contributions.',
    contribution:
      'I engineered the frontend experience in React and Vite, built reusable UI components, designed dashboard summary cards, and presented savings data in a clear, accessible interface.',
    stack: ['React', 'JavaScript', 'Vite', 'TanStack Router'],
    live: 'https://kolo-connect-now.vercel.app/',
    repo: null,
    visualClass: 'kolo',
  },
  {
    name: 'Larmedor Cleaning Services',
    category: 'Business Website',
    description:
      'A responsive business website designed to provide a clean, accessible, and professional digital presence for a cleaning services business.',
    problem:
      'The business needed an online presence that was easy to navigate, trustworthy, and polished across desktop and mobile devices.',
    contribution:
      'I developed responsive interfaces, built reusable component structures, and optimised the layout for usability, accessibility, and performance.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://larmedorcleaning.netlify.app/',
    repo: null,
    visualClass: 'larmedor',
  },
  {
    name: 'Mooremart',
    category: 'E-Commerce',
    description:
      'An online grocery e-commerce platform designed to provide customers with a convenient digital shopping experience.',
    problem:
      'The platform needed to deliver an intuitive shopping journey while supporting reliable payment flows and straightforward product discovery.',
    contribution:
      'I developed the e-commerce website using WordPress, focused on navigation and user experience, and supported Paystack payment integration.',
    stack: ['WordPress', 'HTML', 'CSS', 'JavaScript', 'Paystack'],
    live: 'https://mooremartstore.com/',
    repo: null,
    visualClass: 'mooremart',
  },
]
