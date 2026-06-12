function t(es, en) {
  return { es, en }
}

export const emailTemplates = [
  {
    id: 'newsletter-corp',
    platform: 'Mailchimp',
    title: t('Newsletter Corporativo', 'Corporate Newsletter'),
    image: 'https://live-content-worker.stripocdn.email/media/template/14142/web-1797165.jpg?v=1779266071',
    description: t(
      'Plantilla profesional para comunicaciones corporativas mensuales con secciones de noticias, artículos destacados y CTA.',
      'Professional template for monthly corporate communications with news sections, featured articles, and CTA.'
    ),
    url: 'https://stripo.email/templates/type/newsletters/',
  },
  {
    id: 'welcome',
    platform: 'ActiveCampaign',
    title: t('Welcome Email — Onboarding', 'Welcome Email — Onboarding'),
    image: 'https://live-content-worker.stripocdn.email/media/template/14539/web-3845134.jpg?v=1779355602',
    description: t(
      'Serie de bienvenida automatizada con flujo de onboarding, presentación de valores y primer CTA de activación.',
      'Automated welcome series with onboarding flow, value proposition, and first activation CTA.'
    ),
    url: 'https://stripo.email/templates/type/welcome/',
  },
  {
    id: 'abandoned-cart',
    platform: 'Mailchimp',
    title: t('Carrito Abandonado', 'Abandoned Cart'),
    image: 'https://live-content-worker.stripocdn.email/media/template/14545/web-3870737.jpg?v=1779355619',
    description: t(
      'Email de recuperación con recordatorio visual del producto, prueba social y descuento por tiempo limitado.',
      'Recovery email with visual product reminder, social proof, and limited-time discount.'
    ),
    url: 'https://stripo.email/templates/type/abandoned-cart/',
  },
  {
    id: 're-engagement',
    platform: 'ActiveCampaign',
    title: t('Re-engagement — Win Back', 'Re-engagement — Win Back'),
    image: 'https://live-content-worker.stripocdn.email/media/template/14097/web-1731956.jpg?v=1779266035',
    description: t(
      'Campaña de re-activación para suscriptores inactivos con contenido exclusivo y encuesta de preferencias.',
      'Re-activation campaign for inactive subscribers with exclusive content and preference survey.'
    ),
    url: 'https://stripo.email/templates/type/retargeting/',
  },
  {
    id: 'transactional',
    platform: 'Brevo',
    title: t('Transactional — Confirmación', 'Transactional — Confirmation'),
    image: 'https://live-content-worker.stripocdn.email/media/template/14405/web-2578052.jpg?v=1779266633',
    description: t(
      'Email transaccional de confirmación con resumen de pedido, seguimiento y recomendaciones personalizadas.',
      'Transactional confirmation email with order summary, tracking, and personalized recommendations.'
    ),
    url: 'https://stripo.email/templates/type/order/',
  },
  {
    id: 'promo',
    platform: 'Mailchimp',
    title: t('Campaña Promocional', 'Promotional Campaign'),
    image: 'https://live-content-worker.stripocdn.email/media/template/13744/web-1543880.jpg?v=1779265674',
    description: t(
      'Template promocional con diseño llamativo, oferta destacada, contador regresivo y múltiples CTAs.',
      'Promotional template with eye-catching design, featured offer, countdown timer, and multiple CTAs.'
    ),
    url: 'https://stripo.email/templates/type/promo/',
  },
]
