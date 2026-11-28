import { contactSchema, portfolio, type ContactValues } from "@/lib/portfolio";

// EmailJS public credentials are designed to be used in the browser.
export const emailJsConfig = {
  publicKey: "tgFxhh_0D-VYl-AAM",
  templateId: "template_g3co10w",
  serviceId: "service_bc283r1",
};

export function createContactEmailPayload(values: ContactValues) {
  const valid = contactSchema.parse(values);
  return {
    service_id: emailJsConfig.serviceId,
    template_id: emailJsConfig.templateId,
    user_id: emailJsConfig.publicKey,
    template_params: {
      name: valid.name,
      from_name: valid.name,
      email: valid.email,
      from_email: valid.email,
      reply_to: valid.email,
      subject: valid.subject,
      title: valid.subject,
      message: valid.message,
      to_name: portfolio.name,
      to_email: portfolio.email,
    },
  };
}

export async function sendContactEmail(values: ContactValues) {
  const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(createContactEmailPayload(values)),
    signal: AbortSignal.timeout(20000),
  });
  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`EmailJS could not send your message (${response.status}): ${detail}`);
  }
}