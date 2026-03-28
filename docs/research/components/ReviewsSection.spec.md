# ReviewsSection Specification (Müşteri Yorumları)

## Overview
- **Target file:** `src/components/ReviewsSection.tsx`
- **Screenshot:** `docs/design-references/desktop-1440-full.png` (reviews area)
- **Interaction model:** carousel with dots (1 review per slide)

## DOM Structure
```
.customerWidget.lightBg.homeWidget
  .innerContainer
    .widgetHeading
      .text > .title "Müşteri Yorumları"
      span.safiricon.icon > svg (comment/safiricon-icon31)
    .items
      .owl-carousel.dots
        .owl-stage (width: 2340px for 2 items)
          .owl-item (width: 1170px each)
            .item
              .detail (review text, italic)
              .thumb > img (60×60 avatar circle)
              .info > .name (reviewer name)
        .owl-nav > .owl-prev + .owl-next
        .owl-dots > .owl-dot (×2)
```

## Computed Styles

### .customerWidget
- backgroundColor: rgb(249, 249, 249) = #f9f9f9

### .innerContainer
- maxWidth: 1180px
- margin: 0 130px (at 1440px)
- padding: 40px 5px
- height: 403px

### .widgetHeading
- textAlign: center
- marginBottom: 30px

### .item
- width: 1170px
- height: 186px
- textAlign: center
- padding: 30px 80px

### .item .detail (review text)
- fontSize: 16px
- fontStyle: italic
- color: rgb(46, 46, 46)
- lineHeight: 1.7
- marginBottom: 20px
- textAlign: center

### .item .thumb (avatar wrapper)
- display: flex
- justifyContent: center
- marginBottom: 10px

### .item .thumb img
- width: 60px
- height: 60px
- borderRadius: 50%
- objectFit: cover
- border: 2px solid #ec5598

### .item .info .name
- fontSize: 14px
- fontWeight: 600
- color: rgb(46, 46, 46)
- textAlign: center

### .owl-dot span
- width: 10px
- height: 10px
- borderRadius: 50%
- backgroundColor: #ccc

### .owl-dot.active span
- backgroundColor: rgb(236, 85, 152) = #ec5598

## States & Behaviors
### Carousel
- 1 review visible at a time
- Dot navigation
- No auto-play (user-triggered)
- Slide transition: 0.25s ease

## Reviews Data (verbatim)
### Review 1 — Murat D
- Text: "lazer epilasyon seanslarımdan çok fayda gördüm. ilk seansta ciddi oranda dökülmeler görülüyor. daha önce tam 15 seans gittim ne dökülme nede azalma oldu. Burayı tavsiye ederim"
- Name: "Murat D"
- Avatar: `/images/avatars/customer.svg`

### Review 2 — Berna Tilbe Odabas
- Text: "kalici oje, jel guclendirme, manikur ve pedikur yaptirdim. herzaman mukemmel hizmet, tertemiz iscilik ve guler yuz. yillardir vazgecmeyecegim mukemmel bir yer"
- Name: "Berna Tilbe Odabas"
- Avatar: `/images/avatars/customer2.webp`

## Assets
- CommentIcon from icons.tsx (heading icon)
- Avatar images in `/images/avatars/`

## Responsive Behavior
- **Desktop (1440px):** Full-width single review, centered text
- **Mobile (390px):** Same single review layout, smaller padding
