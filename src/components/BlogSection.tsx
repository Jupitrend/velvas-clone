import Image from 'next/image';
import Link from 'next/link';
import { BlogIcon } from './icons';

const blogPosts = [
  {
    date: '03.06.2024',
    title: 'Güneş Koruyucu (SPF50) neden ve nasıl Kullanmalıyız?',
    excerpt:
      'Güneş Koruyucu, Güneşli bir güne uyanmak ruhumuzu canlandırsa da, güneş ışınlarının cildimize olan etkileri maalesef...',
    image: '/images/blog/gunes-koruyucu.jpg',
    href: '/gunes-koruyucu-spf50-neden-ve-nasil-kullanmaliyiz/',
  },
  {
    date: '23.04.2024',
    title: 'Cilt serumu nasıl kullanılır Doğru ve etkili Yöntem',
    excerpt:
      'Cilt bakımında son dönemlerin gözde ürünlerinden biri olan cilt serumları, cilde doğrudan etki ederek sağlığını...',
    image: '/images/blog/cilt-serumu.png',
    href: '/cilt-serumu-nasil-kullanilir-dogru-ve-etkili-yontem/',
  },
  {
    date: '07.02.2024',
    title: 'İğneli epilasyon Nedir 3 çeşit cihaz ve uygulama ?',
    excerpt:
      'İğneli epilasyon, elektroliz olarak da bilinen bir epilasyon yöntemidir. Bu yöntemde, ince bir iğne kullanılarak...',
    image: '/images/blog/igneli-epilasyon.png',
    href: '/igneli-epilasyon-nedir-3-cesit-cihaz-ve-uygulama/',
  },
  {
    date: '19.01.2024',
    title: 'keratin nedir ? 10 başlıkta faydaları ve kullanımı',
    excerpt:
      'Keratin nedir ? Saç bakım ürünlerinde sıklıkla rastlanan keratin, saç, tırnak, diş ve derinin güçlenmesine...',
    image: '/images/blog/keratin.jpg',
    href: '/keratin-nedir-10-baslikta-faydalari-ve-kullanimi/',
  },
];

export function BlogSection() {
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
            Blog
          </h2>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '8px' }}>
            <BlogIcon width={24} height={24} />
          </div>
        </div>

        {/* Grid */}
        <div className="blog-grid">
          {blogPosts.map((post, index) => (
            <article key={index} style={{ display: 'flex', flexDirection: 'row', gap: '16px' }}>
              {/* Thumbnail */}
              <div
                style={{
                  position: 'relative',
                  flexShrink: 0,
                  width: '250px',
                }}
              >
                <Image
                  src={post.image}
                  alt={post.title}
                  width={250}
                  height={141}
                  style={{ objectFit: 'cover', display: 'block' }}
                />
                {/* Date badge */}
                <span
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    backgroundColor: '#ec5598',
                    color: '#fff',
                    fontSize: '12px',
                    lineHeight: '24px',
                    height: '24px',
                    padding: '0 12px',
                    borderRadius: '3px 0 0',
                  }}
                >
                  {post.date}
                </span>
              </div>

              {/* Detail */}
              <div
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  gap: '6px',
                }}
              >
                <Link
                  href={post.href}
                  style={{
                    fontSize: '15px',
                    fontWeight: 700,
                    color: '#222',
                    textDecoration: 'none',
                  }}
                  className="blog-title-link"
                >
                  {post.title}
                </Link>
                <p
                  style={{
                    fontSize: '13px',
                    color: '#666',
                    lineHeight: 1.5,
                    margin: 0,
                  }}
                >
                  {post.excerpt}
                </p>
                <Link
                  href={post.href}
                  style={{
                    fontSize: '13px',
                    color: '#ec5598',
                    textDecoration: 'none',
                  }}
                  className="blog-read-more"
                >
                  Devamını Oku →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .blog-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }
        .blog-title-link:hover {
          color: #ec5598 !important;
        }
        .blog-read-more:hover {
          text-decoration: underline !important;
        }
        @media (max-width: 768px) {
          .blog-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
