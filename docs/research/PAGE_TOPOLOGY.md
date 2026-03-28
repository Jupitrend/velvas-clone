# Page Topology — velvas.com

## Overall Structure
```
#safirPage
  <header>
    #topbar (div)          — dark bar with email/phone/social
    #header-sticky-wrapper — main nav with logo + menu (sticky)
  <div id="home">
    .revSliderWidget       — Hero image slider (500px tall)
    .aboutWidget.whiteBg   — About + 6 service cards
    .advancedPostsWidget1.lightBg — "Hizmetlerimiz" service grid carousel
    .customerWidget.lightBg — "Müşteri Yorumları" reviews carousel
    .galleryWidget.darkBg  — "Foto Galeri" photo gallery carousel
    .advancedPostsWidget2.lightBg — "Blog" 4-post 2×2 grid
  <footer id="footer">   — dark footer, 3 columns
  <a.sfrWhatsappButton.left> — Fixed WhatsApp button (left side)
```

## Sections (top to bottom)

| # | Name | Class | Bg | Interaction |
|---|------|-------|----|-------------|
| 1 | Top Bar | #topbar | #222222 | static |
| 2 | Main Nav | #header | white / sticky | scroll-triggered sticky |
| 3 | Hero Slider | .revSliderWidget | full-bleed images | auto-play carousel |
| 4 | About | .aboutWidget.whiteBg | #ffffff | static |
| 5 | Services Grid | .advancedPostsWidget1.lightBg | #f9f9f9 | carousel |
| 6 | Reviews | .customerWidget.lightBg | #f9f9f9 | carousel |
| 7 | Gallery | .galleryWidget.darkBg | #222222 | carousel |
| 8 | Blog | .advancedPostsWidget2.lightBg | #f9f9f9 | static grid |
| 9 | Footer | #footer | #222222 | static |

## Layout
- Max content width: 1180px
- Horizontal margin at 1440px: 130px each side
- All section content inside `.innerContainer` (max-width: 1180px)
- WhatsApp button: fixed, bottom: 40px, LEFT side (~40px from left), 60×60px

## Sticky Nav Behavior
- Nav starts at position relative/static on page load
- Becomes sticky (fixed top) when scrolled past top bar (50px)
- Adds box shadow and possibly shrinks on scroll
