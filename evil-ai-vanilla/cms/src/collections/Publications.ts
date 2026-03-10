import { CollectionConfig } from 'payload';

export const Publications: CollectionConfig = {
  slug: 'publications',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'authors', 'year', 'doi'],
    description: 'Research publications from the EVIL-AI team.',
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => !!user,
    update: ({ req: { user } }) => !!user,
    delete: ({ req: { user } }) => user?.role === 'admin',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'authors',
      type: 'text',
      required: true,
      admin: {
        description: 'Comma-separated list of author names.',
      },
    },
    {
      name: 'abstract',
      type: 'textarea',
      admin: {
        description: 'Publication abstract.',
      },
    },
    {
      name: 'year',
      type: 'number',
      required: true,
      min: 1900,
      max: 2100,
    },
    {
      name: 'pdfUrl',
      type: 'text',
      admin: {
        description: 'URL to the PDF file (e.g., arXiv, publisher).',
      },
    },
    {
      name: 'tags',
      type: 'array',
      fields: [
        {
          name: 'tag',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'doi',
      type: 'text',
      admin: {
        description: 'Digital Object Identifier (e.g., 10.1000/xyz123).',
      },
    },
  ],
  timestamps: true,
};
