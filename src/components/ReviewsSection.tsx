'use client';

import { useState } from 'react';
import Image from 'next/image';
import { CommentIcon } from './icons';

const reviews = [
  {
    text: 'lazer epilasyon seanslarımdan çok fayda gördüm. ilk seansta ciddi oranda dökülmeler görülüyor. daha önce tam 15 seans gittim ne dökülme nede azalma oldu. Burayı tavsiye ederim',
    name: 'Murat D',
    avatar: '/images/avatars/customer.svg',
  },
  {
    text: 'kalici oje, jel guclendirme, manikur ve pedikur yaptirdim. herzaman mukemmel hizmet, tertemiz iscilik ve guler yuz. yillardir vazgecmeyecegim mukemmel bir yer',
    name: 'Berna Tilbe Odabas',
    avatar: '/images/avatars/customer2.webp',
  },
];

export function ReviewsSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <section style={{ backgroundColor: '#f9f9f9', padding: '40px 0' }}>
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
              color: '#ec5598',
              margin: '0 0 8px 0',
              fontWeight: 700,
            }}
          >
            Müşteri Yorumları
          </h2>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '8px' }}>
            <CommentIcon width={24} height={24} />
          </div>
        </div>

        {/* Carousel */}
        <div style={{ overflow: 'hidden', position: 'relative' }}>
          <div
            style={{
              display: 'flex',
              transition: 'transform 0.4s ease',
              transform: `translateX(-${activeSlide * 100}%)`,
            }}
          >
            {reviews.map((review, index) => (
              <div
                key={index}
                style={{
                  width: '100%',
                  flexShrink: 0,
                  padding: '30px 80px',
                  textAlign: 'center',
                  boxSizing: 'border-box',
                }}
              >
                <p
                  style={{
                    fontSize: '16px',
                    fontStyle: 'italic',
                    color: '#2e2e2e',
                    lineHeight: 1.8,
                    marginBottom: '20px',
                  }}
                >
                  &ldquo;{review.text}&rdquo;
                </p>
                <Image
                  src={review.avatar}
                  alt={review.name}
                  width={60}
                  height={60}
                  style={{
                    borderRadius: '50%',
                    border: '2px solid #ec5598',
                    objectFit: 'cover',
                    display: 'block',
                    margin: '0 auto',
                  }}
                />
                <p
                  style={{
                    fontSize: '14px',
                    fontWeight: 600,
                    color: '#2e2e2e',
                    textAlign: 'center',
                    marginTop: '10px',
                  }}
                >
                  {review.name}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '6px',
            marginTop: '16px',
          }}
        >
          {reviews.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveSlide(index)}
              aria-label={`Go to review ${index + 1}`}
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                backgroundColor: activeSlide === index ? '#ec5598' : '#ccc',
                transition: 'background-color 0.2s',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
