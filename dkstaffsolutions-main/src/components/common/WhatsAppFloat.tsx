import { FaWhatsapp } from 'react-icons/fa';
import { SITE_PHONE } from '../../utils/constants';

const WHATSAPP_MESSAGE = 'Hello DK IT Staffing, I would like to know more about your IT career support services.';

export default function WhatsAppFloat() {
  const phoneNumber = SITE_PHONE.replace(/\D/g, '') || '+919381690958'; // Default number if SITE_PHONE is not set
  const href = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  return (
    <a
      className="whatsapp-float"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with DK IT Staffing on WhatsApp"
    >
      <FaWhatsapp />
    </a>
  );
}
