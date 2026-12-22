import nodemailer from "nodemailer";
import type { CartItem } from "@/lib/cart";
import { siteConfig } from "@/lib/site";

export type QuoteFormPayload = {
    name: string;
    email: string;
    phone: string;
    materials: string;
    length: string;
    width: string;
    height: string;
    dimensionUnit: string;
    companyName: string;
    printingSides: string;
    cardThickness: string;
    lamination: string;
    extraFinishing: string;
    message: string;
};

export type QuoteAttachment = {
    name: string;
    contentType: string;
    /** Base64-encoded file contents (without the data: prefix). */
    contentBase64: string;
};

export type QuoteEmailRequest = {
    reference: string;
    form: QuoteFormPayload;
    cartItems: CartItem[];
    attachment?: QuoteAttachment | null;
};

export type QuoteEmailResult = {
    emailSent: boolean;
    transport: "resend" | "smtp" | "none";
    to: string;
    error?: string;
};

function escapeHtml(value: unknown): string {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function display(value: string | undefined | null): string {
    return value?.trim() || "—";
}

function buildEmailContent(request: QuoteEmailRequest): {
    subject: string;
    text: string;
    html: string;
} {
    const { reference, form, cartItems, attachment } = request;
    const subject = `New Quote Request ${reference} — ${form.name}`;

    const dimensions = [
        form.length,
        form.width,
        form.height,
        form.dimensionUnit,
    ]
        .map((value) => value?.trim())
        .filter(Boolean)
        .join(" × ");

    const rows: Array<[string, string]> = [
        ["Reference", reference],
        ["Name", form.name],
        ["Email", form.email],
        ["Phone", form.phone],
        ["Company", display(form.companyName)],
        ["Materials", form.materials],
        ["Dimensions", dimensions || "—"],
        ["Printing sides", form.printingSides],
        ["Card thickness", form.cardThickness],
        ["Lamination", form.lamination],
        ["Extra finishing", form.extraFinishing],
        ["Message", display(form.message)],
        ["Attachment", attachment ? attachment.name : "None"],
    ];

    const cartLines =
        cartItems.length > 0
            ? cartItems.map(
                  (item) =>
                      `- ${item.name} (${item.category}) × ${item.quantity} — starting ${item.price}`,
              )
            : ["No products added to the cart."];

    const text = [
        `New quote request ${reference}`,
        "",
        ...rows.map(([label, value]) => `${label}: ${value}`),
        "",
        "Cart items:",
        ...cartLines,
        "",
        `Submitted from ${siteConfig.name} (${siteConfig.url})`,
    ].join("\n");

    const html = `<!doctype html>
<html lang="en">
  <head><meta charset="utf-8" /></head>
  <body style="margin:0;padding:24px;background:#f5f6fa;font-family:Arial,Helvetica,sans-serif;color:#1f2937;">
    <div style="max-width:680px;margin:0 auto;background:#ffffff;border:1px solid #e5e7eb;border-radius:14px;overflow:hidden;">
      <div style="background:#0f2f4c;padding:20px 28px;color:#ffffff;">
        <h1 style="margin:0;font-size:20px;">New Quote Request — ${escapeHtml(reference)}</h1>
        <p style="margin:6px 0 0;font-size:13px;opacity:.85;">${escapeHtml(siteConfig.name)}</p>
      </div>
      <div style="padding:24px 28px;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          <tbody>
            ${rows
                .map(
                    ([label, value]) => `<tr>
              <td style="padding:8px 12px 8px 0;color:#6b7280;width:170px;vertical-align:top;border-bottom:1px solid #f1f5f9;">${escapeHtml(label)}</td>
              <td style="padding:8px 0;color:#111827;vertical-align:top;border-bottom:1px solid #f1f5f9;white-space:pre-wrap;">${escapeHtml(value)}</td>
            </tr>`,
                )
                .join("")}
          </tbody>
        </table>

        <h2 style="margin:26px 0 10px;font-size:16px;color:#0f2f4c;">Cart Items</h2>
        <ul style="margin:0;padding-left:20px;font-size:14px;line-height:1.7;">
          ${cartLines.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}
        </ul>
      </div>
    </div>
  </body>
</html>`;

    return { subject, text, html };
}

function sanitizeFilename(name: string): string {
    return name.replace(/[^\w.\- ]+/g, "_").slice(0, 120) || "artwork";
}

function isSafeBase64(value: string): boolean {
    const cleaned = value.replace(/\s+/g, "");
    return cleaned.length > 0 && /^[A-Za-z0-9+/]+={0,2}$/.test(cleaned);
}

/** Sends the quote email via Resend or SMTP; logs when neither is configured. */
export async function sendQuoteEmail(
    request: QuoteEmailRequest,
): Promise<QuoteEmailResult> {
    const to =
        process.env.QUOTE_TO_EMAIL?.trim() || siteConfig.email;
    const replyTo = request.form.email;
    const { subject, text, html } = buildEmailContent(request);

    const attachment = request.attachment;
    const safeAttachment =
        attachment && isSafeBase64(attachment.contentBase64)
            ? {
                  name: sanitizeFilename(attachment.name),
                  contentType: attachment.contentType || "application/octet-stream",
                  contentBase64: attachment.contentBase64.replace(/\s+/g, ""),
              }
            : null;

    const resendKey = process.env.RESEND_API_KEY?.trim();

    if (resendKey) {
        const from = process.env.QUOTE_FROM_EMAIL?.trim() || "onboarding@resend.dev";

        try {
            const response = await fetch("https://api.resend.com/emails", {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${resendKey}`,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    from,
                    to: [to],
                    reply_to: replyTo,
                    subject,
                    text,
                    html,
                    attachments: safeAttachment
                        ? [
                              {
                                  filename: safeAttachment.name,
                                  content: safeAttachment.contentBase64,
                              },
                          ]
                        : undefined,
                }),
            });

            if (!response.ok) {
                throw new Error(
                    `Resend responded with ${response.status}: ${await response.text()}`,
                );
            }

            return { emailSent: true, transport: "resend", to };
        } catch (error) {
            console.error("Quote email (Resend) failed:", error);
            return {
                emailSent: false,
                transport: "resend",
                to,
                error: error instanceof Error ? error.message : "Unknown error",
            };
        }
    }

    // Support both SMTP_* and the simpler APP_EMAIL / APP_PASS pair.
    const smtpUser =
        process.env.SMTP_USER?.trim() || process.env.APP_EMAIL?.trim() || "";
    const smtpPass =
        process.env.SMTP_PASS?.trim() ||
        process.env.APP_PASS?.trim() ||
        process.env.APP_PASSWORD?.trim() ||
        "";
    const usingAppCredentials = Boolean(
        !process.env.SMTP_HOST?.trim() && smtpUser && smtpPass,
    );
    const smtpHost =
        process.env.SMTP_HOST?.trim() ||
        (usingAppCredentials ? "smtp.hostinger.com" : "");

    if (smtpHost) {
        const port = Number.parseInt(
            process.env.SMTP_PORT?.trim() || (usingAppCredentials ? "465" : "587"),
            10,
        );

        try {
            const transporter = nodemailer.createTransport({
                host: smtpHost,
                port: Number.isFinite(port) ? port : 587,
                secure: port === 465,
                auth: smtpUser
                    ? {
                          user: smtpUser,
                          pass: smtpPass,
                      }
                    : undefined,
            });

            await transporter.sendMail({
                from: process.env.QUOTE_FROM_EMAIL?.trim() || smtpUser || to,
                to,
                replyTo,
                subject,
                text,
                html,
                attachments: safeAttachment
                    ? [
                          {
                              filename: safeAttachment.name,
                              contentType: safeAttachment.contentType,
                              content: Buffer.from(
                                  safeAttachment.contentBase64,
                                  "base64",
                              ),
                          },
                      ]
                    : undefined,
            });

            return { emailSent: true, transport: "smtp", to };
        } catch (error) {
            console.error("Quote email (SMTP) failed:", error);
            return {
                emailSent: false,
                transport: "smtp",
                to,
                error: error instanceof Error ? error.message : "Unknown error",
            };
        }
    }

    // No email provider configured yet: keep the flow usable while making the
    // full request visible in server logs for manual follow-up.
    console.info(
        `[Quote ${request.reference}] Email delivery not configured; logging inquiry.\n${text}`,
    );

    return { emailSent: false, transport: "none", to };
}
