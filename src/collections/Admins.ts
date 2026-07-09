import type { CollectionConfig } from 'payload'
import {
  isAdmin,
  isSuperAdmin,
  isSuperAdminField,
  isSuperAdminOrSelf,
} from '@/collections/access/adminAccess'
import {
  prepareAdminInvitationBeforeChange,
  sendAdminInvitationAfterChange,
} from '@/collections/hooks/adminInvitation'
import {
  ensureSuperAdminBeforeChange,
  ensureSuperAdminBeforeDelete,
} from '@/collections/hooks/ensureSuperAdmin'

export const Admins: CollectionConfig = {
  slug: 'admins',
  auth: true,
  admin: {
    useAsTitle: 'fullName',
    description:
      'An invitation email will be sent so the new admin can set their own password.',
  },
  hooks: {
    beforeChange: [
      ensureSuperAdminBeforeChange,
      prepareAdminInvitationBeforeChange,
    ],
    afterChange: [sendAdminInvitationAfterChange],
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
          required: true,
        },
        {
          name: 'lastName',
          type: 'text',
          required: true,
        },
        {
          name: 'username',
          type: 'text',
        },
      ],
    },
    {
      name: 'fullName',
      type: 'text',
      virtual: true,
      hidden: true,
      hooks: {
        afterRead: [
          ({ siblingData }) => {
            return `${siblingData.name} ${siblingData.lastName}`
          },
        ],
      },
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
