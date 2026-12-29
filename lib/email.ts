import nodemailer from "nodemailer";
import { env } from "./env";

export async function sendVerificationEmail(to: string, url: string) {
  if (!env.SMTP_HOST || !env.SMTP_USER || !env.SMTP_PASSWORD) {
    console.info(`[cyberguardNRC] Verification email for ${to}: ${url}`);
    return;
  }

  const transport = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_SECURE,
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASSWORD },
  });

  await transport.sendMail({
    from: env.SMTP_FROM || env.SMTP_USER,
    to,
    subject: "Verify your cyberguardNRC email",
    text: `Verify your email to take part in cyberguardNRC: ${url}`,
    html: `<div style="font-family:Arial,sans-serif;line-height:1.6"><h2>Verify your cyberguardNRC email</h2><p>Use the button below to confirm your email before joining the research workflow.</p><p><a href="${url}" style="background:#101515;color:#B7E36D;padding:12px 18px;border-radius:8px;text-decoration:none">Verify email</a></p><p>This link expires automatically.</p></div>`,
  });
}
