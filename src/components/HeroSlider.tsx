'use client';

import { useEffect, useState } from 'react';

const slides = [
  {
    image: '/images/slider/cilt-bakimi.png',
    title: 'Cilt Bakımı',
    subtitles: ['Hydrafacial ile derinlemesine temizlik', '16 protokol içeren kapsamlı bakım'],
  },
  {
    image: '/images/slider/kas-pudralama.jpg',
    title: 'Kaş Pudralama',
    subtitles: [
      'seyrekleşen kaşlarda oluşan boşlukları doldurur.',
      'kaşları olması gereken formuna getirir.',
      '2 ile 3 yıl arası kalıcıdır.',
    ],
  },
  {
    image: '/images/slider/laser.jpg',
    title: 'Lazer Epilasyon',
    subtitles: ['Gerçek diyot buz lazer ile', 'istenmeyen tüylerden kurtul'],
  },
  {
    image: '/images/slider/protez-tirnak-kalici-oje.jpg',
    title: 'Protez Tırnak & Kalıcı OJe',
    subtitles: ['Son dönemlerin en popüler güzellik trendi tırnaklar üzerinde toplanıyor'],
  },
  {
    image: '/images/slider/jel.jpg',
    title: 'Protez Tırnak Uygulama Aşamaları',
    subtitles: ['Makineli Manikür', 'Jel Tırnak Uzatma', 'Kalıcı Oje', 'Nail ART'],
  },
];

export function HeroSlider() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        width: '100%',
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: '#000',
      }}
      className="h-[250px] md:h-[350px] lg:h-[500px]"
    >
      {slides.map((slide, index) => (
        <div
          key={index}
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            opacity: index === activeSlide ? 1 : 0,
            transition: 'opacity 0.7s ease',
          }}
        >
          {/* Background image */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={slide.image}
            alt={slide.title}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
            }}
          />

          {/* Text overlay */}
          <div
            style={{
              position: 'absolute',
              right: '8%',
              top: '50%',
              transform: 'translateY(-50%)',
              textAlign: 'left',
              zIndex: 10,
              maxWidth: '500px',
            }}
          >
            <span
              style={{
                color: '#ffffff',
                fontWeight: 700,
                lineHeight: 1.2,
                textShadow: '0 1px 4px rgba(0,0,0,0.5)',
                marginBottom: '12px',
                display: 'block',
              }}
              className="text-2xl md:text-3xl lg:text-[42px]"
            >
              {slide.title}
            </span>
            {slide.subtitles.map((subtitle, subIndex) => (
              <span
                key={subIndex}
                style={{
                  color: '#ffffff',
                  fontWeight: 400,
                  display: 'block',
                  marginBottom: '6px',
                  textShadow: '0 1px 3px rgba(0,0,0,0.4)',
                }}
                className="text-sm md:text-base lg:text-[18px]"
              >
                {subtitle}
              </span>
            ))}
          </div>
        </div>
      ))}

      {/* Dot indicators */}
      <div
        style={{
          position: 'absolute',
          bottom: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: '8px',
          zIndex: 20,
        }}
      >
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveSlide(index)}
            style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              backgroundColor: index === activeSlide ? '#ec5598' : 'rgba(255,255,255,0.5)',
              cursor: 'pointer',
              transition: 'background-color 0.2s',
              border: 'none',
              padding: 0,
            }}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
