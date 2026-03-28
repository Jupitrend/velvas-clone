# Footer Specification

## Overview
- **Target file:** `src/components/SiteFooter.tsx`
- **Screenshot:** `docs/design-references/desktop-1440-full.png` (footer area)
- **Interaction model:** static

## DOM Structure
```
footer#footer
  .innerContainer
    .columns
      .about.column
        .footerHeading "HAKKIMIZDA"
        .columnContent "VelVas Profesyonel"
      .menu.column
        .footerHeading (empty)
        .columnContent > nav > ul#menu-alt-menu
          li > a > span > div.text (link labels)
      .contact.column
        .footerHeading "BİZE ULAŞIN"
        .columnContent
          .contactItem > .item.address > svg + .table > .row > .data
          .contactItem > .item.phone > svg + .table > .row > .data > a
          .contactItem > .item.email > svg + .table > .row > .data > a
          .contactItem > div > svg + ul.safirSocial
  .copyright "© 2023 Copyright VelVas Profesyonel"
```

## Computed Styles

### footer#footer
- backgroundColor: rgb(34, 34, 34) = #222222
- color: rgb(255, 255, 255)
- height: ~366px
- position: relative
- zIndex: 10

### .innerContainer
- maxWidth: 1180px
- margin: 0 auto
- padding: 40px 5px

### .columns
- display: flex (or grid)
- gap: 30px
- paddingTop: 40px
- paddingBottom: 30px

### .column
- flex: 1

### .footerHeading
- fontSize: 16px
- fontWeight: 700
- color: rgb(236, 85, 152) = #ec5598
- marginBottom: 16px
- textTransform: uppercase

### .columnContent
- fontSize: 14px
- color: rgb(180, 180, 180)
- lineHeight: 1.7

### nav ul li
- marginBottom: 8px

### nav ul li a
- color: rgb(180, 180, 180)
- fontSize: 14px
- display: flex
- alignItems: center
- gap: 6px

### nav ul li a::before
- content: "◆" or small pink bullet
- color: rgb(236, 85, 152)
- fontSize: 8px
- marginRight: 6px

### nav ul li a:hover
- color: rgb(236, 85, 152)

### .contactItem
- display: flex
- alignItems: flex-start
- gap: 10px
- marginBottom: 10px

### .contactItem .themeicon.icon
- color: rgb(236, 85, 152)
- width: 16px
- height: 16px
- marginTop: 2px
- flexShrink: 0

### .contactItem .data
- fontSize: 13px
- color: rgb(180, 180, 180)

### .contactItem .data a
- color: rgb(236, 85, 152)

### .safirSocial (footer social icons)
- display: flex
- gap: 10px
- listStyle: none
- padding: 0

### .safirSocial a
- color: rgb(180, 180, 180)

### .safirSocial a:hover
- color: rgb(236, 85, 152)

### .copyright
- textAlign: center
- fontSize: 13px
- color: rgb(120, 120, 120)
- paddingTop: 16px
- borderTop: 1px solid rgba(255,255,255,0.1)
- paddingBottom: 16px

## States & Behaviors
- Link hover: color → #ec5598
- Social icon hover: color → #ec5598

## Footer Content (verbatim)

### Column 1 — HAKKIMIZDA
- Content: "VelVas Profesyonel"

### Column 2 — Menu links (nav)
- Randevu Al → /kolay-randevu/
- Hakkımızda → /hakkimizda/
- İletişim → /iletisim/
- S.S.S. → /sikca-sorulan-sorular/
- Blog → /blog/
- Hizmetler → /hizmetler/

AND second column sub-menu items visible:
- Hakkımızda → /hakkimizda/
- İletişim → /iletisim/
- S.S.S. → /sikca-sorulan-sorular/
- Hizmetler → /hizmetler/

### Column 3 — BİZE ULAŞIN
- Address: Bağlarbaşı Mah, ömür sokak no-26A Maltepe İstanbul
- Phone: 0543 714 18 74 (tel:05437141874)
- Email: bilgi@velvas.com (mailto:bilgi@velvas.com)
- Social: Facebook, Twitter, Instagram (same links as topbar)

### Copyright
- "© 2023 Copyright VelVas Profesyonel"

## Assets
- LocationIcon, PhoneIcon, EmailIcon, FacebookIcon, TwitterIcon, InstagramIcon from icons.tsx

## Responsive Behavior
- **Desktop (1440px):** 3-column layout
- **Mobile (390px):** Stacked columns, full width
