import type { Access, FieldAccess } from 'payload'

export const isSuperAdmin: Access = ({ req: { user } }) =>
  user?.collection === 'admins' &&
  user?.role === 'superAdmin'

export const isAdmin: Access = ({ req: { user } }) =>
  user?.collection === 'admins'

export const isSelf: Access = ({ req: { user }, id }) =>
  id === user?.id

export const isSuperAdminOrSelf: Access = (args) => {
  const { user } = args.req
  if (user) {
    return isSuperAdmin(args) || isSelf(args)
  }
  return false
}

export const isSuperAdminField: FieldAccess = ({
  req: { user },
}) =>
  user?.collection === 'admins' &&
  user?.role === 'superAdmin'
