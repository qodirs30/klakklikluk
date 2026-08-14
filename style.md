# Style Guide & Design Tokens (STYLE.md)

## 1. Color Palette (Extracted from Brand Asset)
Mengadopsi dominasi warna biru elektrik modern dan profesional yang merefleksikan teknologi, kepercayaan, dan kesegaran event.

- **Primary Colors**:
  - `Brand Blue` (`#0060DF` / `#0B63E5`): Aksen utama, tombol CTA, border highlight.
  - `Deep Navy` (`#0A192F` / `#07152B`): Background footer, teks header gelap, shadow container.
  - `Electric Blue Light` (`#3B82F6` / `#60A5FA`): Glow effects, pill badges, hover states.
- **Neutral & Background**:
  - `Pure White` (`#FFFFFF`): Warna teks card gelap, background kontras.
  - `Ice Blue / Off-White` (`#F4F8FC` / `#EEF4FA`): Background section netral agar tidak membosankan.
  - `Muted Slate` (`#64748B` / `#94A3B8`): Teks sekunder & deskripsi.
- **Accent / Status**:
  - `WhatsApp Green` (`#25D366`): Khusus icon & badge WhatsApp CTA.
  - `Gold / Cyan Badge` (`#00E5FF` atau `#F59E0B`): Badge Best Seller.

---

## 2. Typography
- **Primary Font**: `Plus Jakarta Sans` / `Inter` (Sans-Serif Modern)
  - Heading 1 (Hero): 48px - 64px (Bold / ExtraBold)
  - Heading 2 (Section): 32px - 40px (Bold)
  - Heading 3 (Card Titles): 20px - 24px (SemiBold)
  - Body Text: 15px - 16px (Regular / Medium, Line Height: 1.6)
  - Small / Badge: 12px - 14px (Bold, Tracking Wide)

---

## 3. UI Components & Patterns
- **Cards (Pricing & Features)**:
  - Radius: `rounded-2xl` (16px) hingga `rounded-3xl` (24px).
  - Surface: Solid brand blue background untuk card paket usaha (sesuai banner referensi) dengan teks putih kontras.
  - Checkmarks: Icon checklist bundar berwarna biru muda terang (`#60A5FA`).
- **Buttons**:
  - Primary CTA: Pill / Rounded (`rounded-full`), High contrast, hover scale effect (`hover:scale-105 transition-all`).
  - Drop Shadow: Subtle blue glow (`box-shadow: 0 10px 25px -5px rgba(11, 99, 229, 0.4)`).
- **Floating WhatsApp Widget**:
  - Posisi: Bottom Right (`bottom: 24px`, `right: 24px`), pulse animation.

---

## 4. Responsive Breakpoints
- **Mobile (`< 640px`)**: Single column layout, pricing cards horizontal swipeable / vertical stack, tap targets min 48px.
- **Tablet (`640px - 1024px`)**: 2-column grids.
- **Desktop (`> 1024px`)**: 3-column pricing comparison, split hero layout.