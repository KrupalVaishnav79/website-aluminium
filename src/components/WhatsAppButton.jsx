import { MessageCircle } from 'lucide-react';

const WHATSAPP_URL =
  'https://wa.me/919904708976?text=Hello%20NECTAR%20SOLUTIONS%20LLP%2C%20I%20would%20like%20to%20inquire%20about%20aluminium%20recycling%20and%20alloy%20supply.';

export default function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Chat on WhatsApp with NECTAR SOLUTIONS LLP"
      title="Chat on WhatsApp (+91 99047 08976)"
    >
      <MessageCircle size={24} strokeWidth={2.2} />
      <span className="whatsapp-float-label">WhatsApp</span>
    </a>
  );
}
