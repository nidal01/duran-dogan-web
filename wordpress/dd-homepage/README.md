# Anasayfa import (Next.js → WordPress)

Header’ı kapattıktan sonra anasayfa bu paketle WordPress’e alınır.

## 1. Export (bilgisayarınızda)

Proje kökünde:

```bash
npm run build:wp-home
```

**Zorunlu:** Tema yolunu build sırasında verin (CSS/JS/hero görselleri doğru yüklenir):

```bash
NEXT_PUBLIC_BASE_PATH=/wp-content/themes/SIZIN-TEMANIZ/dd-homepage/static \
WORDPRESS_API_URL=https://dd.wordpressajansi.tr \
NEXT_PUBLIC_WORDPRESS_URL=https://dd.wordpressajansi.tr \
npm run build:wp-home
```

`SIZIN-TEMANIZ` → sunucudaki gerçek tema klasör adı (ör. **fabrica** → `/wp-content/themes/fabrica/`).

Çıktı: `wordpress/dd-homepage/static/embed.html` (+ `_next`, `hero/` dosyaları).

## 2. Sunucuya yükle

Şu klasörü **temanın içine** kopyalayın:

```
wp-content/themes/SIZIN-TEMANIZ/dd-homepage/
├── dd-homepage.php          ← sayfa şablonu
├── dd-homepage.css
├── functions-snippet.php
└── static/                  ← build çıktısı (tüm klasör)
    ├── embed.html
    ├── _next/
    └── hero/
```

`public/hero/` görselleri `static/embed/hero/` altında olmalı — export bunları kopyalar.

## 3. functions.php

```php
require_once get_template_directory() . '/dd-homepage/functions-snippet.php';
```

(dd-header zaten yüklüyse ayrı satır.)

## 4. WordPress ayarları

1. **Sayfalar → Yeni** (veya mevcut anasayfa) → başlık: Anasayfa  
2. Sağ panel → **Şablon** → **DD Anasayfa (Next)**  
3. **Ayarlar → Okuma** → “Statik sayfa” → Anasayfa = bu sayfa  
4. Kaydet, önbelleği temizle (LiteSpeed / WP Rocket vb.)

## 5. Kontrol

- Üstte yalnızca **dd-header** (tema header’ı yok)  
- Altında Next anasayfa (iframe içinde `embed.html`)  
- Hero slaytları, bölümler, haberler görünür  
- Butonlar WP sayfalarına gider  

Doğrudan test:  
`https://SITENIZ.com/wp-content/themes/SIZIN-TEMANIZ/dd-homepage/static/embed.html`  
Bu URL düzgün açılıyorsa şablon da çalışır.

## Sorun giderme

| Sorun | Çözüm |
|--------|--------|
| “Static dosyalar bulunamadı” | `static/embed.html` tema yolunda mı? |
| Stil yok / bozuk sayfa | Export’u `NEXT_PUBLIC_BASE_PATH` ile yeniden alın |
| Çift header | Tema header’ı kapalı + şablon DD Anasayfa |
| Haberler boş | Build sırasında `WORDPRESS_API_URL` erişilebilir olmalı |

## Güncelleme

Anasayfada değişiklik yaptıktan sonra:

```bash
npm run build:wp-home
```

Sunucudaki `dd-homepage/static/` klasörünü yenisiyle değiştirin.
