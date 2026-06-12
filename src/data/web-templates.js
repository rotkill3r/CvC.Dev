function t(es, en) {
  return { es, en }
}

export const webTemplates = [
  {
    id: 'simple-landing',
    title: t('SaaS Landing Page', 'SaaS Landing Page'),
    image: 'https://cruip.com/wp-content/themes/cruip-2/dist/images/template-thumb-simple-light-01.png',
    stack: ['Next.js', 'Tailwind CSS', 'React'],
    color: '#6366F1',
    gradient: 'linear-gradient(135deg, #6366F1, #8B5CF6)',
    description: t(
      'Landing page moderna para SaaS con hero, features, pricing y testimonios. Diseño limpio y profesional.',
      'Modern SaaS landing page with hero, features, pricing, and testimonials. Clean, professional design.'
    ),
    url: 'https://simple.cruip.com/',
  },
  {
    id: 'dark-landing',
    title: t('SaaS Landing Page (Dark)', 'SaaS Landing Page (Dark)'),
    image: 'https://cruip.com/wp-content/themes/cruip-2/dist/images/template-thumb-open-01.png',
    stack: ['Next.js', 'Tailwind CSS', 'React'],
    color: '#06B6D4',
    gradient: 'linear-gradient(135deg, #06B6D4, #0891B2)',
    description: t(
      'Landing page en modo oscuro para proyectos open-source y SaaS. Estética moderna y minimalista.',
      'Dark mode landing page for open-source projects and SaaS. Modern, minimalist aesthetic.'
    ),
    url: 'https://open.cruip.com/',
  },
  {
    id: 'startup-landing',
    title: t('Startup & Agencia', 'Startup & Agency'),
    image: 'https://api.uideck.com/public/images/solid-tailwind.jpg',
    stack: ['Tailwind CSS', 'HTML5', 'JavaScript'],
    color: '#F59E0B',
    gradient: 'linear-gradient(135deg, #F59E0B, #D97706)',
    description: t(
      'Template para startups y agencias digitales con secciones de servicios, portafolio y contacto.',
      'Template for startups and digital agencies with services, portfolio, and contact sections.'
    ),
    url: 'https://solid-tailwind.preview.uideck.com',
  },
  {
    id: 'ai-landing',
    title: t('AI Agency Landing', 'AI Agency Landing'),
    image: 'https://api.uideck.com/public/images/aiagent.png',
    stack: ['Tailwind CSS', 'React', 'Figma'],
    color: '#8B5CF6',
    gradient: 'linear-gradient(135deg, #8B5CF6, #6D28D9)',
    description: t(
      'UI Kit completo para startups de IA con componentes modernos y diseño futurista.',
      'Complete UI kit for AI startups with modern components and futuristic design.'
    ),
    url: 'https://ai-agent.preview.uideck.com',
  },
  {
    id: 'dashboard',
    title: t('Admin Dashboard', 'Admin Dashboard'),
    image: 'https://api.uideck.com/public/images/tailwind-taildash.png',
    stack: ['Tailwind CSS', 'React', 'TypeScript'],
    color: '#10B981',
    gradient: 'linear-gradient(135deg, #10B981, #059669)',
    description: t(
      'Panel de administración con 80+ componentes, gráficos, tablas y layouts responsivos.',
      'Admin dashboard with 80+ components, charts, tables, and responsive layouts.'
    ),
    url: 'https://demo.tailgrids.com/templates/taildash/build/',
  },
  {
    id: 'business-site',
    title: t('Sitio Corporativo', 'Corporate Website'),
    image: 'https://cruip.com/wp-content/themes/cruip-2/dist/images/template-thumb-mosaic-free-01.png',
    stack: ['Bootstrap 5', 'HTML5', 'CSS3'],
    color: '#EC4899',
    gradient: 'linear-gradient(135deg, #EC4899, #DB2777)',
    description: t(
      'Plantilla corporativa multipropósito con páginas de inicio, servicios, equipo y blog.',
      'Multi-purpose corporate template with home, services, team, and blog pages.'
    ),
    url: 'https://cruip.com/templates/mosaic/',
  },
]
