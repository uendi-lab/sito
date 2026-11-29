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

  // ── Email: Resend (via API HTTPS, funziona su Render) ───────────────────────
  email: {
    config: {
      provider: '@3xweb/strapi-provider-email-resend',
      providerOptions: {
        apiKey: env('RESEND_API_KEY'),
      },
      settings: {
        defaultFrom: env('EMAIL_FROM', 'noreply@pietroalbini.it'),
        defaultReplyTo: env('EMAIL_REPLY_TO', 'pietroalbini@icloud.com'),
      },
    },
  },
});
