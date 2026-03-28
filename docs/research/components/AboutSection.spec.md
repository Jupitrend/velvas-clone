# AboutSection Specification

## Overview
- **Target file:** `src/components/AboutSection.tsx`
- **Screenshot:** `docs/design-references/desktop-1440-full.png` (about area)
- **Interaction model:** static

## DOM Structure
```
.aboutWidget.whiteBg.homeWidget
  .innerContainer (max-width: 1180px)
    .widgetContent
      .infoBlock (left side)
        .widgetHeading
          .text > .title > h2 "VelVas Profesyonel"
          span.safiricon.icon > svg (safiricon-icon29 = nail/finger icon)
          .slogan (two-line description text)
        .description (empty)
      .menuBlock (right side - 3×2 grid of services)
        .item-container (×6)
          .item
            a[href] OR span
              span.safiricon.icon > svg (safiricon-icon56 = heart/nail icon)
              .text > .table > .cell
                .title (service name in uppercase)
                .desc (short description)
```

## Computed Styles

### .aboutWidget
- backgroundColor: rgb(255, 255, 255)
- padding: 0

### .innerContainer
- maxWidth: 1180px
- margin: 0 auto (margin: 0px in computed — uses 130px side margins from parent)
- padding: 0 5px

### .widgetContent
- display: flex (or two-column layout)
- gap: 30px
- paddingTop: 40px
- paddingBottom: 40px

### .infoBlock
- flex: 0 0 auto
- width: ~35% or fixed width
- paddingRight: 30px

### h2 (VelVas Profesyonel)
- fontSize: 22px
- fontWeight: 700
- color: rgb(236, 85, 152) = #ec5598
- marginBottom: 8px

### .safiricon.icon (decorative icon below h2)
- color: rgb(236, 85, 152)
- fontSize: 20px
- display: block
- marginBottom: 16px

### .slogan
- fontSize: 14px
- color: rgb(46, 46, 46)
- lineHeight: 1.7
- marginTop: 12px

### .menuBlock
- display: flex
- flexWrap: wrap
- gap: 0

### .item-container
- width: 33.33% (3 columns)
- padding: 12px

### .item
- display: flex
- alignItems: flex-start
- gap: 12px
- padding: 12px 0

### span.safiricon.icon (pink circle icon)
- width: 60px
- height: 60px
- borderRadius: 50%
- backgroundColor: rgb(238, 238, 238) = #eeeeee
- display: flex
- alignItems: center
- justifyContent: center
- flexShrink: 0
- color: rgb(236, 85, 152)

### .title (service name)
- fontSize: 17px
- fontWeight: 700
- color: rgb(34, 34, 34) = #222222
- marginBottom: 4px
- textTransform: uppercase (shown in caps)

### .desc
- fontSize: 13px
- color: rgb(100, 100, 100)
- lineHeight: 1.5

## States & Behaviors
- Static — no hover states documented
- The "PROTEZ TIRNAK" item has an anchor; others are plain divs (no links)

## Service Items (verbatim)
| Title | Description | href |
|-------|-------------|------|
| PROTEZ TIRNAK | Jel teknolojisi ile tırnaklarınıza kusursuz bir görünüm kazandırıyoruz. | /protez-tirnak/ |
| KALICI OJE | Kalıcılığı 3,4 hafta boyunca devam eden kusursuz tırnaklar. | (no link) |
| NAİL ART | Özel tekniklerimiz ile tırnaklarınıza benzersiz görünümler kazandırıyoruz. | (no link) |
| MAKİNELİ MANİKÜR | Normal maniküre göre %90 oranında daha hijyen ve sterilize uygulamadır. | (no link) |
| MAKİNELİ PEDİKÜR | Batık problemine karşı öğütme sistemi ile kalıcı çözüm sunar. | (no link) |
| DETOX PEELİNG | El ve ayaklarda, oluşan ölü deriyi temizler okyanus mineralleri ile cildi yeniler. | (no link) |

## Heading Text (verbatim)
- h2: "VelVas Profesyonel"
- Slogan: "Nasıl ki güzel bir makyaj ve güzel kıyafetlerin tamamlayıcı unsuru güzel ve bakımlı eller ise, bakımlı ellerin de muhakkak en önemli tamamlayıcısı tırnaklarımızdır."

## Assets
- Icons: NailHeartIcon from icons.tsx (for service items)

## Responsive Behavior
- **Desktop (1440px):** Two-column (infoBlock left ~35%, menuBlock right 3×2 grid)
- **Mobile (390px):** Single column, menuBlock becomes 2-column grid, infoBlock stacks above
- **Breakpoint:** ~768px
