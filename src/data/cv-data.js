function t(es, en) {
  return { es, en }
}

export const cvData = {
  personal: {
    name: 'Sebastian Augusto Velasquez Rugeles',
    role: t('Video Editor & Creador de Contenido', 'Video Editor & Content Creator'),
    location: t('Bogotá, Colombia', 'Bogotá, Colombia'),
    email: 'sebpowerop@hotmail.com',
    phone: '+57 320 323 0551',
    linkedin: 'https://linkedin.com/in/sebrot',
    github: 'https://github.com/rotkill3r',
    website: '',
    lastUpdated: t('Junio 2026', 'June 2026'),
    availability: t('Disponible · 100% Remoto', 'Available · 100% Remote'),
  },

  summary: t(
    `Editor de Video y Creador de Contenido con más de 3 años de experiencia en producción digital para marcas y canales en crecimiento. Especializado en edición de contenido de alto impacto para YouTube, Instagram Reels, TikTok y YouTube Shorts. Con una sólida base en ingeniería de software, dominio de herramientas avanzadas de edición y profundo conocimiento de algoritmos de redes sociales, creo contenido audiovisual que retiene audiencias y ofrece resultados medibles. Orientado al detalle, organizado y capaz de entregar proyectos en plazo con calidad y consistencia.`,
    `Video Editor and Content Creator with 3+ years of experience in digital production for growing brands and channels. Specialized in high-impact content editing for YouTube, Instagram Reels, TikTok, and YouTube Shorts. With a solid foundation in software engineering, advanced editing tools mastery, and deep knowledge of social media algorithms, I create audiovisual content that retains audiences and delivers measurable results. Detail-oriented, organized, and capable of delivering projects on deadline with quality and consistency.`
  ),

  experience: [
    {
      id: 3,
      role: t('Editor de Video Freelance & Creador de Contenido', 'Freelance Video Editor & Content Creator'),
      company: 'Freelance · Proyectos Propios',
      location: t('Bogotá, Colombia (Remoto)', 'Bogotá, Colombia (Remote)'),
      startDate: '2022',
      endDate: t('Presente', 'Present'),
      type: t('Freelance', 'Freelance'),
      highlights: [
        t('Edité y produje contenido audiovisual para marcas como Gladstone, OwnGold, ATFX y Lean Green Lead Machine usando Premiere Pro, DaVinci Resolve y After Effects', 'Edited and produced audiovisual content for brands like Gladstone, OwnGold, ATFX, and Lean Green Lead Machine using Premiere Pro, DaVinci Resolve, and After Effects'),
        t('Creé contenido short-form optimizado para algoritmos de YouTube Shorts, Instagram Reels y TikTok — con ganchos, B-roll, corrección de color y subtítulos', 'Created short-form content optimized for YouTube Shorts, Instagram Reels, and TikTok algorithms — with hooks, B-roll, color grading, and subtitles'),
        t('Integré herramientas de IA (Claude, ChatGPT, CapCut AI, GitHub Copilot) para automatizar flujos de edición, generar guiones y optimizar miniaturas', 'Integrated AI tools (Claude, ChatGPT, CapCut AI, GitHub Copilot) to automate editing workflows, generate scripts, and optimize thumbnails'),
        t('Diseñé estrategias de contenido multiplataforma con calendarios editoriales, análisis de métricas y optimización basada en rendimiento', 'Designed multiplatform content strategies with editorial calendars, metric analysis, and performance-based optimization'),
        t('Administré campañas de email marketing y flujos CRM (HubSpot, Mailchimp, ActiveCampaign) con segmentación y automatización para marcas', 'Managed email marketing campaigns and CRM flows (HubSpot, Mailchimp, ActiveCampaign) with segmentation and automation for brands'),
        t('Desarrollé identidad visual y voz de marca para clientes, incluyendo diseño de activos gráficos con Canva Pro e Illustrator', 'Developed visual identity and brand voice for clients, including graphic asset design with Canva Pro and Illustrator'),
      ],
    },
    {
      id: 1,
      role: t('Creador de Contenido & Gestor de Medios Digitales', 'Content Creator & Digital Media Manager'),
      company: 'Gladstone Associates Provident',
      location: t('Bogotá, Colombia', 'Bogotá, Colombia'),
      startDate: '2023',
      endDate: '2025',
      type: t('Tiempo completo', 'Full-time'),
      highlights: [
        t('Creé y edité contenido multimedia para canales digitales de marca, adaptando formatos para YouTube, Instagram y campañas de email marketing', 'Created and edited multimedia content for brand digital channels, adapting formats for YouTube, Instagram, and email marketing campaigns'),
        t('Gestioné y programé publicaciones en múltiples cuentas usando plataformas CRM y herramientas de programación', 'Managed and scheduled posts across multiple accounts using CRM platforms and scheduling tools'),
        t('Diseñé piezas visuales y audiovisuales enfocadas en engagement, incluyendo miniaturas, gráficos en movimiento y Reels', 'Designed visual and audiovisual pieces focused on user engagement, including thumbnails, motion graphics, and Reels'),
        t('Analicé métricas de rendimiento de contenido para optimizar estrategias y formatos de publicación', 'Analyzed content performance metrics to optimize publishing strategies and formats'),
        t('Administré plataformas CRM (HubSpot, Pipedrive) y diseñé campañas de email marketing con flujos automatizados de nurturing y segmentación de audiencias', 'Managed CRM platforms (HubSpot, Pipedrive) and designed email marketing campaigns with automated nurturing flows and audience segmentation'),
        t('Coordiné flujos de comunicación y agendas con clientes y socios estratégicos en LATAM', 'Coordinated communication flows and agendas with clients and strategic partners across LATAM'),
      ],
    },
    {
      id: 2,
      role: t('Auditor Operativo & Analista de Datos', 'Operational Auditor & Data Analyst'),
      company: 'Consorcio Omega – 3S / Transmilenio S.A.',
      location: t('Bogotá, Colombia', 'Bogotá, Colombia'),
      startDate: '2018',
      endDate: '2022',
      type: t('Tiempo completo', 'Full-time'),
      highlights: [
        t('Supervisé y documenté operaciones de campo con registro sistemático de datos en plataformas digitales', 'Supervised and documented field operations with systematic data recording on digital platforms'),
        t('Creé informes multimedia y presentaciones para reuniones internas y comunicaciones institucionales', 'Created multimedia reports and presentations for internal meetings and institutional communications'),
        t('Manejé herramientas tecnológicas para control de registros y análisis de información operativa', 'Managed technological tools for record control and operational information analysis'),
        t('Coordiné equipos en entornos de alta demanda, desarrollando habilidades de gestión bajo presión y cumplimiento de plazos', 'Coordinated teams in high-demand environments, developing management skills under pressure and meeting deadlines'),
      ],
    },
  ],

  projects: [
    {
      id: 1,
      title: t('Producción de Contenido Educativo', 'Educational Content Production'),
      year: t('2022 – Presente', '2022 – Present'),
      tech: ['Adobe Premiere Pro', 'DaVinci Resolve', 'CapCut', 'After Effects', 'YouTube Studio'],
      links: [
        { label: 'Canal YouTube', url: 'https://youtube.com/@rotkill3r' },
      ],
      highlights: [
        t('Edité videos de larga duración (hasta 20 min) con estructura narrativa, B-roll, música, corrección de color y subtítulos sincronizados', 'Edited long-form videos (up to 20 min) with narrative structure, B-roll, music, color grading, and synchronized subtitles'),
        t('Adapté contenido a formatos cortos: Shorts, Reels y TikToks con ganchos visuales optimizados para retención', 'Adapted content to short-form formats: Shorts, Reels, and TikToks with visual hooks optimized for retention'),
        t('Implementé flujos de trabajo de publicación y calendarios de contenido para mantener consistencia y crecimiento orgánico', 'Implemented publishing workflows and content calendars to maintain consistency and organic growth'),
      ],
    },
    {
      id: 2,
      title: t('Automatización con IA Aplicada a la Producción', 'AI Automation Applied to Production'),
      year: t('2023 – Presente', '2023 – Present'),
      tech: ['Claude', 'ChatGPT', 'GitHub Copilot', 'CapCut AI'],
      links: [
        { label: 'GitHub', url: 'https://github.com/rotkill3r' },
      ],
      highlights: [
        t('Usé Claude, ChatGPT y GitHub Copilot para acelerar flujos de edición, generación de guiones y optimización de miniaturas', 'Used Claude, ChatGPT, and GitHub Copilot to accelerate editing workflows, script generation, and thumbnail optimization'),
        t('Integré funciones de IA de CapCut para generación automática de subtítulos, reencuadre inteligente y sugerencias de corte', 'Integrated CapCut AI features for automatic subtitle generation, smart reframing, and cut suggestions'),
      ],
    },
    {
      id: 3,
      title: t('Campaña Institucional — Mercado Hong Kong', 'Institutional Campaign — Hong Kong Market'),
      year: t('2024', '2024'),
      tech: ['Canva Pro', 'Illustrator', 'LinkedIn', 'Claude', 'ChatGPT'],
      links: [],
      highlights: [
        t('Diseñé flyers bilingües (ES/EN) para campaña de captación de inversores institucionales en el mercado de Hong Kong', 'Designed bilingual (ES/EN) flyers for an institutional investor campaign targeting the Hong Kong market'),
        t('Desarrollé un posicionamiento único bilingüe que diferenciaba a GAP de competidores locales e internacionales', 'Developed a unique bilingual positioning that differentiated GAP from local and international competitors'),
        t('Creé activos reutilizables para múltiples canales (email, LinkedIn, sitio web) manteniendo coherencia visual y de mensaje', 'Created reusable assets across multiple channels (email, LinkedIn, website) maintaining visual and message consistency'),
        t('Medí alcance inicial y ajusté la estrategia creativa con base en datos de rendimiento', 'Measured initial reach and adjusted creative strategy based on performance data'),
      ],
    },
    {
      id: 4,
      title: t('Estrategia de Contenido & Crecimiento en LinkedIn', 'Content Strategy & LinkedIn Growth'),
      year: t('2024 – 2025', '2024 – 2025'),
      tech: ['LinkedIn', 'Canva Pro', 'Notion', 'Claude', 'ChatGPT', 'Illustrator'],
      links: [],
      highlights: [
        t('Diseñé y ejecuté un calendario editorial de 4 pilares: Educativo (40%), Detrás de Escena (20%), Prueba Social (15%), Engagement (15%) y Promocional (10%)', 'Designed and executed a 4-pillar editorial calendar: Educational (40%), Behind-the-Scenes (20%), Social Proof (15%), Engagement (15%), and Promotional (10%)'),
        t('Logré 12,450 impresiones y +45 seguidores en LinkedIn en 30 días, con tasa de engagement del 3.2%', 'Achieved 12,450 impressions and +45 followers on LinkedIn in 30 days, with a 3.2% engagement rate'),
        t('Implementé un playbook de engagement con respuestas estratégicas, hashtags en 4 niveles y mejores horas de publicación', 'Implemented an engagement playbook with strategic responses, 4-tier hashtag strategy, and optimal posting times'),
        t('Generé reportes mensuales con benchmarking competitivo y recomendaciones accionables (quick wins, estratégicas, largo plazo)', 'Generated monthly reports with competitive benchmarking and actionable recommendations (quick wins, strategic, long-term)'),
      ],
    },
    {
      id: 5,
      title: t('Sistema de Voz de Marca & Optimización de Copy', 'Brand Voice & Copy Optimization System'),
      year: t('2024', '2024'),
      tech: ['Claude', 'ChatGPT', 'Canva Pro', 'Notion'],
      links: [],
      highlights: [
        t('Desarrollé una guía completa de voz de marca con dimensiones: Formal (8/10), Serio (8/10), Técnico (6/10), Audaz (7/10)', 'Developed a complete brand voice guide with dimensions: Formal (8/10), Serious (8/10), Technical (6/10), Bold (7/10)'),
        t('Realicé un audit de copy scoring 72/100 y apliqué 5 frameworks de copywriting (PAS, BAB, AIDA, 4U, Prueba Social) para optimizar conversión', 'Performed a copy audit scoring 72/100 and applied 5 copywriting frameworks (PAS, BAB, AIDA, 4U, Social Proof) to optimize conversion'),
        t('Creé 3 ejemplos before/after de copy con mejoras medibles en claridad, persuasión y llamado a la acción', 'Created 3 before/after copy examples with measurable improvements in clarity, persuasion, and call-to-action'),
        t('Definí el tono por contexto (homepage, email, LinkedIn, propuestas) con vocabulario recomendado y contraindicado', 'Defined tone by context (homepage, email, LinkedIn, proposals) with recommended and forbidden vocabulary'),
      ],
    },
    {
      id: 6,
      title: t('Gestión CRM & Automatización de Marketing', 'CRM Management & Marketing Automation'),
      year: t('2023 – 2025', '2023 – 2025'),
      tech: ['HubSpot', 'Pipedrive', 'Mailchimp', 'ActiveCampaign'],
      links: [],
      highlights: [
        t('Administré pipelines multi-CRM (HubSpot, Salesforce, Zoho, Pipedrive, Freshsales) con seguimiento de leads, oportunidades y cierres', 'Managed multi-CRM pipelines (HubSpot, Salesforce, Zoho, Pipedrive, Freshsales) tracking leads, opportunities, and closures'),
        t('Diseñé y ejecuté flujos de automatización de email marketing: nurturing, onboarding, re-engagement y campañas transaccionales', 'Designed and executed email marketing automation flows: nurturing, onboarding, re-engagement, and transactional campaigns'),
        t('Implementé segmentación avanzada de audiencias basada en comportamiento, lead scoring y ciclos de vida del cliente', 'Implemented advanced audience segmentation based on behavior, lead scoring, and customer lifecycle stages'),
        t('Gestioné campañas multicanal integrando CRM con plataformas de email (Mailchimp, ActiveCampaign, MailerLite, Brevo) para comunicación coherente', 'Managed multichannel campaigns integrating CRM with email platforms (Mailchimp, ActiveCampaign, MailerLite, Brevo) for consistent communication'),
        t('Generé reportes de rendimiento con métricas de apertura, CTR, conversión y ROI por campaña', 'Generated performance reports with open rates, CTR, conversion, and ROI per campaign'),
      ],
    },
  ],

  education: [
    {
      id: 1,
      institution: 'Politécnico Grancolombiano',
      degree: t('Ingeniería de Software', 'Software Engineering'),
      startDate: '2020',
      endDate: '2024',
      type: t('Pregrado', "Bachelor's Degree"),
    },
    {
      id: 2,
      institution: 'Universidad de Antioquia',
      degree: t('Desarrollo de Aplicaciones Web & Marketing Digital', 'Web Application Development & Digital Marketing'),
      startDate: '2022',
      endDate: '2022',
      type: t('Diplomado', 'Diploma'),
    },
  ],

  skills: [
    {
      category: t('Herramientas de Edición', 'Editing Tools'),
      items: ['Adobe Premiere Pro', 'DaVinci Resolve', 'After Effects', 'CapCut', 'Canva Pro'],
    },
    {
      category: t('Técnicas de Edición', 'Editing Techniques'),
      items: ['Color Correction', 'Sound Design', 'Motion Graphics', 'B-Roll', 'Subtitles', 'SEO for YouTube'],
    },
    {
      category: t('Plataformas de Redes Sociales', 'Social Media Platforms'),
      items: ['YouTube / Shorts', 'Instagram Reels', 'TikTok', t('Programación de Contenido', 'Content Scheduling'), t('Automatización', 'Automation')],
    },
    {
      category: t('IA y Productividad', 'AI & Productivity'),
      items: ['Claude', 'ChatGPT', 'GitHub Copilot', 'CapCut AI'],
    },
    {
      category: t('CRM Platforms', 'CRM Platforms'),
      items: ['HubSpot', 'Salesforce', 'Pipedrive'],
    },
    {
      category: t('Email Marketing & Automation', 'Email Marketing & Automation'),
      items: ['Mailchimp', 'ActiveCampaign'],
    },
    {
      category: t('Content Design & Publishing', 'Content Design & Publishing'),
      items: ['Adobe InDesign', 'Adobe Acrobat Pro', 'Microsoft Office', 'WordPress'],
    },
  ],

  references: [],
}
