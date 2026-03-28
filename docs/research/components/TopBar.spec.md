# TopBar Specification

## Overview
- **Target file:** `src/components/TopBar.tsx`
- **Screenshot:** `docs/design-references/desktop-1440-full.png` (top strip)
- **Interaction model:** static

## DOM Structure
```
#topbar (div)
  .innerContainer
    #infoBlock
      .item.email
        .themeicon.icon (svg: email)
        .data > a[href="mailto:bilgi@velvas.com"]
      .item.phone
        .themeicon.icon (svg: phone/cellphone)
        .data > a[href="tel:05437141874"]
    #topRight
      .searchForm
        form > input[type=text] + button > .themeicon (svg: search)
      #headerSocial
        ul.safirSocial
          li.facebook > a > svg (facebook icon)
          li.twitter > a > svg (twitter icon)
          li.instagram > a > svg (instagram icon)
```

## Computed Styles

### #topbar
- backgroundColor: rgb(34, 34, 34) = #222222
- color: rgb(255, 255, 255)
- height: 50px
- position: relative
- zIndex: 50

### .innerContainer
- maxWidth: 1180px
- margin: 0 auto
- display: flex
- justifyContent: space-between
- alignItems: center
- height: 50px
- padding: 0 5px

### #infoBlock
- display: flex
- alignItems: center
- gap: ~20px

### .item.email / .item.phone
- display: flex
- alignItems: center
- gap: 8px
- fontSize: 13px

### .themeicon.icon (svg icons in topbar)
- color: rgb(236, 85, 152) = #ec5598
- width: 16px
- height: 16px

### .data a
- color: rgb(255, 255, 255)
- fontSize: 13px

### .searchForm input
- backgroundColor: rgba(255,255,255,0.1)
- border: 1px solid rgba(255,255,255,0.2)
- color: white
- padding: 4px 10px
- borderRadius: 3px
- fontSize: 13px

### .safirSocial li
- display: inline-flex
- alignItems: center

### .safirSocial svg
- width: 16px
- height: 16px
- color: rgb(255,255,255)
- transition: color 0.2s

### .safirSocial a:hover svg
- color: rgb(236, 85, 152)

## States & Behaviors
- Static bar, no scroll behavior
- Social icon hover: color white → #ec5598

## Assets
- Icons: EmailIcon, PhoneIcon, SearchIcon, FacebookIcon, TwitterIcon, InstagramIcon from icons.tsx

## Text Content (verbatim)
- Email: bilgi@velvas.com
- Phone: 0543 714 18 74
- Search placeholder: Arama yap...
- Facebook title: Sitemizi Facebook üzerinden takip edin
- Twitter title: Sitemizi Twitter üzerinden takip edin
- Instagram title: Sitemizi Instagram üzerinden takip edin

## Responsive Behavior
- **Desktop (1440px):** Full horizontal layout, both info and search/social visible
- **Mobile (390px):** Hidden entirely (mobile has separate header)
- **Breakpoint:** hidden below ~768px
