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
      <svg
        width="26"
        height="26"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M16 3C8.82 3 3 8.82 3 16C3 18.46 3.69 20.76 4.88 22.73L3.1 29L9.54 27.26C11.45 28.36 13.65 29 16 29C23.18 29 29 23.18 29 16C29 8.82 23.18 3 16 3ZM16 26.6C13.94 26.6 12.01 26.01 10.38 24.99L9.98 24.74L6.16 25.77L7.21 22.05L6.93 21.63C5.8 19.93 5.2 17.99 5.2 16C5.2 10.04 10.04 5.2 16 5.2C21.96 5.2 26.8 10.04 26.8 16C26.8 21.96 21.96 26.8 16 26.8V26.6ZM21.92 18.69C21.6 18.53 20.01 17.75 19.71 17.64C19.42 17.53 19.2 17.48 18.99 17.8C18.78 18.12 18.16 18.85 17.97 19.06C17.79 19.28 17.6 19.3 17.28 19.14C16.96 18.98 15.92 18.64 14.69 17.54C13.73 16.69 13.09 15.63 12.9 15.31C12.71 14.99 12.88 14.81 13.04 14.65C13.19 14.51 13.36 14.28 13.52 14.09C13.68 13.9 13.74 13.77 13.84 13.56C13.95 13.35 13.9 13.16 13.82 13C13.74 12.84 13.1 11.26 12.83 10.62C12.57 10 12.31 10.08 12.11 10.07H11.5C11.29 10.07 10.94 10.15 10.65 10.47C10.36 10.79 9.53 11.57 9.53 13.15C9.53 14.73 10.68 16.25 10.84 16.47C11 16.69 13.1 19.93 16.32 21.32C17.09 21.65 17.69 21.85 18.16 22C18.93 22.24 19.63 22.21 20.19 22.12C20.81 22.03 22.09 21.34 22.36 20.59C22.63 19.84 22.63 19.2 22.55 19.06C22.47 18.93 22.24 18.85 21.92 18.69Z"
          fill="#FFFFFF"
        />
      </svg>
      <span className="whatsapp-float-label">WhatsApp</span>
    </a>
  );
}
