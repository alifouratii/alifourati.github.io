// actions/sendEmail.ts
"use server";

import nodemailer from "nodemailer";
import { validateString, getErrorMessage } from "@/lib/utils";

/**
 * ⚙️ Transport SMTP pour Outlook (Hotmail/Outlook.com)
 * - Aucune 2FA requise tant que tu ne l'actives pas.
 * - Sur comptes Microsoft 365 (pro), l'auth simple peut être désactivée.
 */
const transporter = nodemailer.createTransport({
  host: "smtp-mail.outlook.com",
  port: 587,       // STARTTLS
  secure: false,   // false = STARTTLS (TLS sera négocié)
  auth: {
    user: "alinoreplay@outlook.com",    // ex: alinoreplay@outlook.com
    pass: "ali20512520", // ⚠️ mot de passe en variable d'env
  },
});

/**
 * 📨 Action serveur: envoi d'email depuis le formulaire de contact
 * - From = ton Outlook (authentifié)
 * - To   = ton Gmail (réception)
 * - Reply-To = email du visiteur (pour répondre directement)
 */
export async function sendEmail(formData: FormData) {
  // ✅ Récupération + validation serveur (anti-spam basique)
  const senderEmail = formData.get("senderEmail")?.toString() ?? "";
  const message = formData.get("message")?.toString() ?? "";

  if (!validateString(senderEmail, 500)) {
    return { error: "Invalid sender email" };
  }
  if (!validateString(message, 5000)) {
    return { error: "Invalid message" };
  }

  try {
    // ✉️ Envoi de l'email
    const info = await transporter.sendMail({
      from: `"Ali Portfolio" <${process.env.OUTLOOK_EMAIL}>`,
      to: "fouratiali707@gmail.com",
      subject: "Message from portfolio contact form",
      text: `From: ${senderEmail}\n\n${message}`,
      html: `
        <div style="font-family:Arial,sans-serif;line-height:1.6">
          <p><strong>From:</strong> ${senderEmail}</p>
          <p>${message.replace(/\n/g, "<br/>")}</p>
        </div>
      `,
      replyTo: senderEmail,
    });

    return { success: true, id: info.messageId };
  } catch (error: any) {
    // 🔎 Retour d'erreur lisible
    return { error: getErrorMessage(error) || error.message || "Failed to send email" };
  }
}
