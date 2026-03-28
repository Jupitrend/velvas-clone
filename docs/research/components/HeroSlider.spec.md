# HeroSlider Specification

## Overview
- **Target file:** `src/components/HeroSlider.tsx`
- **Screenshot:** `docs/design-references/desktop-1440-full.png` (hero area)
- **Interaction model:** auto-play carousel (Revolution Slider replacement)

## DOM Structure
```
.revSliderWidget (full width)
  .rev_slider_wrapper
    .rev_slider (height: 500px)
      ul > li (5 slides)
        div.tp-bgimg (background image, full cover)
        div.tp-caption (text overlays: title, subtitle lines)
      .tp-bullets (dot indicators)
```

## Computed Styles

### Slider container
- width: 100%
- height: 500px
- position: relative
- overflow: hidden
- backgroundColor: #000

### Each slide
- width: 100%
- height: 500px
- position: absolute (carousel cycling)
- overflow: hidden

### Background image
- width: 100%
- height: 100%
- objectFit: cover
- objectPosition: center

### Text overlay container
- position: absolute
- right: 10-15% from right edge (text is right-aligned on most slides)
- top: 50%
- transform: translateY(-50%)
- textAlign: left
- zIndex: 10

### Title text (.tp-caption - title)
- color: rgb(255, 255, 255)
- fontSize: 42px
- fontWeight: 700
- fontFamily: Poppins
- lineHeight: 1.2
- textShadow: 0 1px 4px rgba(0,0,0,0.4)
- display: block
- marginBottom: 12px

### Subtitle lines (.tp-caption - subtitle)
- color: rgb(255, 255, 255)
- fontSize: 18px
- fontWeight: 400
- display: block
- marginBottom: 6px
- textShadow: 0 1px 3px rgba(0,0,0,0.3)

### Dot indicators (.tp-bullets)
- position: absolute
- bottom: 20px
- left: 50%
- transform: translateX(-50%)
- display: flex
- gap: 8px

### Dot
- width: 10px
- height: 10px
- borderRadius: 50%
- backgroundColor: rgba(255,255,255,0.5)
- cursor: pointer
- transition: background-color 0.2s

### Active dot
- backgroundColor: rgb(236, 85, 152) = #ec5598

## States & Behaviors

### Auto-play
- Slides cycle automatically every ~5 seconds
- Transition: fade or slide (use fade for simplicity)
- Transition duration: 0.5s ease

### Manual navigation
- Click dots to jump to slide
- Direction: left → right cycling

## Slide Data (verbatim)

### Slide 1 — Cilt Bakımı
- Image: `/images/slider/cilt-bakimi.png`
- Title: "Cilt Bakımı"
- Subtitle 1: "Hydrafacial ile derinlemesine temizlik"
- Subtitle 2: "16 protokol içeren kapsamlı bakım"

### Slide 2 — Kaş Pudralama
- Image: `/images/slider/kas-pudralama.jpg`
- Title: "Kaş Pudralama"
- Subtitle 1: "seyrekleşen kaşlarda oluşan boşlukları doldurur."
- Subtitle 2: "kaşları olması gereken formuna getirir."
- Subtitle 3: "2 ile 3 yıl arası kalıcıdır."

### Slide 3 — Lazer Epilasyon
- Image: `/images/slider/laser.jpg`
- Title: "Lazer Epilasyon"
- Subtitle 1: "Gerçek diyot buz lazer ile"
- Subtitle 2: "istenmeyen tüylerden kurtul"

### Slide 4 — Protez Tırnak
- Image: `/images/slider/protez-tirnak-kalici-oje.jpg`
- Title: "Protez Tırnak & Kalıcı OJe"
- Subtitle 1: "Son dönemlerin en popüler güzellik trendi tırnaklar üzerinde toplanıyor"

### Slide 5 — Uygulama Aşamaları
- Image: `/images/slider/jel.jpg`
- Title: "Protez Tırnak Uygulama Aşamaları"
- Subtitle 1: "Makineli Manikür"
- Subtitle 2: "Jel Tırnak Uzatma"
- Subtitle 3: "Kalıcı Oje"
- Subtitle 4: "Nail ART"

## Assets
- All slide images in `/images/slider/`

## Responsive Behavior
- **Desktop (1440px):** 500px height, text right-aligned with padding
- **Tablet (768px):** ~350px height, text scales down
- **Mobile (390px):** ~250px height, text smaller, centered
