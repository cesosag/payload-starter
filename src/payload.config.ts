import sharp from 'sharp'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { buildConfig } from 'payload'
import { resendAdapter } from '@payloadcms/email-resend'
import { Admins, Users } from '@/collections'
import { env } from '@/env'
import { migrations } from '@/migrations'

export default buildConfig({
  admin: {
    user: Admins.slug,
  },
  editor: lexicalEditor(),
  collections: [Admins, Users],
  secret: env.PAYLOAD_SECRET,
  serverURL: env.SERVER_URL,
  csrf: [env.SERVER_URL],
  db: postgresAdapter({
    pool: {
      connectionString: env.DATABASE_URL,
    },
    prodMigrations: migrations,
  }),
  sharp,
  email: resendAdapter({
    apiKey: env.RESEND_API_KEY,
    defaultFromAddress: env.RESEND_FROM_EMAIL,
    defaultFromName: env.RESEND_DEFAULT_FROM_NAME,
  }),
})
