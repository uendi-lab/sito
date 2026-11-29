'use strict';

/**
 * Provider email custom per Brevo (ex Sendinblue).
 * Usa l'API HTTPS di Brevo — nessuna dipendenza extra, funziona su Render.
 */

const https = require('https');

module.exports = {
  init(options) {
    return {
      async send(emailOptions) {
        const { from, to, cc, bcc, replyTo, subject, text, html } = emailOptions;

        const toArray = (val) =>
          val ? (Array.isArray(val) ? val : [val]).map((e) => ({ email: e })) : undefined;

        const payload = JSON.stringify({
          sender: {
            name: options.defaultFromName || 'Sito Pietro Albini',
            email: from || options.defaultFrom,
          },
          to: toArray(to),
          cc: toArray(cc),
          bcc: toArray(bcc),
          replyTo: replyTo ? { email: replyTo } : undefined,
          subject,
          textContent: text,
          htmlContent: html,
        });

        return new Promise((resolve, reject) => {
          const req = https.request(
            {
              hostname: 'api.brevo.com',
              path: '/v3/smtp/email',
              method: 'POST',
              headers: {
                'api-key': options.apiKey,
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(payload),
              },
            },
            (res) => {
              let data = '';
              res.on('data', (chunk) => (data += chunk));
              res.on('end', () => {
                if (res.statusCode >= 200 && res.statusCode < 300) {
                  resolve();
                } else {
                  reject(new Error(`Brevo API error ${res.statusCode}: ${data}`));
                }
              });
            }
          );

          req.on('error', reject);
          req.write(payload);
          req.end();
        });
      },
    };
  },
};
