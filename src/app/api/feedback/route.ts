import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

// Recipient email address for complaints and suggestions
const DEFAULT_RECIPIENT = "info.medeocoffee@gmail.com";

interface FeedbackPayload {
  fullName?: string;
  visitDate?: string;
  orderDetails?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body: FeedbackPayload = await request.json();

    const fullName = body.fullName?.trim();
    const visitDate = body.visitDate?.trim();
    const orderDetails = body.orderDetails?.trim();
    const message = body.message?.trim();

    // Validate required fields
    if (!fullName || !visitDate || !orderDetails || !message) {
      return NextResponse.json(
        { error: "Все поля обязательны для заполнения" },
        { status: 400 }
      );
    }

    const recipientEmail = process.env.FEEDBACK_RECIPIENT_EMAIL || DEFAULT_RECIPIENT;
    const submissionDate = new Date().toLocaleString("ru-RU", {
      timeZone: "Europe/Moscow",
      dateStyle: "full",
      timeStyle: "short",
    });

    const emailSubject = `Новое обращение из книги жалоб и предложений: ${fullName}`;

    const textContent = `
Электронная книга жалоб и предложений — MEDEO Coffee
--------------------------------------------------
Дата отправки: ${submissionDate}
ФИО: ${fullName}
Дата посещения: ${visitDate}
Что заказывали: ${orderDetails}

Текст обращения / жалобы / предложения:
${message}
--------------------------------------------------
`;

    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f4f4f5; margin: 0; padding: 24px; color: #111111; }
    .card { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e4e4e7; box-shadow: 0 4px 20px rgba(0,0,0,0.05); }
    .header { background-color: #111111; color: #FFC700; padding: 24px; text-align: center; }
    .header h1 { margin: 0; font-size: 20px; font-weight: 800; letter-spacing: 0.5px; }
    .content { padding: 28px; }
    .field { margin-bottom: 20px; }
    .label { font-size: 11px; text-transform: uppercase; font-weight: 700; color: #71717a; letter-spacing: 0.5px; margin-bottom: 4px; }
    .value { font-size: 15px; font-weight: 500; color: #18181b; line-height: 1.5; }
    .message-box { background: #fafafa; border: 1px solid #e4e4e7; border-left: 4px solid #FFC700; padding: 16px; border-radius: 8px; font-size: 15px; line-height: 1.6; white-space: pre-wrap; color: #27272a; }
    .footer { padding: 16px 28px; background: #fafafa; border-top: 1px solid #f4f4f5; text-align: center; font-size: 12px; color: #a1a1aa; }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <h1>MEDEO COFFEE</h1>
      <p style="margin: 4px 0 0 0; font-size: 13px; color: #FAF8F5; opacity: 0.8;">Электронная книга жалоб и предложений</p>
    </div>
    <div class="content">
      <div class="field">
        <div class="label">ФИО Гостя</div>
        <div class="value">${escapeHtml(fullName)}</div>
      </div>
      <div class="field">
        <div class="label">Дата посещения кофейни</div>
        <div class="value">${escapeHtml(visitDate)}</div>
      </div>
      <div class="field">
        <div class="label">Что заказывали</div>
        <div class="value">${escapeHtml(orderDetails)}</div>
      </div>
      <div class="field">
        <div class="label">Текст обращения / жалобы / предложения</div>
        <div class="message-box">${escapeHtml(message)}</div>
      </div>
    </div>
    <div class="footer">
      Обращение отправлено через сайт MEDEO: ${submissionDate}
    </div>
  </div>
</body>
</html>
`;

    const smtpHost = process.env.SMTP_HOST;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    if (smtpHost && smtpUser && smtpPass) {
      const port = Number(process.env.SMTP_PORT) || 465;
      const isSecure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465;

      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port,
        secure: isSecure,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: process.env.SMTP_FROM || `"MEDEO Обратная связь" <${smtpUser}>`,
        to: recipientEmail,
        replyTo: process.env.SMTP_REPLY_TO || undefined,
        subject: emailSubject,
        text: textContent,
        html: htmlContent,
      });

      console.log(`[Feedback] Email successfully sent to ${recipientEmail}`);
    } else {
      // If SMTP is not yet configured, log payload safely for development/demo
      console.log(`[Feedback] SMTP not configured. Target recipient is: ${recipientEmail}`);
      console.log(`[Feedback] Received submission from ${fullName} (Visit: ${visitDate})`);
      console.log(`[Feedback] Order: ${orderDetails}`);
      console.log(`[Feedback] Message:\n${message}`);
    }

    return NextResponse.json({
      success: true,
      message: "Ваше обращение отправлено",
    });
  } catch (error) {
    console.error("[Feedback API Error]:", error);
    return NextResponse.json(
      { error: "Произошла ошибка при отправке обращения. Пожалуйста, попробуйте позже." },
      { status: 500 }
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
