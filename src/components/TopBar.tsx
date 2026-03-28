'use client';

import { EmailIcon, PhoneIcon, SearchIcon, FacebookIcon, TwitterIcon, InstagramIcon } from './icons'

export function TopBar() {
  return (
    <div
      id="topbar"
      style={{ backgroundColor: '#222222', color: '#ffffff', height: '50px', position: 'relative', zIndex: 50 }}
      className="hidden md:block"
    >
      <div
        className="inner-container"
        style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', height: '50px' }}
      >
        {/* Left: info block */}
        <div id="infoBlock" style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '20px' }}>
          <a
            href="mailto:bilgi@velvas.com"
            style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#ffffff', fontSize: '13px', textDecoration: 'none' }}
            className="hover:text-[#ec5598] transition-colors duration-200"
          >
            <EmailIcon width={14} height={14} className="shrink-0 fill-[#ec5598]" />
            bilgi@velvas.com
          </a>
          <a
            href="tel:05437141874"
            style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#ffffff', fontSize: '13px', textDecoration: 'none' }}
            className="hover:text-[#ec5598] transition-colors duration-200"
          >
            <PhoneIcon width={14} height={14} className="shrink-0 fill-[#ec5598]" />
            0543 714 18 74
          </a>
        </div>

        {/* Right: search + socials */}
        <div id="topRight" style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '16px' }}>
          {/* Search form */}
          <form
            role="search"
            style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '4px' }}
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="text"
              placeholder="Arama yap..."
              style={{
                background: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.2)',
                color: '#ffffff',
                padding: '4px 10px',
                borderRadius: '3px',
                fontSize: '13px',
                outline: 'none',
                width: '160px',
              }}
            />
            <button
              type="submit"
              style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#ec5598', padding: '0 4px', display: 'flex', alignItems: 'center' }}
            >
              <SearchIcon width={14} height={14} />
            </button>
          </form>

          {/* Social icons */}
          <a
            href="https://www.facebook.com/velvascom/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            style={{ color: '#ffffff', display: 'flex', alignItems: 'center', transition: 'color 0.2s' }}
            className="hover:text-[#ec5598]"
          >
            <FacebookIcon width={16} height={16} />
          </a>
          <a
            href="https://twitter.com/velvascom"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter"
            style={{ color: '#ffffff', display: 'flex', alignItems: 'center', transition: 'color 0.2s' }}
            className="hover:text-[#ec5598]"
          >
            <TwitterIcon width={16} height={16} />
          </a>
          <a
            href="https://www.instagram.com/velvascom/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            style={{ color: '#ffffff', display: 'flex', alignItems: 'center', transition: 'color 0.2s' }}
            className="hover:text-[#ec5598]"
          >
            <InstagramIcon width={16} height={16} />
          </a>
        </div>
      </div>
    </div>
  )
}
