export type ExperienceItem = {
  role: string
  company: string
  location: string
  period?: string
  description: string[]
}

export const experienceItems: ExperienceItem[] = [
  {
    role: 'AI Backend Engineering Intern',
    company: 'FlyRank AI',
    location: 'Remote',
    description: [
      'Developed and integrated REST APIs within a Python backend environment.',
      'Collaborated with a distributed engineering team on AI-powered application features.',
      'Supported prompt engineering and evaluation workflows for LLM-based features.',
      'Contributed to iterative improvements of backend services and workflows.',
      'Worked collaboratively with other engineers and adapted to technical feedback.',
    ],
  },
  {
    role: 'Software Engineering Training',
    company: 'Semicolon Africa',
    location: 'Lagos, Nigeria',
    period: 'Techpreneurship Program — Software Engineering & Full-Stack Development',
    description: [
      'Completed intensive training in software engineering and full-stack development.',
      'Built applications using Java, Python, and modern frontend development tools.',
      'Developed practical understanding of software engineering fundamentals.',
      'Applied Agile methodologies and Test-Driven Development.',
      'Worked on practical software development projects.',
    ],
  },
  {
    role: 'Team Lead — Volunteer',
    company: 'Africa Tech Expo',
    location: 'Volunteer role',
    description: [
      'Led a volunteer team.',
      'Coordinated team responsibilities.',
      'Supported the smooth execution of event activities.',
    ],
  },
]

export const educationItems = [
  'Semicolon Africa — Techpreneurship Program — Software Engineering & Full-Stack Development.',
  'AWS AI & ML Scholarship — Future AWS AI Agent Engineer Track.',
  'AWS AI Practitioner Challenge — Completed foundational training in Artificial Intelligence, Machine Learning, and AWS Cloud technologies.',
]
