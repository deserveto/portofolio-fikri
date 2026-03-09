export const personalInfo = {
  name: 'Fikri Tri Wibowo',
  photo: '/profile.jpg',
  resumeUrl: 'https://drive.google.com/file/d/1-9yTGaaAYMmApVQ6P_hg4xK6r7VKnkSg/view?usp=sharing',
  tagline: 'Cybersecurity · UI/UX · Networking',
  location: 'Indonesia',
  university: 'Information & Technology Undergraduate',
  gpa: '3.83',
  status: 'Open for Internship',
  bio: `Undergraduate IT student on Telkom University Jakarta focused on SOC (Security Operations Center), UI/UX design, and cloud networking. Currently sharpening offensive and defensive security skills via TryHackMe. Committed to accurate, credible, and accessible reporting following CIA principles.`,
}

export const social = {
  github: 'https://github.com/deserveto',
  linkedin: 'https://linkedin.com/in/fikri-tri-wibowo-446034296/',
  instagram: 'https://instagram.com/fikrtw_',
  email: 'fikritriwibowo3@gmail.com',
}

export const socialLinks = [
  { key: 'github', label: 'GITHUB', href: social.github },
  { key: 'linkedin', label: 'LINKEDIN', href: social.linkedin },
  { key: 'instagram', label: 'INSTAGRAM', href: social.instagram },
  { key: 'email', label: 'EMAIL', href: `https://mail.google.com/mail/?view=cm&fs=1&to=${social.email}` },
]

export const skills = [
  {
    category: 'Cybersecurity',
    items: [
      'Kali Linux',
      'Burp Suite',
      'Wireshark',
      'FTK Imager',
      'TryHackMe (SOC Path)',
      'CIA Report Writing',
    ],
  },
  {
    category: 'UI/UX & Frontend',
    items: ['Figma', 'CSS', 'React', 'Vite'],
  },
  {
    category: 'Networking & Cloud',
    items: [
      'Cisco Packet Tracer',
      'Google Cloud Platform',
      'Cloud Networking',
      'Load Balancing',
    ],
  },
  {
    category: 'Data & ML',
    items: ['Google Cloud ML APIs', 'App Dev Environments', 'Cloud Infrastructure'],
  },
]

export const projects = [
  {
    id: 1,
    title: 'VulnScan Toolkit',
    description: 'A cybersecurity toolkit for vulnerability scanning.',
    tags: ['Cybersecurity', 'Python', 'Security'],
    github: 'https://github.com/deserveto/vulnscan-toolkit',
    demo: '',
    featured: true,
  },
  {
    id: 2,
    title: 'GudangGo',
    description: 'A warehouse management application.',
    tags: ['Frontend', 'UI/UX', 'Web App'],
    github: 'https://github.com/deserveto/GudangGo',
    demo: '',
    featured: true,
  },
  {
    id: 3,
    title: 'SIAR',
    description: 'A student information and reporting system.',
    tags: ['Full Stack', 'Web', 'Information System'],
    github: 'https://github.com/deserveto/siar',
    demo: '',
    featured: false,
  },
]

export const experience = [
  {
    title: 'Digital Forensics Report — File Recovery',
    org: 'Academic Project',
    year: '2024',
    description:
      'Conducted file recovery investigation using FTK Imager. Produced a forensic report adhering to Credibility, Integrity, and Accessibility (CIA) principles.',
    tags: ['FTK Imager', 'Digital Forensics', 'CIA Report'],
  },
]

