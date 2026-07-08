import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  admin: {
    useAsTitle: 'fullName',
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'name',
          type: 'text',
        },
        {
          name: 'lastName',
          type: 'text',
        },
        {
          name: 'fullName',
          type: 'text',
          virtual: true,
          hooks: {
            afterRead: [
              ({ siblingData }) => {
                return `${siblingData.name} ${siblingData.lastName}`
              },
            ],
          },
        },
      ],
    },
  ],
}
