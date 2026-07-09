import {
  APIError,
  type CollectionBeforeChangeHook,
  type CollectionBeforeDeleteHook,
  type PayloadRequest,
} from 'payload'

const SUPER_ADMIN_ROLE = 'superAdmin'

const countOtherSuperAdmins = async (
  req: PayloadRequest,
  excludeId: string | number,
) => {
  const { totalDocs } = await req.payload.count({
    collection: 'admins',
    where: {
      and: [
        { role: { equals: SUPER_ADMIN_ROLE } },
        { id: { not_equals: excludeId } },
      ],
    },
    req,
  })

  return totalDocs
}

export const ensureSuperAdminBeforeChange: CollectionBeforeChangeHook =
  async ({ data, operation, originalDoc, req }) => {
    if (operation === 'create') {
      const { totalDocs } = await req.payload.count({
        collection: 'admins',
        req,
      })

      if (totalDocs === 0) {
        data.role = SUPER_ADMIN_ROLE
      }

      return data
    }

    if (
      operation === 'update' &&
      originalDoc?.role === SUPER_ADMIN_ROLE &&
      data?.role &&
      data.role !== SUPER_ADMIN_ROLE
    ) {
      const others = await countOtherSuperAdmins(req, originalDoc.id)

      if (others === 0) {
        throw new APIError('Cannot demote the last super admin.', 400)
      }
    }

    return data
  }

export const ensureSuperAdminBeforeDelete: CollectionBeforeDeleteHook =
  async ({ id, req }) => {
    const doc = await req.payload.findByID({
      collection: 'admins',
      id,
      req,
    })

    if (doc?.role !== SUPER_ADMIN_ROLE) return

    const others = await countOtherSuperAdmins(req, id)

    if (others === 0) {
      throw new APIError('Cannot delete the last super admin.', 400)
    }
  }
