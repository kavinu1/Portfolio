import type { Experience } from '../types'

/** Newest role first. */
export const experience: Experience[] = [
  {
    role: 'DevOps & Cloud Platforms Intern',
    company: 'N-able Private Limited',
    location: 'Colombo, Sri Lanka',
    dates: 'Sep 2026 – Present',
    summary: 'Supporting production IBM integration and automation platforms for banking customers.',
    achievements: [
      {
        title: 'Replicated storage cluster',
        description:
          'Deployed a three-node replicated GlusterFS cluster on Ubuntu Linux virtual machines and scripted its build and teardown. Tested node failure, self-heal recovery and quorum behaviour.',
      },
      {
        title: 'Production integration support',
        description:
          'Monitor and troubleshoot production IBM ESB and IBM App Connect environments, including resource usage and day-to-day operating system maintenance.',
      },
      {
        title: 'Daily health checks',
        description:
          'Check a banking customer’s RPA and IBM BAW environments every day, and report system status, critical alerts and major incidents.',
      },
      {
        title: 'Password expiry and connectivity alerts',
        description:
          'Designed and tested a monitoring solution for Active Directory password expiry on MSSQL service accounts. Evaluated automated email alerts for lost application-to-database connectivity.',
      },
    ],
    tools: ['GlusterFS', 'Ubuntu', 'IBM ESB', 'IBM App Connect', 'IBM BAW', 'RPA', 'Active Directory', 'MSSQL'],
  },
]
