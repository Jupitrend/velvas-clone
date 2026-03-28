import Link from 'next/link';
import { LocationIcon, PhoneIcon, EmailIcon, FacebookIcon, TwitterIcon, InstagramIcon } from './icons';

const leftMenuLinks = [
  { label: 'Randevu Al', href: '/kolay-randevu/' },
  { label: 'Hakkımızda', href: '/hakkimizda/' },
  { label: 'İletişim', href: '/iletisim/' },
  { label: 'S.S.S.', href: '/sikca-sorulan-sorular/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Hizmetler', href: '/hizmetler/' },
];

const rightMenuLinks = [
  { label: 'Hakkımızda', href: '/hakkimizda/' },
  { label: 'İletişim', href: '/iletisim/' },
  { label: 'S.S.S.', href: '/sikca-sorulan-sorular/' },
  { label: 'Hizmetler', href: '/hizmetler/' },
];

export function SiteFooter() {
  return (
    <footer style={{ backgroundColor: '#222222', color: '#ffffff', padding: '40px 0 0' }}>
      <div
        style={{
          maxWidth: '1180px',
          margin: '0 auto',
          padding: '0 5px',
        }}
      >
        <div className="footer-columns">
          {/* Column 1 — Hakkımızda */}
          <div>
            <h3
              style={{
                fontSize: '16px',
                fontWeight: 700,
                color: '#ec5598',
                textTransform: 'uppercase',
                marginBottom: '16px',
                marginTop: 0,
              }}
            >
              HAKKIMIZDA
            </h3>
            <p style={{ fontSize: '14px', color: '#aaa', margin: 0 }}>VelVas Profesyonel</p>
          </div>

          {/* Column 2 — Menu links */}
          <div style={{ display: 'flex', gap: '24px' }}>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {leftMenuLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    style={{
                      color: '#aaa',
                      fontSize: '14px',
                      display: 'flex',
                      alignItems: 'center',
                      marginBottom: '8px',
                      paddingLeft: '12px',
                      textDecoration: 'none',
                    }}
                    className="footer-link"
                  >
                    <span
                      style={{
                        color: '#ec5598',
                        fontSize: '8px',
                        marginRight: '6px',
                      }}
                    >
                      ◆
                    </span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {rightMenuLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    style={{
                      color: '#aaa',
                      fontSize: '14px',
                      display: 'flex',
                      alignItems: 'center',
                      marginBottom: '8px',
                      paddingLeft: '12px',
                      textDecoration: 'none',
                    }}
                    className="footer-link"
                  >
                    <span
                      style={{
                        color: '#ec5598',
                        fontSize: '8px',
                        marginRight: '6px',
                      }}
                    >
                      ◆
                    </span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Bize Ulaşın */}
          <div>
            <h3
              style={{
                fontSize: '16px',
                fontWeight: 700,
                color: '#ec5598',
                textTransform: 'uppercase',
                marginBottom: '16px',
                marginTop: 0,
              }}
            >
              BİZE ULAŞIN
            </h3>

            {/* Address */}
            <div
              style={{
                display: 'flex',
                gap: '10px',
                alignItems: 'flex-start',
                marginBottom: '10px',
              }}
            >
              <LocationIcon
                width={16}
                height={16}
                style={{ color: '#ec5598', marginTop: '2px', flexShrink: 0 }}
              />
              <span style={{ fontSize: '14px', color: '#aaa' }}>
                Bağlarbaşı Mah, ömür sokak no-26A Maltepe İstanbul
              </span>
            </div>

            {/* Phone */}
            <div
              style={{
                display: 'flex',
                gap: '10px',
                alignItems: 'flex-start',
                marginBottom: '10px',
              }}
            >
              <PhoneIcon
                width={16}
                height={16}
                style={{ color: '#ec5598', marginTop: '2px', flexShrink: 0 }}
              />
              <a
                href="tel:05437141874"
                style={{ fontSize: '14px', color: '#ec5598', textDecoration: 'none' }}
              >
                0543 714 18 74
              </a>
            </div>

            {/* Email */}
            <div
              style={{
                display: 'flex',
                gap: '10px',
                alignItems: 'flex-start',
                marginBottom: '10px',
              }}
            >
              <EmailIcon
                width={16}
                height={16}
                style={{ color: '#ec5598', marginTop: '2px', flexShrink: 0 }}
              />
              <a
                href="mailto:bilgi@velvas.com"
                style={{ fontSize: '14px', color: '#ec5598', textDecoration: 'none' }}
              >
                bilgi@velvas.com
              </a>
            </div>

            {/* Social icons */}
            <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
              <a
                href="https://www.facebook.com/velvascom/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="social-icon"
                style={{ color: '#aaa' }}
              >
                <FacebookIcon width={18} height={18} />
              </a>
              <a
                href="https://twitter.com/velvascom"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="social-icon"
                style={{ color: '#aaa' }}
              >
                <TwitterIcon width={18} height={18} />
              </a>
              <a
                href="https://www.instagram.com/velvascom/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="social-icon"
                style={{ color: '#aaa' }}
              >
                <InstagramIcon width={18} height={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright bar */}
        <div
          style={{
            borderTop: '1px solid rgba(255,255,255,0.1)',
            paddingTop: '16px',
            paddingBottom: '16px',
            marginTop: '32px',
            textAlign: 'center',
            fontSize: '13px',
            color: '#777',
          }}
        >
          © 2023 Copyright VelVas Profesyonel
        </div>
      </div>

      <style>{`
        .footer-columns {
          display: flex;
          gap: 40px;
        }
        .footer-link:hover {
          color: #ec5598 !important;
        }
        .social-icon:hover {
          color: #ec5598 !important;
        }
        @media (max-width: 768px) {
          .footer-columns {
            flex-direction: column;
          }
        }
      `}</style>
    </footer>
  );
}