export const badges = [
  {
    title: 'Prepare Data for ML APIs on Google Cloud',
    issuer: 'Google',
    url: 'https://www.skills.google/public_profiles/76aff3c9-2fd5-445a-a83c-927c5bb2496c',
  },
  {
    title: 'Build a Secure Google Cloud Network',
    issuer: 'Google',
    url: 'https://www.skills.google/public_profiles/76aff3c9-2fd5-445a-a83c-927c5bb2496c',
  },
  {
    title: 'Set Up an App Dev Environment on Google Cloud',
    issuer: 'Google',
    url: 'https://www.skills.google/public_profiles/76aff3c9-2fd5-445a-a83c-927c5bb2496c',
  },
  {
    title: 'Implementing Cloud Load Balancing for Compute Engine',
    issuer: 'Google',
    url: 'https://www.skills.google/public_profiles/76aff3c9-2fd5-445a-a83c-927c5bb2496c',
  },
  {
    title: 'Google Cloud Computing Foundations: Data, ML, and AI in Google Cloud',
    issuer: 'Google',
    url: 'https://www.skills.google/public_profiles/76aff3c9-2fd5-445a-a83c-927c5bb2496c',
  },
  {
    title: 'Google Cloud Computing Foundations: Networking & Security in Google Cloud',
    issuer: 'Google',
    url: 'https://www.skills.google/public_profiles/76aff3c9-2fd5-445a-a83c-927c5bb2496c',
  },
  {
    title: 'Google Cloud Computing Foundations: Infrastructure in Google Cloud',
    issuer: 'Google',
    url: 'https://www.skills.google/public_profiles/76aff3c9-2fd5-445a-a83c-927c5bb2496c',
  },
  {
    title: 'Google Cloud Computing Foundations: Cloud Computing Fundamentals',
    issuer: 'Google',
    url: 'https://www.skills.google/public_profiles/76aff3c9-2fd5-445a-a83c-927c5bb2496c',
  },
]

export const sectionMeta = {
  about: { id: 'about', number: '[002]', title: 'ABOUT' },
  projects: { id: 'projects', number: '[003]', title: 'PROJECTS' },
  skills: { id: 'skills', number: '[004]', title: 'SKILLS' },
  experience: { id: 'experience', number: '[005]', title: 'EXPERIENCE' },
  badges: { id: 'badges', number: '[006]', title: 'BADGES / CERTIFICATIONS' },
}

export const navigation = [
  { id: 'hero', label: '[001] HOME' },
  { id: sectionMeta.about.id, label: `${sectionMeta.about.number} ${sectionMeta.about.title}` },
  {
    id: sectionMeta.projects.id,
    label: `${sectionMeta.projects.number} ${sectionMeta.projects.title}`,
  },
  { id: sectionMeta.skills.id, label: `${sectionMeta.skills.number} ${sectionMeta.skills.title}` },
  {
    id: sectionMeta.experience.id,
    label: `${sectionMeta.experience.number} ${sectionMeta.experience.title}`,
  },
  { id: sectionMeta.badges.id, label: `${sectionMeta.badges.number} BADGES` },
  { id: 'footer', label: '[007] CONTACT' },
]

export const heroPriorities = [
  '#01 CYBERSECURITY · SOC',
  '#02 UI/UX · FRONTEND',
  '#03 NETWORKING · DATA',
]

export const labels = {
  stats: {
    gpa: 'GPA',
    university: 'UNIVERSITY',
    location: 'LOCATION',
    status: 'STATUS',
  },
  featured: '★ FEATURED',
  githubButton: 'VIEW GITHUB',
  demoButton: 'LIVE DEMO',
  resumeButton: 'DOWNLOAD CV',
  verified: '[VERIFIED]',
  copyrightMid: 'Portofolio',
}

export const seo = {
  title: 'Fikri Tri Wibowo — Cybersecurity & Frontend Portfolio',
  description:
    'Brutalist monochrome portfolio of Fikri Tri Wibowo, focused on SOC, UI/UX, networking, and cloud projects.',
  siteUrl: 'https://deserveto.github.io',
  image: '/profile.jpg',
}

export const headerInfo = {
  displayName: 'Sang.',
}

export const footerInfo = {
  displayName: 'Sang.',
}

export const themeConfig = {
  labels: {
    controlsAriaLabel: 'Theme Controls',
    palette: 'PALETTE',
  },
  defaultPalette: 'mono',
  localStorageKeys: {
    palette: 'portfolio-theme-palette',
  },
  palettes: {
    mono: {
      label: 'MONO',
      line: '#ffffff',
      muted: '#888888',
      shadow: '#ffffff',
    },
    cyan: {
      label: 'CYAN',
      line: '#67e8f9',
      muted: '#5ca5af',
      shadow: '#67e8f9',
    },
    amber: {
      label: 'AMBER',
      line: '#fcd34d',
      muted: '#b9a261',
      shadow: '#fcd34d',
    },
    magenta: {
      label: 'MAGENTA',
      line: '#f0abfc',
      muted: '#b388bc',
      shadow: '#f0abfc',
    },
  },
}
