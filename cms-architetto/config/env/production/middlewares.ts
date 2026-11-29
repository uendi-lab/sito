export default [
  'strapi::logger',
  'strapi::errors',
  {
    name: 'strapi::security',
    config: {
      contentSecurityPolicy: {
        useDefaults: true,
        directives: {
          'connect-src': ["'self'", 'https:'],
          // Permette il caricamento di immagini da Cloudinary
          'img-src': ["'self'", 'data:', 'blob:', 'res.cloudinary.com'],
          'media-src': ["'self'", 'data:', 'blob:', 'res.cloudinary.com'],
          upgradeInsecureRequests: null,
        },
      },
    },
  },
  {
    name: 'strapi::cors',
    config: {
      // Domini autorizzati a comunicare con Strapi
      origin: [
        'https://pietroalbini.it',
        'https://www.pietroalbini.it',
        'https://sito-pietro-albini.pages.dev',
        'http://localhost:3000',
        'http://localhost:8080',
        'http://127.0.0.1:5500',
      ],
    },
  },
  'strapi::poweredBy',
  'strapi::query',
  'strapi::body',
  'strapi::session',
  'strapi::favicon',
  'strapi::public',
];
