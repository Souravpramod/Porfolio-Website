import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
});

export async function sendContactEmail({ name, email, subject, message }) {
  if (!process.env.MAIL_USER || !process.env.MAIL_PASS) return; // email not configured, skip

  await transporter.sendMail({
    from: `"Portfolio Contact" <${process.env.MAIL_USER}>`,
    to: process.env.MAIL_TO || process.env.MAIL_USER,
    replyTo: email,
    subject: `Portfolio: ${subject || 'New message'} (from ${name})`,
    text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
  });
}