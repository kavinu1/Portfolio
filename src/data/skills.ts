import type { SkillGroup } from '../types'

export const skillGroups: SkillGroup[] = [
  {
    category: 'Cloud',
    primary: true,
    skills: [
      'AWS',
      'Amazon EC2',
      'AWS IAM',
      'Solution architecture',
      'Cloud security',
      'Microsoft Azure',
      'Cloudflare Pages',
      'Vercel',
      'Render',
      'Firebase',
    ],
  },
  { category: 'Containers', primary: true, skills: ['Docker', 'Docker Compose'] },
  { category: 'IaC', primary: true, skills: ['AWS CloudFormation'] },
  { category: 'CI/CD', primary: true, skills: ['GitHub Actions', 'Git', 'GitHub'] },
  {
    category: 'Monitoring',
    primary: true,
    skills: ['Prometheus', 'cAdvisor', 'Production monitoring', 'Troubleshooting', 'System health checks'],
  },
  { category: 'Scripting', primary: true, skills: ['Python', 'JavaScript', 'TypeScript', 'Java', 'SQL'] },
  {
    category: 'Linux and storage',
    primary: false,
    skills: ['Linux administration', 'Ubuntu', 'GlusterFS', 'Multipass', 'Nginx'],
  },
  {
    category: 'Enterprise platforms',
    primary: false,
    skills: ['IBM App Connect', 'IBM ESB', 'IBM Business Automation Workflow', 'Automation Anywhere (RPA)'],
  },
  {
    category: 'Apps and databases',
    primary: false,
    skills: ['React', 'Node.js', 'Express.js', 'Flutter', 'REST APIs', 'Microsoft SQL Server', 'Firebase Firestore'],
  },
]
