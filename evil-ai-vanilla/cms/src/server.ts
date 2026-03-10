import express from 'express';
import payload from 'payload';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = parseInt(process.env.PORT || '3001', 10);

const start = async (): Promise<void> => {
  // Initialize Payload CMS
  await payload.init({
    express: app,
    onInit: async (cms) => {
      cms.logger.info(`Payload Admin URL: ${cms.getAdminURL()}`);
    },
  });

  // Redirect root to admin panel
  app.get('/', (_req, res) => {
    res.redirect('/admin');
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`EVIL-AI CMS server running on port ${PORT}`);
    console.log(`Admin panel: http://localhost:${PORT}/admin`);
  });
};

start().catch((err) => {
  console.error('Failed to start CMS server:', err);
  process.exit(1);
});
