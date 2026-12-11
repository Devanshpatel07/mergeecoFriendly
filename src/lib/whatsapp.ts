export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP || '919303744922';
export const CONTACT_EMAIL = 'mergeecofriendlypvt@gmail.com';

interface WhatsAppOrderParams {
  productName: string;
  category?: string;
  size?: string;
  quantity?: string | number;
  customerName?: string;
}

export function buildWhatsAppOrderUrl(params: WhatsAppOrderParams): string {
  const lines = [
    '*Hello Merge Eco-Friendly!*',
    'I would like to place an order / inquire about:',
    `• *Product:* ${params.productName}`,
  ];

  if (params.category) {
    lines.push(`• *Category:* ${params.category}`);
  }
  if (params.size) {
    lines.push(`• *Size / Pack:* ${params.size}`);
  }
  if (params.quantity) {
    lines.push(`• *Estimated Quantity:* ${params.quantity}`);
  }
  if (params.customerName) {
    lines.push(`• *From:* ${params.customerName}`);
  }

  lines.push('');
  lines.push('Please share the wholesale pricing and dispatch timeline. Thank you!');

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildWhatsAppQuoteUrl(data: {
  name: string;
  businessName?: string;
  phone: string;
  category: string;
  quantityRange: string;
  message?: string;
}): string {
  const lines = [
    '*Quote Request — Merge Eco-Friendly Pvt. Ltd.*',
    `• *Name:* ${data.name}`,
  ];

  if (data.businessName) {
    lines.push(`• *Business:* ${data.businessName}`);
  }
  lines.push(`• *Phone:* ${data.phone}`);
  lines.push(`• *Category:* ${data.category}`);
  lines.push(`• *Quantity:* ${data.quantityRange}`);

  if (data.message) {
    lines.push(`• *Notes:* ${data.message}`);
  }

  lines.push('');
  lines.push('Kindly provide a formal quote and delivery estimate. Thank you!');

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export interface CartOrderPayload {
  items: { name: string; quantity: number; unit: string; price: number | null; note?: string }[];
  customer: {
    name: string;
    phone: string;
    city: string;
    notes?: string;
  };
}

function formatCartOrderLines(payload: CartOrderPayload): string {
  const lines = ['Hello Merge Eco-Friendly! I would like to place an order:'];

  payload.items.forEach((item, idx) => {
    const noteSuffix = item.note ? ` (${item.note})` : '';
    const unitLabel = item.quantity === 1 ? item.unit : item.unit === 'unit' ? 'units' : item.unit;
    const priceSuffix =
      item.price !== null ? ` — ₹${(item.price * item.quantity).toLocaleString('en-IN')}` : '';
    lines.push(`${idx + 1}. ${item.name}${noteSuffix} - Qty: ${item.quantity} ${unitLabel}${priceSuffix}`);
  });

  lines.push('');
  lines.push(`Name: ${payload.customer.name}`);
  lines.push(`Phone: ${payload.customer.phone}`);
  lines.push(`City: ${payload.customer.city}`);
  if (payload.customer.notes?.trim()) {
    lines.push(`Notes: ${payload.customer.notes.trim()}`);
  }

  return lines.join('\n');
}

export function buildCartWhatsAppUrl(payload: CartOrderPayload): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(formatCartOrderLines(payload))}`;
}

export function buildCartMailtoUrl(payload: CartOrderPayload): string {
  const subject = `Order Quote Request — ${payload.customer.name} (${payload.customer.city})`;
  const body = formatCartOrderLines(payload);
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
