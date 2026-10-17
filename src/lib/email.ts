import emailjs from "@emailjs/browser";

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined;
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined;
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined;

export const recaptchaSiteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY as
  | string
  | undefined;

export const emailConfigured = Boolean(
  serviceId && templateId && publicKey && recaptchaSiteKey,
);

export type InquiryPayload = {
  name: string;
  company: string;
  email: string;
  phone: string;
  message: string;
};

/**
 * Sends the inquiry through EmailJS.
 * EmailJS verifies `g-recaptcha-response` on its server using the secret key
 * you saved in the template's Settings tab. The secret never lives in this app.
 */
export function sendInquiry(data: InquiryPayload, captchaToken: string) {
  if (!serviceId || !templateId || !publicKey) {
    return Promise.reject(new Error("EmailJS is not configured"));
  }
  return emailjs.send(
    serviceId,
    templateId,
    {
      ...data,
      // Used by {{time}} in the EmailJS template (shown in the sender's local timezone)
      time: new Date().toLocaleString("en-GB", {
        dateStyle: "long",
        timeStyle: "short",
      }),
      "g-recaptcha-response": captchaToken,
    },
    { publicKey },
  );
}
