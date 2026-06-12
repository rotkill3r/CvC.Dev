function t(es, en) {
  return { es, en }
}

export const videoProjects = [
  {
    id: 'gladstone',
    videoId: 'upV0KZc28xQ',
    client: 'Gladstone Associates Provident',
    title: t('Video Corporativo', 'Corporate Video'),
    duration: '2:45',
    tech: ['Adobe Premiere Pro', 'DaVinci Resolve', 'After Effects'],
    description: t(
      'Video institucional que comunica la solidez y experiencia de Gladstone en el mercado financiero, con una narrativa visual corporativa y acabado profesional.',
      'Institutional video communicating Gladstone\'s strength and expertise in the financial market, with a corporate visual narrative and professional finish.'
    ),
  },
  {
    id: 'lgm',
    videoId: 'iCOW4DUiVR8',
    client: 'Lean Green Lead Machine',
    title: t('Video Institucional', 'Institutional Video'),
    duration: '2:30',
    tech: ['Adobe Premiere Pro', 'DaVinci Resolve', 'After Effects', 'Sound Design'],
    description: t(
      'Video promocional que destaca la propuesta de valor de Lean Green Lead Machine en sostenibilidad, con narrativa dinámica y diseño de sonido inmersivo.',
      'Promotional video highlighting Lean Green Lead Machine\'s sustainability value proposition, with dynamic narrative and immersive sound design.'
    ),
  },
  {
    id: 'atfx',
    videoId: 'hFnqjegA6yM',
    client: 'ATFX',
    title: t('Video Comercial', 'Commercial Video'),
    duration: '3:10',
    tech: ['Adobe Premiere Pro', 'After Effects', 'Motion Graphics', 'Color Correction'],
    description: t(
      'Pieza comercial para ATFX dirigida a una audiencia de trading internacional, con gráficos animados, visualización de datos y corrección de color corporativa.',
      'Commercial piece for ATFX targeting an international trading audience, with animated graphics, data visualization, and corporate color grading.'
    ),
  },
  {
    id: 'owngold',
    videoId: 'u_YH0mBXOMM',
    client: 'OwnGold',
    title: t('Video de Marca', 'Brand Video'),
    duration: '2:55',
    tech: ['Adobe Premiere Pro', 'DaVinci Resolve', 'After Effects', 'Canva Pro'],
    description: t(
      'Video de marca premium que posiciona el oro como activo de inversión, con estética elegante, gradientes dorados y tipografía sofisticada.',
      'Premium brand video positioning gold as an investment asset, with elegant aesthetics, gold gradients, and sophisticated typography.'
    ),
  },
]
