const envWhatsApp =
  typeof import.meta !== 'undefined' && import.meta.env?.VITE_WHATSAPP_NUMBER
    ? String(import.meta.env.VITE_WHATSAPP_NUMBER).trim()
    : '';

export const STORE_CONFIG = {
  name: 'Gopal Sewing Machines',
  shortTagline: 'Your Trusted Sewing Machine Partner Since 1989',
  established: 1989,
  locationShort: 'Nellore, Andhra Pradesh',
  address: 'Truck Road, Gandhi Bomma, Nellore, Andhra Pradesh, India.',
  phoneDisplay: '+91 XXXXX XXXXX',
  phoneHref: 'tel:+91XXXXXXXXXX',
  /**
   * Configure via VITE_WHATSAPP_NUMBER in .env (digits only with country code, e.g. 9198XXXXXXXX).
   * Falls back to a clear placeholder so no unverified phone number is hardcoded.
   */
  whatsappNumber: envWhatsApp || '91XXXXXXXXXX',
  mapsUrl: 'https://maps.app.goo.gl/eJdyfL4HWPaS8cgW6',
  mapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4180.500067075222!2d79.98115367538094!3d14.452108380694185!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a4c8cc84bb6f361%3A0x87a74ec6f9ad878c!2sGopal%20Sewing%20Machines!5e1!3m2!1sen!2sin!4v1798337497867!5m2!1sen!2sin',
  hours: 'Monday – Saturday: 9:30 AM – 8:30 PM',
  hoursSunday: 'Sunday: Closed (Enquiries on WhatsApp)',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function getProductWhatsAppMessage(productName: string): string {
  return `Hello Gopal Sewing Machines, I am interested in ${productName}. Please share the latest price, availability and complete specifications.`;
}

export function getProductWhatsAppUrl(productName: string): string {
  return buildWhatsAppUrl(getProductWhatsAppMessage(productName));
}
