# GallerySection Specification (Foto Galeri)

## Overview
- **Target file:** `src/components/GallerySection.tsx`
- **Screenshot:** `docs/design-references/desktop-1440-full.png` (dark gallery area)
- **Interaction model:** carousel with dots (4 items visible at once)

## DOM Structure
```
.galleryWidget.darkBg.homeWidget
  .innerContainer
    .widgetContent
      .widgetHeading
        .text > .title "Foto Galeri"
        span.safiricon.icon > svg (camera/safiricon-icon53)
      .items
        .owl-carousel.dots
          .owl-stage
            .owl-item (×13, width:270px, marginRight:30px)
              .item-container > .item > .thumb
                a[href=fullsize-url][rel="gallery"] (lightbox)
                  .safirthumb
                    .thumbnail > .center > img (270×152)
                    .hover (corner pieces)
        .owl-dots
```

## Computed Styles

### .galleryWidget
- backgroundColor: rgb(34, 34, 34) = #222222
- color: rgb(249, 249, 249) = #f9f9f9

### .innerContainer
- maxWidth: 1180px
- margin: 0 130px
- padding: 40px 5px

### .widgetHeading .title
- color: rgb(249, 249, 249) = #f9f9f9
- fontSize: 22px
- fontWeight: 700

### .widgetHeading .safiricon.icon
- color: rgb(249, 249, 249)

### .owl-item
- width: 270px
- marginRight: 30px

### .thumbnail
- width: 270px
- height: 152px
- overflow: hidden

### img
- width: 270px
- height: 152px
- objectFit: cover
- display: block

### .hover span (corner pieces)
- backgroundColor: rgb(236, 85, 152) = #ec5598
- (same hover effect as services)

### .owl-dot span
- backgroundColor: rgba(255,255,255,0.3)

### .owl-dot.active span
- backgroundColor: rgb(236, 85, 152)

## States & Behaviors
### Carousel
- 4 items per page on desktop
- Navigation via dots
- Initial position: 3rd page (transform: translate3d(-1800px, 0, 0) in original)
- Hover on image: pink corner decoration appears

## Gallery Images (verbatim)
| File | Alt |
|------|-----|
| `/images/gallery/gallery-1.jpg` | Galeri |
| `/images/gallery/gallery-2.jpg` | Galeri |
| `/images/gallery/gallery-3.jpg` | Galeri |
| `/images/gallery/gallery-4.jpg` | Galeri |
| `/images/gallery/gallery-5.jpg` | Galeri |
| `/images/gallery/gallery-6.jpg` | Galeri |
| `/images/gallery/gallery-7.jpg` | Galeri |
| `/images/gallery/gallery-8.jpg` | Galeri |
| `/images/gallery/gallery-9.jpg` | Galeri |
| `/images/gallery/gallery-10.jpg` | Galeri |
| `/images/gallery/gallery-11.jpg` | Galeri |
| `/images/gallery/gallery-12.jpg` | Galeri |
| `/images/gallery/gallery-13.jpg` | Galeri |

## Assets
- CameraIcon from icons.tsx
- Gallery images in `/images/gallery/`

## Responsive Behavior
- **Desktop (1440px):** 4-column carousel
- **Tablet (768px):** 2-column carousel
- **Mobile (390px):** 2-column static grid
