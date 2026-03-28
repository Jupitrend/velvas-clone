import { WhatsappIcon } from './icons';

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/+905432504253?text=Merhaba%2C%20randevu%20almak%20istiyorum."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp ile iletişime geç"
      className="whatsapp-btn"
      style={{
        position: 'fixed',
        bottom: '40px',
        left: '40px',
        zIndex: 10,
        width: '60px',
        height: '60px',
        borderRadius: '50%',
        backgroundColor: '#25d366',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
        transition: 'transform 0.2s, box-shadow 0.2s',
        textDecoration: 'none',
      }}
    >
      <WhatsappIcon width={32} height={32} style={{ color: '#ffffff' }} />

      <style>{`
        .whatsapp-btn:hover {
          transform: scale(1.1);
          box-shadow: 0 4px 12px rgba(0,0,0,0.4);
        }
      `}</style>
    </a>
  );
}
