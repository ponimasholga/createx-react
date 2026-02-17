export default ({ env }) => ({
  email: {
    config: {
      provider: 'nodemailer',
      providerOptions: {
        host: env('SMTP_HOST', 'smtp.gmail.com'),
        port: env.int('SMTP_PORT', 587),
        auth: {
          user: env('SMTP_USERNAME'),
          pass: env('SMTP_PASSWORD'),
        },
        secure: env.bool('SMTP_SECURE', false),
        requireTLS: env.bool('SMTP_TLS', true),
      },
      settings: {
        defaultFrom: env('EMAIL_FROM', 'noreply@yourdomain.com'),
        defaultReplyTo: env('EMAIL_REPLY_TO', 'support@yourdomain.com'),
      },
    },
  },
});