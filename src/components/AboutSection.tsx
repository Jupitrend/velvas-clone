import Link from 'next/link';
import { NailHeartIcon } from './icons';

interface ServiceItem {
  title: string;
  desc: string;
  href?: string;
}

const services: ServiceItem[] = [
  {
    title: 'PROTEZ TIRNAK',
    desc: 'Jel teknolojisi ile tırnaklarınıza kusursuz bir görünüm kazandırıyoruz.',
    href: '/protez-tirnak/',
  },
  {
    title: 'KALICI OJE',
    desc: 'Kalıcılığı 3,4 hafta boyunca devam eden kusursuz tırnaklar.',
  },
  {
    title: 'NAİL ART',
    desc: 'Özel tekniklerimiz ile tırnaklarınıza benzersiz görünümler kazandırıyoruz.',
  },
  {
    title: 'MAKİNELİ MANİKÜR',
    desc: 'Normal maniküre göre %90 oranında daha hijyen ve sterilize uygulamadır.',
  },
  {
    title: 'MAKİNELİ PEDİKÜR',
    desc: 'Batık problemine karşı öğütme sistemi ile kalıcı çözüm sunar.',
  },
  {
    title: 'DETOX PEELİNG',
    desc: 'El ve ayaklarda, oluşan ölü deriyi temizler okyanus mineralleri ile cildi yeniler.',
  },
];

export function AboutSection() {
  return (
    <section className="section-white section-pad">
      <div className="inner-container">
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            gap: '40px',
            alignItems: 'flex-start',
          }}
          className="about-widget-content"
        >
          {/* Left: info block */}
          <div style={{ flex: '0 0 340px' }} className="about-info-block">
            <h2
              style={{
                fontSize: '22px',
                fontWeight: 700,
                color: '#ec5598',
                marginBottom: '8px',
                marginTop: 0,
              }}
            >
              VelVas Profesyonel
            </h2>
            <NailHeartIcon
              width={22}
              height={22}
              style={{
                color: '#ec5598',
                display: 'block',
                marginBottom: '16px',
                marginTop: '8px',
              }}
            />
            <p
              style={{
                fontSize: '14px',
                color: '#2e2e2e',
                lineHeight: 1.8,
                marginTop: '12px',
                marginBottom: 0,
              }}
            >
              Nasıl ki güzel bir makyaj ve güzel kıyafetlerin tamamlayıcı unsuru güzel ve bakımlı
              eller ise, bakımlı ellerin de muhakkak en önemli tamamlayıcısı tırnaklarımızdır.
            </p>
          </div>

          {/* Right: service grid */}
          <div
            style={{
              flex: 1,
              display: 'flex',
              flexWrap: 'wrap',
              gap: 0,
            }}
          >
            {services.map((service) => (
              <div
                key={service.title}
                style={{ width: '33.33%', padding: '10px 12px' }}
                className="about-item-container"
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '12px',
                    padding: '8px 0',
                  }}
                >
                  {/* Icon circle */}
                  <div
                    style={{
                      width: '60px',
                      height: '60px',
                      borderRadius: '50%',
                      backgroundColor: '#eeeeee',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      color: '#ec5598',
                    }}
                  >
                    <NailHeartIcon width={28} height={28} />
                  </div>

                  {/* Text */}
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: '15px',
                        fontWeight: 700,
                        color: '#222222',
                        marginBottom: '4px',
                      }}
                    >
                      {service.href ? (
                        <Link href={service.href}>{service.title}</Link>
                      ) : (
                        service.title
                      )}
                    </div>
                    <div
                      style={{
                        fontSize: '13px',
                        color: '#666666',
                        lineHeight: 1.5,
                      }}
                    >
                      {service.desc}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Responsive styles */}
      <style>{`
        @media (max-width: 768px) {
          .about-widget-content {
            flex-direction: column !important;
          }
          .about-info-block {
            flex: none !important;
            width: 100% !important;
          }
          .about-item-container {
            width: 50% !important;
          }
        }
        @media (max-width: 480px) {
          .about-item-container {
            width: 100% !important;
          }
        }
      `}</style>
    </section>
  );
}
