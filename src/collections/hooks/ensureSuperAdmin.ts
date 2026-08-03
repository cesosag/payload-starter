import {
  APIError,
  type CollectionBeforeChangeHook,
  type CollectionBeforeDeleteHook,
  type PayloadRequest,
} from 'payload'

const SUPER_ADMIN_ROLE = 'superAdmin'

const countSuperAdmins = async (req: PayloadRequest) => {
  const { totalDocs } = await req.payload.count({
    collection: 'admins',
    where: {
      role: {
        equals: SUPER_ADMIN_ROLE,
      },
    },
    overrideAccess: true,
    req,
  })

  return totalDocs
}

export const ensureSuperAdminBeforeChange: CollectionBeforeChangeHook =
  async ({ data, operation, originalDoc, req }) => {
    if (operation === 'create') {
      const { totalDocs } = await req.payload.count({
        collection: 'admins',
        overrideAccess: true,
        req,
      })

      if (totalDocs === 0) {
        data.role = SUPER_ADMIN_ROLE
      }

      return data
    }

    const isDemotingSuperAdmin =
      operation === 'update' &&
      originalDoc?.role === SUPER_ADMIN_ROLE &&
      data != null &&
      'role' in data &&
      data.role !== SUPER_ADMIN_ROLE

    if (isDemotingSuperAdmin) {
      // No need to exclude by id: if this doc is a super admin and only one
      // exists, this is that last super admin. Avoids fail-open from id
      // type mismatches in `not_equals` queries.
      const superAdminCount = await countSuperAdmins(req)

      if (superAdminCount <= 1) {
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
      depth: 0,
      overrideAccess: true,
      req,
    })

    if (doc?.role !== SUPER_ADMIN_ROLE) return

    const superAdminCount = await countSuperAdmins(req)

    if (superAdminCount <= 1) {
      throw new APIError('Cannot delete the last super admin.', 400)
    }
  }
