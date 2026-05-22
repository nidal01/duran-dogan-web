# Duran Doğan — Web Yenileme Tasarım Spec

**Tarih:** 2026-05-21  
**Durum:** Onay bekliyor / MVP uygulama başladı

## Amaç

Mevcut WordPress + Elementor + Revolution Slider sitesinin görsel dilini koruyarak; scroll-driven animasyonlar, 3D ambalaj hero ve modern React arayüzü ile kurumsal güven ve yenilik algısını güçlendirmek.

## Marka

| Token | Değer |
|-------|--------|
| Primary | `#8e292b` |
| Primary dark | `#882731` |
| Accent hover | `#6e1f27` |
| Dark bg | `#0B0D26` |
| Light bg | `#F8F8F8` |
| Font display | Outfit |
| Font body | DM Sans |

## Mimari (Önerilen: A)

**A — Next.js statik ön yüz (seçilen)**  
- `dd-new` repo: React 19 + Next.js App Router  
- İçerik şimdilik statik JSON/TS (WordPress REST API Phase 2)  
- Deploy: Vercel / statik export  
- WordPress canlıda kalır; yeni site subdomain veya reverse proxy ile geçiş

**B — Headless WordPress**  
- WP REST + ACF → Next.js ISR  
- Daha uzun entegrasyon; editörler WP'de kalır

**C — Sadece Elementor custom code**  
- Mevcut altyapı; 3D/scroll sınırlı; önerilmez

## Sayfa yapısı (Anasayfa)

1. **Immersive hero** — R3F karton kutu + scroll pin + metin reveal  
2. **Split CTA** — çapraz kesim (mevcut dd-split-hero evrimi)  
3. **Hakkımızda** — 90 yıl, imza görseli, parallax  
4. **Hizmetler** — horizontal scroll / kart hover (marka rengi)  
5. **Global ihracat** — 3D dünya veya animated map pins  
6. **Misyon** — koyu bölüm, typed headline  
7. **Referanslar** — focus carousel (mevcut dd-focus)  
8. **Haberler** — grid  
9. **Footer** — kolonlar + bülten  
10. **Sticky teklif bar** — scroll > 300px glassmorphism

## Teknik bileşenler (21st.dev ilhamı)

- Lenis smooth scroll + GSAP ScrollTrigger scrub  
- Framer Motion section reveals  
- `@react-three/fiber` + `drei` — ambalaj kutusu, scroll rotation  
- `prefers-reduced-motion` fallback

## Performans

- 3D lazy load (`dynamic`, ssr: false)  
- Mobil: 3D basitleştirilmiş / statik poster  
- LCP: hero poster image + progressive 3D

## Kapsam dışı (MVP)

- WooCommerce, çoklu dil, WP admin entegrasyonu, tüm alt sayfalar

## Başarı kriterleri

- İlk ekranda “premium ambalaj üreticisi” algısı  
- Scroll akıcı, 60fps hedef (desktop)  
- Mobil kullanılabilir navigasyon  
- Mevcut TR içerik ve iletişim bilgileri korunmuş
