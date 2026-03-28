# WhatsAppButton Specification

## Overview
- **Target file:** `src/components/WhatsAppButton.tsx`
- **Screenshot:** `docs/design-references/desktop-1440-full.png` (bottom-left)
- **Interaction model:** static floating button

## DOM Structure
```
a.sfrWhatsappButton.left[href="https://wa.me/+905432504253?text=..."]
  img [src=whatsapp icon image]
```

## Computed Styles
- position: fixed
- bottom: 40px
- right: auto (LEFT SIDE of screen)
- left: ~40px (at 1440px: right=1340px means left≈40px)
- zIndex: 10
- width: 60px
- height: 60px
- borderRadius: 50%
- backgroundColor: #25d366 (WhatsApp green — use green color)
- display: flex
- alignItems: center
- justifyContent: center
- boxShadow: 0 2px 8px rgba(0,0,0,0.3)
- transition: transform 0.2s, box-shadow 0.2s

### Hover state
- transform: scale(1.1)
- boxShadow: 0 4px 12px rgba(0,0,0,0.4)

## States & Behaviors
- Fixed position, LEFT side of screen (40px from left)
- Always visible regardless of scroll
- Links to WhatsApp appointment booking

## Text Content
- href: https://wa.me/+905432504253?text=Merhaba%2C%20randevu%20almak%20istiyorum.
- Icon: WhatsappIcon from icons.tsx (white, 32px)

## Responsive Behavior
- Same position on all viewports
- May adjust size to 50px on mobile
