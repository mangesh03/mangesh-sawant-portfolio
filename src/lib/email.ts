import emailjs from '@emailjs/browser';

export const EMAILJS_CONFIG = {
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '',
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || '',
  contactTemplateId:
    import.meta.env.VITE_EMAILJS_CONTACT_TEMPLATE_ID ||
    import.meta.env.VITE_EMAILJS_TEMPLATE_ID ||
    '',
  projectTemplateId:
    import.meta.env.VITE_EMAILJS_PROJECT_TEMPLATE_ID ||
    import.meta.env.VITE_EMAILJS_TEMPLATE_ID ||
    '',
  autoReplyTemplateId:
    import.meta.env.VITE_EMAILJS_AUTO_REPLY_TEMPLATE_ID ||
    '',
};

export const getEmailJsMissingKeys = () => {
  const missing: string[] = [];

  if (!EMAILJS_CONFIG.publicKey) missing.push('VITE_EMAILJS_PUBLIC_KEY');
  if (!EMAILJS_CONFIG.serviceId) missing.push('VITE_EMAILJS_SERVICE_ID');
  if (!EMAILJS_CONFIG.contactTemplateId) missing.push('VITE_EMAILJS_CONTACT_TEMPLATE_ID');
  if (!EMAILJS_CONFIG.projectTemplateId) missing.push('VITE_EMAILJS_PROJECT_TEMPLATE_ID');

  return missing;
};

export const isEmailJsConfigured = () => getEmailJsMissingKeys().length === 0;

export const sendEmailJs = async (
  templateId: string,
  templateParams: Record<string, string | number>
) => {
  if (!EMAILJS_CONFIG.publicKey || !EMAILJS_CONFIG.serviceId || !templateId) {
    throw new Error(
      'EmailJS is not configured. Add VITE_EMAILJS_PUBLIC_KEY, VITE_EMAILJS_SERVICE_ID, and template IDs in your .env file.'
    );
  }

  emailjs.init({ publicKey: EMAILJS_CONFIG.publicKey });

  return emailjs.send(EMAILJS_CONFIG.serviceId, templateId, templateParams, {
    publicKey: EMAILJS_CONFIG.publicKey,
  });
};
