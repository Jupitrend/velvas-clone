# ServicesSection Specification (Hizmetlerimiz)

## Overview
- **Target file:** `src/components/ServicesSection.tsx`
- **Screenshot:** `docs/design-references/desktop-1440-full.png` (services grid area)
- **Interaction model:** carousel (Owl Carousel replacement — 4 items visible, auto-play or manual dots)

## DOM Structure
```
.advancedPostsWidget1.lightBg.homeWidget
  .innerContainer
    .widgetContent
      .widgetHeading (section title)
        .text > .title "Hizmetlerimiz"
        span.safiricon.icon > svg (star/safiricon-icon57)
      .items
        .list (owl carousel wrapper)
          .item-container (×8 service cards)
            .item
              .thumb > a[href] > .safirthumb
                .thumbnail > .center > img (270×152 display)
                .hover (corner decoration on hover)
              .detail > .title > a[href] (service name link)
```

## Computed Styles

### .advancedPostsWidget1
- backgroundColor: rgb(249, 249, 249) = #f9f9f9
- padding: 0

### .innerContainer
- maxWidth: 1180px
- margin: 0 auto
- padding: 40px 5px

### .widgetHeading
- textAlign: center
- marginBottom: 30px

### .widgetHeading .title
- fontSize: 22px
- fontWeight: 700
- color: rgb(236, 85, 152) = #ec5598
- marginBottom: 8px

### .widgetHeading .safiricon.icon
- color: rgb(236, 85, 152)
- display: flex
- justifyContent: center
- width: 24px
- height: 24px
- margin: 0 auto 8px

### .item-container
- Owl carousel item, 4 visible at once on desktop
- itemWidth: 270px
- marginRight: 30px (gap between items)

### .item .thumb .safirthumb .thumbnail
- width: 270px
- height: 152px
- overflow: hidden
- position: relative

### .item .thumb img
- width: 270px
- height: 152px
- objectFit: cover
- display: block

### .item .hover
- position: absolute
- inset: 0
- opacity: 0
- transition: opacity 0.3s
- pointer-events: none

### .item .hover span (corner pieces)
- position: absolute
- width: 12px
- height: 12px
- backgroundColor: rgb(236, 85, 152)

### .item:hover .hover
- opacity: 1

### .item .detail .title
- textAlign: center
- marginTop: 10px
- fontSize: 14px
- fontWeight: 600
- color: rgb(46, 46, 46)
- paddingBottom: 4px

### .item .detail .title a:hover
- color: rgb(236, 85, 152)

### Carousel dots
- display: flex, justify-content: center, gap: 6px
- dot: 10px circle, #ccc
- active dot: #ec5598

## States & Behaviors
### Carousel
- 4 items visible on desktop
- 2 items on tablet
- 1 item on mobile
- Dots for navigation
- No auto-play (click/drag only)

## Service Cards (verbatim)
| Title | Image | href |
|-------|-------|------|
| Protez Tırnak | `/images/services/protez-tirnak.jpg` | /protez-tirnak/ |
| Kalıcı Oje | `/images/services/kalici-oje.jpg` | /kalici-oje/ |
| Kaş Pudralama | `/images/services/kas-pudralama.jpg` | /kas-pudralama-yeni-adiyla-kas-kontoru/ |
| Saç Simülasyonu | `/images/services/sac-simulasyonu.webp` | /sac-simulasyonu/ |
| İpek Kirpik | `/images/services/ipek-kirpik.jpg` | /ipek-kirpik/ |
| Gebze protez tırnak | `/images/services/gebze-protez-tirnak.jpg` | /gebze-protez-tirnak/ |
| Lazer Epilasyon | `/images/services/lazer-epilasyon.jpg` | /lazer-epilasyon-nedir/ |
| Microblading | `/images/services/microblading.jpg` | /microblading/ |

## Assets
- StarIcon from icons.tsx (section heading icon)
- Service images in `/images/services/`

## Responsive Behavior
- **Desktop (1440px):** 4-column carousel (4 items visible)
- **Tablet (768px):** 2-column carousel
- **Mobile (390px):** 2-column static grid (or 1-column)
