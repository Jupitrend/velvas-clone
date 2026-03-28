'use client';

import { useState } from 'react';
import Image from 'next/image';
import { CameraIcon } from './icons';

const galleryImages = Array.from({ length: 13 }, (_, i) => ({
  src: `/images/gallery/gallery-${i + 1}.jpg`,
  alt: 'Galeri',
}));

const ITEMS_PER_PAGE = 4;
const totalPages = Math.ceil(galleryImages.length / ITEMS_PER_PAGE);

export function GallerySection() {
  const [activePage, setActivePage] = useState(0);

  const visibleImages = galleryImages.slice(
    activePage * ITEMS_PER_PAGE,
    activePage * ITEMS_PER_PAGE + ITEMS_PER_PAGE
  );

  return (
    <section style={{ backgroundColor: '#222222', color: '#f9f9f9', padding: '40px 0' }}>
      <div
        style={{
          maxWidth: '1180px',
          margin: '0 auto',
          padding: '0 5px',
        }}
      >
        {/* Heading */}
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <h2
            style={{
              fontSize: '22px',
              color: '#f9f9f9',
              margin: '0 0 8px 0',
              fontWeight: 700,
            }}
          >
            Foto Galeri
          </h2>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '8px', color: '#f9f9f9' }}>
            <CameraIcon width={24} height={24} />
          </div>
        </div>

        {/* Images row */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'nowrap',
            gap: '0',
          }}
        >
          {visibleImages.map((img, index) => (
            <div
              key={`${activePage}-${index}`}
              style={{
                position: 'relative',
                overflow: 'hidden',
                width: '270px',
                height: '152px',
                flexShrink: 0,
                marginRight: index < visibleImages.length - 1 ? '30px' : '0',
              }}
              className="gallery-item"
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={270}
                height={152}
                sizes="(max-width: 768px) 50vw, 270px"
                style={{ objectFit: 'cover', display: 'block' }}
              />
              {/* Corner squares - shown on hover via CSS */}
              <span className="corner corner-tl" />
              <span className="corner corner-tr" />
              <span className="corner corner-bl" />
              <span className="corner corner-br" />
            </div>
          ))}
        </div>

        {/* Dots */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '6px',
            marginTop: '20px',
          }}
        >
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => setActivePage(i)}
              aria-label={`Go to gallery page ${i + 1}`}
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                backgroundColor: activePage === i ? '#ec5598' : 'rgba(255,255,255,0.3)',
                transition: 'background-color 0.2s',
              }}
            />
          ))}
        </div>
      </div>

      <style>{`
        .gallery-item .corner {
          position: absolute;
          width: 12px;
          height: 12px;
          background-color: #ec5598;
          opacity: 0;
          transition: opacity 0.2s;
        }
        .gallery-item:hover .corner {
          opacity: 1;
        }
        .corner-tl { top: 0; left: 0; }
        .corner-tr { top: 0; right: 0; }
        .corner-bl { bottom: 0; left: 0; }
        .corner-br { bottom: 0; right: 0; }
      `}</style>
    </section>
  );
}
