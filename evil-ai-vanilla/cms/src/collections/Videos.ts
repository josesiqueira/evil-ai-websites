import { CollectionConfig } from 'payload';

export const Videos: CollectionConfig = {
  slug: 'videos',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'type', 'publishDate'],
    description: 'Video embeds from YouTube, Vimeo, or external sources like Yle Areena.',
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
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'embedUrl',
      type: 'text',
      admin: {
        description: 'YouTube or Vimeo embed URL (e.g., https://www.youtube.com/embed/xxxx).',
      },
    },
    {
      name: 'externalUrl',
      type: 'text',
      admin: {
        description: 'External video link (e.g., Yle Areena). Used when embed is not available.',
      },
    },
    {
      name: 'type',
      type: 'select',
      required: true,
      defaultValue: 'youtube',
      options: [
        { label: 'YouTube', value: 'youtube' },
        { label: 'Vimeo', value: 'vimeo' },
        { label: 'External', value: 'external' },
      ],
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'publishDate',
      type: 'date',
      admin: {
        position: 'sidebar',
        date: {
          pickerAppearance: 'dayOnly',
        },
      },
    },
  ],
  timestamps: true,
};
