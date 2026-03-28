# BlogSection Specification

## Overview
- **Target file:** `src/components/BlogSection.tsx`
- **Screenshot:** `docs/design-references/desktop-1440-full.png` (blog area)
- **Interaction model:** static 2×2 grid

## DOM Structure
```
.advancedPostsWidget2.lightBg.homeWidget
  .innerContainer
    .widgetContent
      .widgetHeading
        .text > .title "Blog"
        span.safiricon.icon > svg (blog/safiricon-icon45)
      .items
        .item-container (×4)
          .item
            .thumb
              .date > span "DD.MM.YYYY" (pink badge, absolute positioned)
              a[href] > .safirthumb > .thumbnail > .center > img (250×141)
            .detail
              .title > a[href] (post title)
              .desc (excerpt text)
              a.linktext[href] "Devamını Oku →"
```

## Computed Styles

### .advancedPostsWidget2
- backgroundColor: rgb(249, 249, 249)

### .innerContainer
- maxWidth: 1180px
- margin: 0 130px
- padding: 40px 5px

### .items
- display: grid
- gridTemplateColumns: 1fr 1fr (2 columns)
- gap: 20px

### .item
- display: flex
- flexDirection: row
- gap: 16px
- marginBottom: 20px

### .item .thumb
- position: relative
- flexShrink: 0
- width: 250px

### .item .thumb img
- width: 250px
- height: 141px
- objectFit: cover
- display: block

### .date
- position: absolute
- top: auto → bottom edge of image
- left: 0
- backgroundColor: rgb(236, 85, 152) = #ec5598
- color: rgb(255, 255, 255)
- fontSize: 12px
- fontWeight: 400
- lineHeight: 24px
- height: 24px
- padding: 0 12px
- borderRadius: 3px 0 0
- zIndex: 2
- (positioned at bottom-left of image)

### .item .detail
- flex: 1
- display: flex
- flexDirection: column
- justifyContent: center

### .item .detail .title a
- fontSize: 15px
- fontWeight: 700
- color: rgb(34, 34, 34)
- lineHeight: 1.4
- display: block
- marginBottom: 6px

### .item .detail .title a:hover
- color: rgb(236, 85, 152)

### .item .detail .desc
- fontSize: 13px
- color: rgb(100, 100, 100)
- lineHeight: 1.5
- marginBottom: 8px

### .item .detail a.linktext
- fontSize: 13px
- color: rgb(236, 85, 152)
- fontWeight: 500

## States & Behaviors
- Static — hover changes title link color to pink
- "Devamını Oku →" link hover: underline

## Blog Posts (verbatim)
### Post 1
- Date: "03.06.2024"
- Title: "Güneş Koruyucu (SPF50) neden ve nasıl Kullanmalıyız?"
- Excerpt: "Güneş Koruyucu, Güneşli bir güne uyanmak ruhumuzu canlandırsa da, güneş ışınlarının cildimize olan etkileri maalesef..."
- Image: `/images/blog/gunes-koruyucu.jpg`
- href: /gunes-koruyucu-spf50-neden-ve-nasil-kullanmaliyiz/

### Post 2
- Date: "23.04.2024"
- Title: "Cilt serumu nasıl kullanılır Doğru ve etkili Yöntem"
- Excerpt: "Cilt bakımında son dönemlerin gözde ürünlerinden biri olan cilt serumları, cilde doğrudan etki ederek sağlığını..."
- Image: `/images/blog/cilt-serumu.png`
- href: /cilt-serumu-nasil-kullanilir-dogru-ve-etkili-yontem/

### Post 3
- Date: "07.02.2024"
- Title: "İğneli epilasyon Nedir 3 çeşit cihaz ve uygulama ?"
- Excerpt: "İğneli epilasyon, elektroliz olarak da bilinen bir epilasyon yöntemidir. Bu yöntemde, ince bir iğne kullanılarak..."
- Image: `/images/blog/igneli-epilasyon.png`
- href: /igneli-epilasyon-nedir-3-cesit-cihaz-ve-uygulama/

### Post 4
- Date: "19.01.2024"
- Title: "keratin nedir ? 10 başlıkta faydaları ve kullanımı"
- Excerpt: "Keratin nedir ? Saç bakım ürünlerinde sıklıkla rastlanan keratin, saç, tırnak, diş ve derinin güçlenmesine..."
- Image: `/images/blog/keratin.jpg`
- href: /keratin-nedir-10-baslikta-faydalari-ve-kullanimi/

## Assets
- BlogIcon from icons.tsx
- Blog images in `/images/blog/`

## Responsive Behavior
- **Desktop (1440px):** 2-column grid, each post is horizontal (thumb left + detail right)
- **Mobile (390px):** 1-column, posts stack vertically
