'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { StarIcon } from './icons';

interface ServiceCard {
  title: string;
  image: string;
  href: string;
}

const serviceCards: ServiceCard[] = [
  {
    title: 'Protez Tırnak',
    image: '/images/services/protez-tirnak.jpg',
    href: '/protez-tirnak/',
  },
  {
    title: 'Kalıcı Oje',
    image: '/images/services/kalici-oje.jpg',
    href: '/kalici-oje/',
  },
  {
    title: 'Kaş Pudralama',
    image: '/images/services/kas-pudralama.jpg',
    href: '/kas-pudralama-yeni-adiyla-kas-kontoru/',
  },
  {
    title: 'Saç Simülasyonu',
    image: '/images/services/sac-simulasyonu.webp',
    href: '/sac-simulasyonu/',
  },
  {
    title: 'İpek Kirpik',
    image: '/images/services/ipek-kirpik.jpg',
    href: '/ipek-kirpik/',
  },
  {
    title: 'Gebze protez tırnak',
    image: '/images/services/gebze-protez-tirnak.jpg',
    href: '/gebze-protez-tirnak/',
  },
  {
    title: 'Lazer Epilasyon',
    image: '/images/services/lazer-epilasyon.jpg',
    href: '/lazer-epilasyon-nedir/',
  },
  {
    title: 'Microblading',
    image: '/images/services/microblading.jpg',
    href: '/microblading/',
  },
];

const ITEMS_PER_PAGE = 4;
const TOTAL_PAGES = Math.ceil(serviceCards.length / ITEMS_PER_PAGE);

export function ServicesSection() {
  const [currentPage, setCurrentPage] = useState(0);

  const translateX = currentPage * (100 / ITEMS_PER_PAGE) * ITEMS_PER_PAGE;

  return (
    <section className="section-light section-pad">
      <div className="inner-container">
        {/* Heading */}
        <div className="section-heading">
          <h2 className="title" style={{ fontSize: '22px', fontWeight: 700, color: '#ec5598', margin: '0 0 8px' }}>
            Hizmetlerimiz
          </h2>
          <div className="icon">
            <StarIcon width={24} height={24} />
          </div>
        </div>

        {/* Carousel — desktop */}
        <div className="services-carousel-wrap" style={{ position: 'relative', overflow: 'hidden' }}>
          <div
            className="services-carousel-track"
            style={{
              display: 'flex',
              transition: 'transform 0.4s ease',
              transform: `translateX(-${translateX}%)`,
            }}
          >
            {serviceCards.map((card) => (
              <div
                key={card.href}
                className="services-item-container"
                style={{
                  flexShrink: 0,
                  width: 'calc(25% - 22.5px)',
                  marginRight: '30px',
                }}
              >
                {/* Thumbnail */}
                <Link href={card.href}>
                  <div
                    className="safirthumb"
                    style={{
                      width: '100%',
                      paddingBottom: '56.25%',
                      position: 'relative',
                      overflow: 'hidden',
                      backgroundColor: '#f0f0f0',
                    }}
                  >
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      style={{ objectFit: 'cover', transition: 'transform 0.4s ease' }}
                      className="services-thumb-img"
                    />
                    {/* Corner hover decoration */}
                    <div className="hover" aria-hidden="true">
                      <span className="topleft" />
                      <span className="topright" />
                      <span className="bottomleft" />
                      <span className="bottomright" />
                    </div>
                  </div>
                </Link>

                {/* Card title */}
                <div className="detail" style={{ textAlign: 'center', marginTop: '10px' }}>
                  <p
                    style={{
                      margin: 0,
                      fontSize: '14px',
                      fontWeight: 600,
                      color: '#2e2e2e',
                    }}
                  >
                    <Link
                      href={card.href}
                      style={{ color: 'inherit', textDecoration: 'none' }}
                      className="services-card-link"
                    >
                      {card.title}
                    </Link>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="owl-dots">
          {Array.from({ length: TOTAL_PAGES }).map((_, idx) => (
            <button
              key={idx}
              className={`owl-dot${currentPage === idx ? ' active' : ''}`}
              onClick={() => setCurrentPage(idx)}
              aria-label={`Go to page ${idx + 1}`}
              style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
            >
              <span />
            </button>
          ))}
        </div>
      </div>

      {/* Responsive + hover styles */}
      <style>{`
        .services-thumb-img:hover,
        .safirthumb:hover .services-thumb-img {
          transform: scale(1.05);
        }
        .services-card-link:hover {
          color: #ec5598 !important;
        }

        /* Desktop: 4 per row in carousel */
        @media (min-width: 769px) {
          .services-carousel-wrap {
            overflow: hidden;
          }
        }

        /* Mobile: 2-col grid, no carousel */
        @media (max-width: 768px) {
          .services-carousel-wrap {
            overflow: visible !important;
          }
          .services-carousel-track {
            flex-wrap: wrap !important;
            transform: none !important;
            transition: none !important;
          }
          .services-item-container {
            width: calc(50% - 15px) !important;
          }
          .services-item-container:nth-child(odd) {
            margin-right: 30px !important;
          }
          .services-item-container:nth-child(even) {
            margin-right: 0 !important;
          }
        }
        @media (max-width: 480px) {
          .services-item-container {
            width: 100% !important;
            margin-right: 0 !important;
          }
        }
      `}</style>
    </section>
  );
}
