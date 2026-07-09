import crypto from 'node:crypto'
import type {
  CollectionAfterChangeHook,
  CollectionBeforeChangeHook,
} from 'payload'
import {
  buildAdminInvitationHtml,
  buildAdminInvitationSubject,
} from '@/emails/adminInvitationEmail'
import { env } from '@/env'

const INVITATION_EXPIRATION_MS = 7 * 24 * 60 * 60 * 1000

export const prepareAdminInvitationBeforeChange: CollectionBeforeChangeHook =
  async ({ data, operation, req }) => {
    if (operation !== 'create') {
      return data
    }

    const { totalDocs } = await req.payload.count({
      collection: 'admins',
      req,
    })

    if (totalDocs === 0) {
      return data
    }

    data.password = crypto.randomBytes(32).toString('hex')
    req.context.sendAdminInvitation = true

    return data
  }

export const sendAdminInvitationAfterChange: CollectionAfterChangeHook =
  async ({ doc, operation, req }) => {
    if (
      operation !== 'create' ||
      !req.context.sendAdminInvitation
    ) {
      return doc
    }

    if (!doc.email) {
      req.payload.logger.error(
        { adminId: doc.id },
        'Cannot send admin invitation without an email address',
      )
      return doc
    }

    try {
      const token = await req.payload.forgotPassword({
        collection: 'admins',
        data: { email: doc.email },
        disableEmail: true,
        expiration: INVITATION_EXPIRATION_MS,
        req,
      })

      if (!token) {
        req.payload.logger.error(
          { email: doc.email },
          'Failed to generate admin invitation token',
        )
        return doc
      }

      const resetUrl = `${env.SERVER_URL}/admin/reset/${token}`

      await req.payload.sendEmail({
        to: doc.email,
        subject: buildAdminInvitationSubject({
          name: doc.name,
        }),
        html: buildAdminInvitationHtml({
          name: doc.name,
          resetUrl,
        }),
      })
    } catch (error) {
      req.payload.logger.error(
        { err: error, email: doc.email, adminId: doc.id },
        'Failed to send admin invitation email',
      )
    }

    return doc
  }
