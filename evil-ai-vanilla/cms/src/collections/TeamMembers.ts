import { CollectionConfig } from 'payload';

export const TeamMembers: CollectionConfig = {
  slug: 'team-members',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'role', 'faculty', 'isPI', 'order'],
    description: 'Team member profiles for the EVIL-AI Research Platform.',
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => !!user,
    update: ({ req: { user } }) => !!user,
    delete: ({ req: { user } }) => user?.role === 'admin',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'role',
      type: 'text',
      required: true,
      admin: {
        description: 'Role/title (e.g., Professor, PhD Researcher, Postdoc).',
      },
    },
    {
      name: 'faculty',
      type: 'text',
      admin: {
        description: 'Faculty or department affiliation.',
      },
    },
    {
      name: 'profileUrl',
      type: 'text',
      admin: {
        description: 'Link to university profile or personal website.',
      },
    },
    {
      name: 'photo',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'order',
      type: 'number',
      required: true,
      defaultValue: 100,
      admin: {
        position: 'sidebar',
        description: 'Sort order (lower numbers appear first).',
      },
    },
    {
      name: 'isPI',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: 'Is this person a Principal Investigator?',
      },
    },
  ],
  timestamps: true,
};
