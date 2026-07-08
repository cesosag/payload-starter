import type { CollectionConfig } from 'payload'

export const Admins: CollectionConfig = {
  slug: 'admins',
  auth: true,
  admin: {
    useAsTitle: 'username',
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'username',
          type: 'text',
        },
        {
          name: 'name',
          type: 'text',
        },
        {
          name: 'lastName',
          type: 'text',
        },
      ],
    },
  ],
}
