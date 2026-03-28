# MainNav Specification

## Overview
- **Target file:** `src/components/MainNav.tsx`
- **Screenshot:** `docs/design-references/desktop-1440-full.png` (nav area)
- **Interaction model:** scroll-triggered sticky + mobile hamburger toggle

## DOM Structure
```
#header-sticky-wrapper.sticky-wrapper
  #header (div, width:1440px)
    .innerContainer
      #mobileHeader          ← visible only on mobile
        .toggleMenu (hamburger button)
        #logo > h1 > a.safir-logo > img (logo SVG)
        a.callButton[href=tel:] (phone button, mobile only)
      #menuGroup
        #menu
          ul#menu-ana-menu.menu
            li.menu-item (×6 nav items)
              a[href]
                span.safiricon.icon > svg (custom icon)
                div.text (label text)
                [span.themeicon.icon > svg arrow (if has submenu)]
        ul.safirSocial (social icons in desktop nav right)
```

## Computed Styles

### #header (sticky wrapper inner)
- backgroundColor: rgb(255, 255, 255)
- height: 80px
- display: flex (or block)
- width: 1440px (full width)
- boxShadow: (added when sticky) 0 2px 10px rgba(0,0,0,0.1)
- zIndex: 100 (when sticky)
- position: relative (default) → fixed (when sticky)

### .innerContainer inside header
- maxWidth: 1180px
- margin: 0 auto
- display: flex
- alignItems: center
- justifyContent: space-between
- height: 80px
- padding: 0 5px

### #logo img
- width: 173px
- height: 50px
- display: block

### #menu ul.menu
- display: flex
- alignItems: center
- gap: 0
- listStyle: none
- margin: 0
- padding: 0

### li.menu-item > a
- display: flex
- alignItems: center
- gap: 6px
- padding: 0 15px
- height: 80px
- color: rgb(46, 46, 46) = #2e2e2e
- fontSize: 13px
- fontWeight: 600
- textTransform: uppercase
- letterSpacing: 0.5px
- transition: color 0.2s, background-color 0.2s
- position: relative

### li.menu-item.active > a, li.menu-item > a:hover
- color: rgb(236, 85, 152) = #ec5598

### .safiricon.icon (nav icons)
- color: rgb(236, 85, 152)
- width: 18px
- height: 18px
- display: inline-flex
- alignItems: center
- justifyContent: center

### li.active > a::after (bottom indicator)
- content: ''
- position: absolute
- bottom: 0
- left: 15px
- right: 15px
- height: 2px
- backgroundColor: #ec5598

## States & Behaviors

### Sticky on scroll
- **Trigger:** scroll past 50px (top bar height)
- **State A (top):** position static, no box-shadow, backgroundColor white
- **State B (scrolled):** position fixed, top: 0, boxShadow: 0 2px 10px rgba(0,0,0,0.15), z-index: 1000
- **Transition:** box-shadow appears immediately
- **Implementation:** useEffect with window scroll listener

### Mobile menu toggle
- hamburger button appears on mobile (<768px)
- clicking opens overlay menu from left/top
- nav items visible below logo in mobile view

## Navigation Items (verbatim)
| Label | href | Icon ID |
|-------|------|---------|
| ANA SAYFA | / | safiricon-icon33 |
| HİZMETLERİMİZ | /hizmetler/ | safiricon-icon6 (has dropdown) |
| HIZLI RANDEVU | https://wa.me/+905437141874?text=Merhaba%2C%20randevu%20almak%20istiyorum. | safiricon-icon14 |
| FİYATLARIMIZ | /fiyatlar/ | safiricon-icon23 |
| EĞİTİM | https://velvasakademi.com.tr/ | safiricon-icon9 |
| İLETİŞİM | /iletisim/ | safiricon-icon50 |

## Assets
- Logo: `public/images/logo.svg`
- Icons: All from icons.tsx

## Responsive Behavior
- **Desktop (1440px):** Full horizontal nav with icons + labels
- **Mobile (390px):** Shows only logo + hamburger + phone button. Nav collapses to overlay menu.
- **Breakpoint:** ~768px
