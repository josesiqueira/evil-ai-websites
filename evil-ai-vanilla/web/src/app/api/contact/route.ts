import { NextRequest } from "next/server";
import nodemailer from "nodemailer";

const PI_RECIPIENT_EMAILS = [
  "henri.pirkkalainen@tuni.fi",
  "pekka.abrahamsson@tuni.fi",
  "johanna.virkki@tuni.fi",
];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, message } = body;

    // Validate input
    if (!name || !email || !message) {
      return new Response(
        JSON.stringify({ error: "Name, email, and message are required." }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return new Response(
        JSON.stringify({ error: "Please provide a valid email address." }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }
      );
    }

    // Check if SMTP is configured
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = process.env.SMTP_PORT;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    if (smtpHost && smtpPort && smtpUser && smtpPass) {
      // Send email via SMTP
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: parseInt(smtpPort, 10),
        secure: parseInt(smtpPort, 10) === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"EVIL-AI Contact Form" <${smtpUser}>`,
        to: PI_RECIPIENT_EMAILS.join(", "),
        replyTo: email,
        subject: `[EVIL-AI Contact] Message from ${name}`,
        text: `
Name: ${name}
Email: ${email}

Message:
${message}
        `.trim(),
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #dc2626;">New Contact Form Submission</h2>
            <p><strong>Name:</strong> ${escapeHtml(name)}</p>
            <p><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
            <hr style="border: 1px solid #333;" />
            <h3>Message:</h3>
            <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
            <hr style="border: 1px solid #333;" />
            <p style="color: #888; font-size: 12px;">
              This message was sent via the EVIL-AI website contact form.
            </p>
          </div>
        `.trim(),
      });

      console.log(`Contact form email sent from ${email} (${name})`);
      return new Response(
        JSON.stringify({ success: true, message: "Message sent successfully." }),
        {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }
      );
    } else {
      // Fallback: log to console when SMTP is not configured
      console.log("=== EVIL-AI Contact Form Submission ===");
      console.log(`Name: ${name}`);
      console.log(`Email: ${email}`);
      console.log(`Message: ${message}`);
      console.log("=======================================");
      console.log(
        "Note: SMTP not configured. Set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS environment variables to enable email delivery."
      );

      return new Response(
        JSON.stringify({
          success: true,
          message:
            "Message received. Note: Email delivery is not currently configured. Please contact us directly via the email addresses listed on the contact page.",
        }),
        {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }
      );
    }
  } catch (error) {
    console.error("Contact form error:", error);
    return new Response(
      JSON.stringify({
        error: "Failed to send message. Please try again later.",
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
