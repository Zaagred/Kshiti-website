/**
 * Centralised Business and Contact Configuration for Kshiti Enterprises
 * Kudlur, Kushalnagar, Kodagu, Karnataka, India
 */

export interface BusinessConfig {
  brandName: string;
  brandTagline: string;
  legalName: string;
  category: string;
  town: string;
  district: string;
  state: string;
  pincode: string;
  fullAddress: string;
  primaryPhone: string;
  secondaryPhone: string;
  whatsappNumber: string; // international digits without + or spaces
  whatsappDisplay: string;
  email: string;
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  googleMapsDirectionsUrl: string;
  workingHours: {
    weekdays: string;
    sunday: string;
  };
  serviceAreas: string[];
}

export const BUSINESS_CONFIG: BusinessConfig = {
  brandName: 'Kshiti Enterprises',
  brandTagline: 'Transform Your Space. Elevate Your Interiors.',
  legalName: 'Kshiti Enterprises',
  category: 'WPC, PVC & Architectural Interior Materials',
  town: 'Kushalnagar',
  district: 'Kodagu (Coorg)',
  state: 'Karnataka',
  pincode: '571232',
  fullAddress: 'Opp. Unique Academy School, Kudlur, Kushalnagar, Kodagu, Karnataka, 571232',
  primaryPhone: '+91 94816 97176',
  secondaryPhone: '+91 94816 97176',
  whatsappNumber: '919481697176',
  whatsappDisplay: '+91 94816 97176',
  email: 'kshitihome@zohomail.in',
  googleMapsUrl: 'https://maps.google.com/?q=Opp.+Unique+Academy+School,+Kudlur,+Kushalnagar,+Kodagu,+Karnataka+571232',
  googleMapsEmbedUrl: 'https://maps.google.com/maps?q=Opp.+Unique+Academy+School,+Kudlur,+Kushalnagar,+Kodagu,+Karnataka+571232&t=&z=15&ie=UTF8&iwloc=&output=embed',
  googleMapsDirectionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Opp.+Unique+Academy+School,+Kudlur,+Kushalnagar,+Kodagu,+Karnataka+571232',
  workingHours: {
    weekdays: 'Monday – Saturday: 9:00 AM – 7:30 PM',
    sunday: 'Sunday: 10:00 AM – 2:00 PM',
  },
  serviceAreas: [
    'Somwarpet',
    'Madikeri',
    'Kushalnagar',
    'Virajpet',
    'Shanivarasanthe',
    'Sakleshpur',
    'Hassan',
    'Mysuru & Greater Karnataka',
  ],
};

/**
 * Generates an official WhatsApp click-to-chat URL with pre-filled enquiry text
 */
export function getWhatsAppUrl(productName?: string, categoryName?: string, customNote?: string): string {
  const brand = BUSINESS_CONFIG.brandName;
  let text = `Hello ${brand}, `;

  if (productName) {
    text += `I would like to enquire about ${productName}${categoryName ? ` (${categoryName})` : ''}. Please share the available options, specifications and pricing.`;
  } else if (categoryName) {
    text += `I am interested in exploring products from your "${categoryName}" range. Please share the catalogue and available finishes.`;
  } else {
    text += `I would like to enquire about your WPC, PVC and interior materials for my upcoming interior/construction project in Karnataka.`;
  }

  if (customNote) {
    text += ` Note: ${customNote}`;
  }

  return `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function getTelUrl(phone: string = BUSINESS_CONFIG.primaryPhone): string {
  return `tel:${phone.replace(/\s+/g, '')}`;
}

export function getEmailUrl(subject?: string, body?: string): string {
  const params: string[] = [];
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  const query = params.length > 0 ? `?${params.join('&')}` : '';
  return `mailto:${BUSINESS_CONFIG.email}${query}`;
}
