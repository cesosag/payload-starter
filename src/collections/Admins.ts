import {
  isAdmin,
  isSuperAdmin,
  isSuperAdminField,
  isSuperAdminOrSelf,
} from '@/collections/access/adminAccess'
import {
  ensureSuperAdminBeforeChange,
  ensureSuperAdminBeforeDelete,
} from '@/collections/hooks/ensureSuperAdmin'
import type { CollectionConfig } from 'payload'

export const Admins: CollectionConfig = {
  slug: 'admins',
  auth: true,
  admin: {
    useAsTitle: 'username',
  },
  hooks: {
    beforeChange: [ensureSuperAdminBeforeChange],
    beforeDelete: [ensureSuperAdminBeforeDelete],
  },
  access: {
    create: isSuperAdmin,
    read: isAdmin,
    update: isSuperAdminOrSelf,
    delete: isSuperAdminOrSelf,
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
          name: 'username',
          type: 'text',
        },
      ],
    },
    {
      name: 'role',
      type: 'select',
      saveToJWT: true,
      access: {
        create: isSuperAdminField,
        update: isSuperAdminField,
      },
      options: [
        { label: 'Super Admin', value: 'superAdmin' },
        { label: 'Admin', value: 'admin' },
      ],
      defaultValue: 'admin',
    },
  ],
}
