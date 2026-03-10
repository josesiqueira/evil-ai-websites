import { buildConfig } from 'payload';
import { postgresAdapter } from '@payloadcms/db-postgres';
import { lexicalEditor } from '@payloadcms/richtext-lexical';
import path from 'path';

import { Users } from './collections/Users';
import { BlogPosts } from './collections/BlogPosts';
import { Publications } from './collections/Publications';
import { Events } from './collections/Events';
import { TeamMembers } from './collections/TeamMembers';
import { Videos } from './collections/Videos';
import { NewsItems } from './collections/NewsItems';
import { Media } from './collections/Media';

export default buildConfig({
  // Admin panel configuration
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: '- EVIL-AI CMS',
    },
  },

  // Rich text editor
  editor: lexicalEditor({}),

  // Database adapter (Pukki PostgreSQL in production)
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/evil_ai',
    },
  }),

  // Collections
  collections: [
    Users,
    BlogPosts,
    Publications,
    Events,
    TeamMembers,
    Videos,
    NewsItems,
    Media,
  ],

  // CORS: allow frontend origin
  cors: [
    process.env.FRONTEND_URL || 'http://localhost:3000',
    'https://vanilla-2017976.2.rahtiapp.fi',
  ].filter(Boolean),

  // CSRF protection
  csrf: [
    process.env.FRONTEND_URL || 'http://localhost:3000',
    'https://vanilla-2017976.2.rahtiapp.fi',
  ].filter(Boolean),

  // Secret for signing JWT tokens
  secret: process.env.PAYLOAD_SECRET || 'dev-secret-change-in-production',

  // TypeScript output
  typescript: {
    outputFile: path.resolve(__dirname, 'payload-types.ts'),
  },
});
