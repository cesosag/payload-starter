function requireEnv(name: string): string {
  const value = process.env[name]?.trim()
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`)
  }
  return value
}

export const env = {
  PAYLOAD_SECRET: requireEnv('PAYLOAD_SECRET'),
  SERVER_URL: requireEnv('SERVER_URL'),
  DATABASE_URL: requireEnv('DATABASE_URL'),
  RESEND_API_KEY: requireEnv('RESEND_API_KEY'),
  RESEND_FROM_EMAIL: requireEnv('RESEND_FROM_EMAIL'),
  RESEND_DEFAULT_FROM_NAME: requireEnv('RESEND_DEFAULT_FROM_NAME'),
}
