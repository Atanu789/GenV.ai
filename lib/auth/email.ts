import nodemailer from "nodemailer";

type SendMagicLinkInput = {
  email: string;
  magicLink: string;
};

export async function sendMagicLinkEmail({ email, magicLink }: SendMagicLinkInput) {
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASS;
  const host = process.env.EMAIL_SERVER_HOST || "smtp.gmail.com";
  const port = Number(process.env.EMAIL_SERVER_PORT || 587);
  const from = process.env.EMAIL_FROM || `GenV.ai <${user}>`;

  if (!user || !pass) {
    throw new Error("Missing EMAIL_USER or EMAIL_PASS. Add your Gmail address and app password to .env.local and .env.");
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from,
    to: email,
    subject: "Your GenV.ai sign-in link",
    text: `Open this link to sign in to GenV.ai: ${magicLink}`,
    html: createMagicLinkHtml({ email, magicLink }),
  });
}

function createMagicLinkHtml({ email, magicLink }: SendMagicLinkInput) {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Your GenV.ai sign-in link</title>
  </head>
  <body style="margin:0;background:#09090b;color:#f4f4f5;font-family:Inter,Arial,sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#09090b;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;border:1px solid rgba(255,255,255,0.12);border-radius:18px;background:#111113;overflow:hidden;">
            <tr>
              <td style="padding:28px 28px 18px;">
                <div style="display:inline-block;padding:9px 12px;border-radius:10px;background:#2563eb;color:#ffffff;font-size:14px;font-weight:700;">GenV.ai</div>
                <h1 style="margin:28px 0 10px;color:#ffffff;font-size:30px;line-height:1.15;font-weight:750;">Sign in to your video studio</h1>
                <p style="margin:0;color:#a1a1aa;font-size:15px;line-height:1.65;">Click the secure button below to open GenV.ai. This magic link expires in 15 minutes.</p>
              </td>
            </tr>
            <tr>
              <td style="padding:10px 28px 4px;">
                <a href="${magicLink}" style="display:block;text-align:center;border-radius:12px;background:#3b82f6;color:#ffffff;text-decoration:none;font-size:15px;font-weight:700;padding:15px 18px;">Open GenV.ai</a>
              </td>
            </tr>
            <tr>
              <td style="padding:20px 28px 28px;">
                <p style="margin:0 0 14px;color:#71717a;font-size:13px;line-height:1.6;">Signing in as <strong style="color:#d4d4d8;">${escapeHtml(email)}</strong></p>
                <p style="margin:0;color:#71717a;font-size:12px;line-height:1.6;">If the button does not work, copy and paste this link into your browser:</p>
                <p style="margin:8px 0 0;word-break:break-all;color:#93c5fd;font-size:12px;line-height:1.6;">${escapeHtml(magicLink)}</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function escapeHtml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}
