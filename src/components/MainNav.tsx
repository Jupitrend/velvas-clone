'use client'

import { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'
import { NailHeartIcon, MenuIcon, PhoneIcon, FacebookIcon, TwitterIcon, InstagramIcon } from './icons'

interface NavItem {
  label: string
  href: string
  active?: boolean
}

const navItems: NavItem[] = [
  { label: 'ANA SAYFA', href: '/', active: true },
  { label: 'HİZMETLERİMİZ', href: '/hizmetler/' },
  { label: 'HIZLI RANDEVU', href: 'https://wa.me/+905437141874?text=Merhaba%2C%20randevu%20almak%20istiyorum.' },
  { label: 'FİYATLARIMIZ', href: '/fiyatlar/' },
  { label: 'EĞİTİM', href: 'https://velvasakademi.com.tr/' },
  { label: 'İLETİŞİM', href: '/iletisim/' },
]

export function MainNav() {
  const [isSticky, setIsSticky] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen])

  return (
    <>
      {/* Spacer to prevent content jump when nav becomes fixed */}
      {isSticky && <div style={{ height: '80px' }} aria-hidden="true" />}

      <header
        id="mainnav"
        style={{
          backgroundColor: '#ffffff',
          height: '80px',
          width: '100%',
          zIndex: 1000,
          ...(isSticky
            ? {
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                boxShadow: '0 2px 10px rgba(0,0,0,0.15)',
              }
            : {
                position: 'relative',
              }),
        }}
      >
        <div
          className="inner-container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: '80px',
          }}
        >
          {/* Logo */}
          <a href="/" aria-label="VelVas Ana Sayfa">
            <img
              src="/images/logo.svg"
              alt="Protez Tırnak ve Kalıcı Oje"
              width={173}
              height={50}
              style={{ display: 'block' }}
            />
          </a>

          {/* Desktop nav */}
          <nav aria-label="Ana menü" className="hidden md:flex">
            <ul style={{ display: 'flex', flexDirection: 'row', listStyle: 'none', margin: 0, padding: 0 }}>
              {navItems.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className={cn(
                      'nav-item',
                      item.active && 'active'
                    )}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '0 14px',
                      height: '80px',
                      color: item.active ? '#ec5598' : '#2e2e2e',
                      fontSize: '13px',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                      textDecoration: 'none',
                      transition: 'color 0.2s',
                      whiteSpace: 'nowrap',
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.color = '#ec5598'
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.color = item.active ? '#ec5598' : '#2e2e2e'
                    }}
                  >
                    <NailHeartIcon
                      width={14}
                      height={14}
                      className="shrink-0 fill-[#ec5598]"
                    />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Mobile controls */}
          <div
            className="flex md:hidden"
            style={{ alignItems: 'center', gap: '12px' }}
          >
            <a
              href="tel:05437141874"
              aria-label="Ara"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                backgroundColor: '#ec5598',
                color: '#ffffff',
                padding: '8px 12px',
                borderRadius: '3px',
                fontSize: '13px',
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              <PhoneIcon width={14} height={14} className="fill-white" />
              Ara
            </a>
            <button
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Menüyü aç"
              aria-expanded={mobileMenuOpen}
              style={{
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                color: '#2e2e2e',
                display: 'flex',
                alignItems: 'center',
                padding: '4px',
              }}
            >
              <MenuIcon width={24} height={24} className="fill-current" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile overlay menu */}
      <div
        id="hamburgermenu"
        role="dialog"
        aria-modal="true"
        aria-label="Mobil menü"
        style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: '#222222',
          zIndex: 2000,
          display: 'flex',
          flexDirection: 'column',
          transform: mobileMenuOpen ? 'translateX(0)' : 'translateX(-100%)',
          transition: 'transform 0.3s ease',
          overflowY: 'auto',
        }}
      >
        {/* Mobile menu header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '20px 24px',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <a href="/" onClick={() => setMobileMenuOpen(false)}>
            <img
              src="/images/logo.svg"
              alt="VelVas"
              width={140}
              height={40}
              style={{ filter: 'brightness(0) invert(1)' }}
            />
          </a>
          <button
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Menüyü kapat"
            style={{
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              color: '#ffffff',
              fontSize: '28px',
              lineHeight: 1,
              padding: '4px 8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            ✕
          </button>
        </div>

        {/* Mobile nav items */}
        <nav aria-label="Mobil menü" style={{ padding: '24px 0', flex: 1 }}>
          <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {navItems.map((item) => (
              <li key={item.label} style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                <a
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    padding: '18px 24px',
                    color: item.active ? '#ec5598' : '#ffffff',
                    fontSize: '15px',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.8px',
                    textDecoration: 'none',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color = '#ec5598'
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color = item.active ? '#ec5598' : '#ffffff'
                  }}
                >
                  <NailHeartIcon
                    width={16}
                    height={16}
                    className="shrink-0 fill-[#ec5598]"
                  />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile menu footer: social + contact */}
        <div
          style={{
            padding: '24px',
            borderTop: '1px solid rgba(255,255,255,0.1)',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          <a
            href="tel:05437141874"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              color: '#ffffff',
              fontSize: '14px',
            }}
          >
            <PhoneIcon width={16} height={16} className="fill-[#ec5598]" />
            0543 714 18 74
          </a>
          <div style={{ display: 'flex', gap: '20px' }}>
            <a href="https://www.facebook.com/velvascom/" target="_blank" rel="noopener noreferrer" aria-label="Facebook"
              style={{ color: '#ffffff', display: 'flex', transition: 'color 0.2s' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#ec5598' }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#ffffff' }}
            >
              <FacebookIcon width={20} height={20} />
            </a>
            <a href="https://twitter.com/velvascom" target="_blank" rel="noopener noreferrer" aria-label="Twitter"
              style={{ color: '#ffffff', display: 'flex', transition: 'color 0.2s' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#ec5598' }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#ffffff' }}
            >
              <TwitterIcon width={20} height={20} />
            </a>
            <a href="https://www.instagram.com/velvascom/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"
              style={{ color: '#ffffff', display: 'flex', transition: 'color 0.2s' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#ec5598' }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#ffffff' }}
            >
              <InstagramIcon width={20} height={20} />
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
