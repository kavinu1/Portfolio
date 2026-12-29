import type { Profile } from '../types'

export const profile: Profile = {
  name: 'Kavinu Vanniarachchi',
  title: 'DevOps & Cloud Platforms Intern',
  about:
    'I help keep IBM integration and automation platforms healthy for banking customers at N-able. In my own projects, I take full-stack apps from code to deployment with Docker and GitHub Actions.',
  summary:
    'DevOps & Cloud Platforms Intern at N-able and Computer Science undergraduate at the University of Westminster. I support production IBM integration and automation platforms for banking customers.',
  location: 'Sri Lanka',
  email: 'kavinuthepul456@gmail.com',
  linkedin: 'https://www.linkedin.com/in/kavinuv',
  github: 'https://github.com/kavinu1',
  resumePath: '/resume.pdf',
  languages: ['English (Professional Working)', 'Sinhala (Native)'],
  education: [
    {
      qualification: 'BSc (Hons) Computer Science',
      institution: 'University of Westminster, via Informatics Institute of Technology (IIT), Sri Lanka',
      dates: 'Jan 2025 – Sep 2028 (expected)',
    },
    {
      qualification: 'International Advanced Level (IAL), Mathematics Stream',
      dates: 'Jan 2024 – Jan 2025',
      detail: 'Mathematics: B, Physics: C, Chemistry: C',
    },
    {
      qualification: 'GCE Ordinary Level (O/L)',
      institution: 'Dharmapala Vidyalaya, Pannipitiya',
      dates: '2022 (2023)',
      detail: '9 A passes',
    },
  ],
  pipeline: [
    { name: 'Code', tools: ['Git', 'GitHub'] },
    { name: 'Build', tools: ['Docker', 'Docker Compose'] },
    { name: 'Test', tools: ['GitHub Actions'] },
    { name: 'Deploy', tools: ['Cloudflare Pages', 'Vercel'] },
    { name: 'Monitor', tools: ['Prometheus', 'cAdvisor'] },
  ],
}
