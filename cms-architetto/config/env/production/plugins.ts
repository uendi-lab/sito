export default ({ env }: any) => ({
  // ── Upload: Cloudinary ──────────────────────────────────────────────────────
  upload: {
    config: {
      provider: 'cloudinary',
      providerOptions: {
        cloud_name: env('CLOUDINARY_NAME'),
        api_key: env('CLOUDINARY_KEY'),
        api_secret: env('CLOUDINARY_SECRET'),
      },
      actionOptions: {
        upload: {},
        uploadStream: {},
        delete: {},
      },
    },
  },

  // ── Email: Brevo via API HTTPS (gratuito, funziona su Render) ───────────────
  email: {
    config: {
      provider: require(require('path').join(process.cwd(), 'src/extensions/email/strapi-provider-email-brevo')),
      providerOptions: {
        apiKey: env('BREVO_API_KEY'),
        defaultFrom: env('EMAIL_FROM', 'sito.pietro.albini@gmail.com'),
        defaultFromName: 'Sito Pietro Albini',
      },
      settings: {
        defaultFrom: env('EMAIL_FROM', 'sito.pietro.albini@gmail.com'),
        defaultReplyTo: env('EMAIL_FROM', 'sito.pietro.albini@gmail.com'),
      },
    },
  },
});
