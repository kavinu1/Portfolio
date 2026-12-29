import type { Project } from '../types'

export const projects: Project[] = [
  {
    slug: 'container-health-watcher',
    title: 'Container Health Watcher',
    tagline: 'A Python agent that turns container metrics and Docker logs into AI-assisted health reports.',
    featured: true,
    team: false,
    visual: { kind: 'container-health' },
    problem:
      'Container metrics and Docker logs are raw data. This project analyses them together and explains container health in a structured report, with suggested fixes.',
    architecture: [
      {
        title: 'How a report is made',
        stages: [
          [
            { name: 'cAdvisor + Prometheus', icon: 'metrics', role: 'Real-time CPU and memory metrics' },
            { name: 'Docker logs', icon: 'logs', role: 'Container log output' },
          ],
          [{ name: 'Python agent', icon: 'code', role: 'Analyses the metrics and logs' }],
          [{ name: 'Ollama (Hermes 3)', icon: 'ai', role: 'Generates diagnostics and recommendations' }],
          [{ name: 'Health report', icon: 'report', role: 'Structured findings and suggested fixes' }],
        ],
      },
    ],
    tools: ['Python', 'Docker', 'Docker Compose', 'Prometheus', 'cAdvisor', 'Ollama'],
    implementation: [
      'Developed a Python agent that analyses container metrics and Docker logs.',
      'Collected real-time CPU and memory metrics with cAdvisor and Prometheus.',
      'Integrated a large language model, Hermes 3, through Ollama.',
    ],
    result: ['Produces structured health reports with diagnostics and remediation recommendations.'],
    links: [{ label: 'Source code', url: 'https://github.com/kavinu1/container-health-watcher' }],
  },
  {
    slug: 'medigo',
    title: 'MediGo',
    tagline: 'An ambulance fleet management system with a driver app, an admin dashboard and CI/CD pipelines.',
    featured: true,
    team: true,
    visual: { kind: 'screenshot', src: '/screenshots/medigo.webp', alt: 'Home page of the MediGo site' },
    problem:
      'Managing an ambulance fleet involves both drivers and administrators. MediGo gives each group its own app, backed by real-time data.',
    architecture: [
      {
        title: 'Application',
        stages: [
          [
            { name: 'Driver app', icon: 'mobile', role: 'Cross-platform, built with Flutter' },
            { name: 'Admin dashboard', icon: 'dashboard', role: 'Built with React and TypeScript' },
          ],
          [{ name: 'Firebase', icon: 'firebase', role: 'Real-time data, authentication and backend services' }],
        ],
      },
      {
        title: 'Delivery',
        stages: [
          [{ name: 'GitHub', icon: 'github', role: 'Pull requests and code reviews' }],
          [{ name: 'GitHub Actions', icon: 'pipeline', role: 'Automated build, test and deployment' }],
          [{ name: 'Vercel', icon: 'hosting', role: 'Hosting' }],
        ],
      },
    ],
    tools: ['Flutter', 'React', 'TypeScript', 'Node.js', 'Firebase', 'GitHub Actions', 'Vercel'],
    implementation: [
      'Built CI/CD pipelines with GitHub Actions for automated build, test and deployment.',
      'Developed a cross-platform driver app in Flutter and an admin dashboard in React and TypeScript.',
      'Integrated Firebase for real-time data, authentication and backend services.',
      'Worked as a team through pull requests and code reviews.',
    ],
    result: ['A driver app and a live site, with automated build, test and deployment.'],
    links: [
      { label: 'Live site', url: 'https://medigolk.vercel.app/' },
      { label: 'Source code', url: 'https://github.com/SDGP-03/MediGo' },
    ],
  },
  {
    slug: 'pet-clinic',
    title: 'Pet Clinic Management System',
    tagline: 'A containerised full-stack clinic system with role-based access and automated deployment.',
    featured: true,
    team: false,
    visual: { kind: 'screenshot', src: '/screenshots/pet-clinic.webp', alt: 'Home page of the Pet Clinic site, Paws & Care' },
    problem:
      'A clinic system needs different access for different users. This project combines sign-in and role-based authorisation with a repeatable way to build and deploy the application.',
    architecture: [
      {
        title: 'Application',
        stages: [
          [{ name: 'React', icon: 'web', role: 'Web interface' }],
          [{ name: 'Node.js + Express.js', icon: 'server', role: 'Backend' }],
          [{ name: 'Firebase', icon: 'firebase', role: 'Authentication' }],
        ],
      },
      {
        title: 'Delivery',
        stages: [
          [{ name: 'GitHub', icon: 'github', role: 'Source code' }],
          [{ name: 'GitHub Actions', icon: 'pipeline', role: 'Automated build and deployment' }],
          [{ name: 'Cloudflare Pages + Render', icon: 'hosting', role: 'Hosting' }],
        ],
      },
    ],
    tools: ['React', 'Node.js', 'Express.js', 'Firebase', 'Docker', 'Docker Compose', 'GitHub Actions', 'Cloudflare Pages', 'Render'],
    implementation: [
      'Built the full-stack system with Firebase Authentication and role-based authorisation.',
      'Containerised the application with Docker Compose.',
      'Automated build and deployment with GitHub Actions.',
    ],
    result: ['A live, containerised application with automated build and deployment.'],
    links: [
      { label: 'Live site', url: 'https://pawlk.pages.dev/' },
      { label: 'Source code', url: 'https://github.com/kavinu1/pet-clinic' },
    ],
  },
  {
    slug: 'innersage',
    title: 'InnerSage',
    tagline: 'A climate action awareness website with automated W3C validation and deployment.',
    featured: false,
    team: true,
    visual: { kind: 'screenshot', src: '/screenshots/innersage.webp', alt: 'Home page of the InnerSage site' },
    problem: 'InnerSage raises awareness of climate action in support of UN Sustainable Development Goal 13.',
    architecture: [
      {
        title: 'Delivery',
        stages: [
          [{ name: 'GitHub', icon: 'github', role: 'HTML, CSS and JavaScript source' }],
          [{ name: 'GitHub Actions', icon: 'pipeline', role: 'W3C validation and deployment' }],
          [{ name: 'Live website', icon: 'web', role: 'Hosted on GitHub Pages' }],
        ],
      },
    ],
    tools: ['HTML', 'CSS', 'JavaScript', 'GitHub Actions'],
    implementation: ['Built a responsive website.', 'Automated W3C validation and deployment with GitHub Actions.'],
    result: ['A live website that is validated and deployed automatically.'],
    links: [
      { label: 'Live site', url: 'https://kavinu1.github.io/innersage/' },
      { label: 'Source code', url: 'https://github.com/kavinu1/innersage' },
    ],
  },
]
