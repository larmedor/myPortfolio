export type SkillGroup = {
  title: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend Engineering',
    items: [
      'React.js',
      'JavaScript (ES6+)',
      'TypeScript',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Responsive Web Design',
      'Component-Based Architecture',
      'REST API Integration',
      'UI/UX Implementation',
      'Frontend Performance',
    ],
  },
  {
    title: 'Backend Engineering',
    items: [
      'Java',
      'Spring Boot',
      'Python',
      'Django',
      'FastAPI',
      'RESTful API Development',
      'Object-Oriented Programming',
      'API Integration',
      'Authentication',
      'Application Logic',
    ],
  },
  {
    title: 'Databases & Development Tools',
    items: ['PostgreSQL', 'Supabase', 'SQL', 'Git', 'GitHub', 'Maven', 'Postman', 'VS Code', 'IntelliJ IDEA'],
  },
  {
    title: 'Software Engineering Principles',
    items: [
      'Data Structures & Algorithms',
      'SOLID Principles',
      'Dependency Injection',
      'Test-Driven Development',
      'Agile Methodologies',
      'Problem Solving',
      'System Design Fundamentals',
    ],
  },
  {
    title: 'AI & Emerging Technologies',
    items: ['Google Gemini API', 'LLM Integration', 'Prompt Engineering', 'AI-Powered Application Development'],
  },
]
