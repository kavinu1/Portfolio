import type { JourneyEntry } from '../types'

/** Oldest first. Dates are taken from the CV, except AI-900, which uses its Credly date; projects are listed separately because the CV does not date them. */
export const journey: JourneyEntry[] = [
  {
    date: '2022 (2023)',
    title: 'GCE Ordinary Level (O/L)',
    organisation: 'Dharmapala Vidyalaya, Pannipitiya',
    description: 'Completed with 9 A passes.',
    kind: 'education',
  },
  {
    date: 'Nov 2023',
    title: 'Data Science Math Skills',
    organisation: 'Duke University (Coursera)',
    description: 'Completed an online course in the mathematics behind data science.',
    kind: 'training',
  },
  {
    date: 'Jan 2024 – Jan 2025',
    title: 'International Advanced Level (IAL)',
    organisation: 'Mathematics Stream',
    description: 'Studied Mathematics (B), Physics (C) and Chemistry (C).',
    kind: 'education',
  },
  {
    date: 'Jan 2025',
    title: 'Started BSc (Hons) Computer Science',
    organisation: 'University of Westminster, via IIT Sri Lanka',
    description: 'Began the degree I am still studying for, with graduation expected in September 2028.',
    kind: 'education',
  },
  {
    date: 'Mar 2025',
    title: 'Python Essential Training',
    organisation: 'LinkedIn Learning',
    description: 'Completed training in Python.',
    kind: 'training',
  },
  {
    date: 'May 2025',
    title: 'Microsoft Azure AI Fundamentals (AI-900)',
    organisation: 'Microsoft',
    description: 'Earned my first Microsoft certification.',
    kind: 'certification',
    highlight: 'First cloud certification',
  },
  {
    date: 'Jun 2025',
    title: 'Oracle Java Foundations',
    organisation: 'LinkedIn Learning',
    description: 'Completed training in the foundations of Java.',
    kind: 'training',
  },
  {
    date: 'May 2026',
    title: 'DevOps 101 Bootcamp',
    organisation: 'CoDeKu DevOps Academy',
    description: 'Completed my first dedicated DevOps training.',
    kind: 'training',
    highlight: 'Turning point',
  },
  {
    date: 'Sep 2026',
    title: 'Introduction to Linux (LFS101)',
    organisation: 'The Linux Foundation',
    description: 'Completed Linux training in the same month I started working with production systems.',
    kind: 'training',
  },
  {
    date: 'Sep 2026',
    title: 'DevOps & Cloud Platforms Intern',
    organisation: 'N-able Private Limited, Colombo',
    description:
      'Joined N-able to support production IBM integration and automation platforms. I have since deployed and failure-tested a three-node GlusterFS cluster.',
    kind: 'work',
    highlight: 'First DevOps role',
  },
  {
    date: 'Nov 2026',
    title: 'AWS Certified Cloud Practitioner',
    organisation: 'Amazon Web Services',
    description: 'Earned my first AWS certification.',
    kind: 'certification',
  },
  {
    date: 'Dec 2026',
    title: 'AWS Certified Solutions Architect - Associate',
    organisation: 'Amazon Web Services',
    description: 'Moved from cloud fundamentals to associate-level solution architecture, one month later.',
    kind: 'certification',
    highlight: 'Milestone',
  },
]

/** The last point on the graph, where every branch meets. */
export const today = {
  title: 'Bringing it all together',
  description:
    'Supporting production platforms at N-able, AWS certified at associate level, and studying for my Computer Science degree.',
}
