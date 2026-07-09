type AdminInvitationEmailArgs = {
  name: string
  resetUrl: string
}

export const buildAdminInvitationSubject = ({
  name,
}: Pick<AdminInvitationEmailArgs, 'name'>) => {
  return `You've been invited, ${name}`
}

export const buildAdminInvitationHtml = ({
  name,
  resetUrl,
}: AdminInvitationEmailArgs) => {
  return `
    <!doctype html>
    <html lang="en">
      <body style="margin:0;padding:0;background-color:#f4f4f5;font-family:Arial,sans-serif;color:#18181b;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f4f4f5;padding:32px 16px;">
          <tr>
            <td align="center">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background-color:#ffffff;border-radius:12px;padding:32px;">
                <tr>
                  <td>
                    <h1 style="margin:0 0 16px;font-size:24px;line-height:1.3;">Welcome to Compare Property</h1>
                    <p style="margin:0 0 16px;font-size:16px;line-height:1.5;">
                      Hi ${name},
                    </p>
                    <p style="margin:0 0 24px;font-size:16px;line-height:1.5;">
                      You've been invited to join Compare Property as an admin. Click the button below to set your password and access the admin panel.
                    </p>
                    <p style="margin:0 0 24px;">
                      <a href="${resetUrl}" style="display:inline-block;background-color:#18181b;color:#ffffff;text-decoration:none;font-size:16px;font-weight:600;padding:12px 20px;border-radius:999px;">
                        Set your password
                      </a>
                    </p>
                    <p style="margin:0 0 16px;font-size:14px;line-height:1.5;color:#52525b;">
                      If the button doesn't work, copy and paste this link into your browser:
                    </p>
                    <p style="margin:0 0 24px;font-size:14px;line-height:1.5;word-break:break-all;">
                      <a href="${resetUrl}" style="color:#18181b;">${resetUrl}</a>
                    </p>
                    <p style="margin:0;font-size:14px;line-height:1.5;color:#71717a;">
                      This invitation link expires in 7 days. If you weren't expecting this email, you can ignore it.
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `.trim()
}
