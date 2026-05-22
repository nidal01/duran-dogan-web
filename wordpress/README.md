# WordPress entegrasyon rehberi

Next.js projesi ile WordPress **aynı menü ve link yapısını** paylaşır. Üretim sitesi WordPress’te kalır; Next anasayfa tasarımı ayrıca deploy edilebilir.

## Mimari özet

| Parça | Nerede çalışır | Dosya |
|--------|----------------|--------|
| Menü + URL’ler | Ortak kaynak | `src/data/nav.json` |
| Header (WP sayfaları) | Tema içi PHP | `wordpress/dd-header/` |
| Header (Next) | `layout.tsx` | `src/components/layout/Header.tsx` |
| Anasayfa tasarımı | Next deploy | `src/app/page.tsx` |
| Alt sayfalar (Hakkımızda, Portföy…) | WordPress | Mevcut WP sayfaları |
| Haberler | WP REST API | `WORDPRESS_API_URL` |

**Önemli:** Anasayfadaki butonlar `siteUrl()` ile WordPress sayfalarına gider (`https://siteniz.com/hakkimizda/` vb.). Next’i WP’ye gömmek zorunda değilsiniz; header’ı WP temasına takmanız yeterli olabilir.

---

## Adım 1 — Header’ı temaya kurun (tüm WP sayfaları)

### 1.1 Dosyaları kopyalayın

`wordpress/dd-header/` klasörünün **tamamını** özel temanıza kopyalayın:

```
wp-content/themes/SIZIN-TEMANIZ/dd-header/
├── dd-header.php
├── dd-header.css
├── dd-header.js
├── nav.json
└── functions-snippet.php
```

FTP/SFTP veya tema ZIP ile yükleyebilirsiniz.

### 1.2 `functions.php`

Temanızın `functions.php` dosyasına ekleyin:

```php
require_once get_template_directory() . '/dd-header/dd-header.php';

add_action('wp_enqueue_scripts', 'dd_header_register_assets');
```

Child tema kullanıyorsanız `get_stylesheet_directory()` da çalışır (paket önce child, sonra parent’ta `nav.json` arar).

### 1.3 Eski tema header’ını kapatın

`dd_render_header()` çağırırken **`body_class` mutlaka** `dd-use-custom-header` olsun (CSS ile eski header gizlenir):

```php
dd_render_header([
    'cta_url' => home_url('/iletisim/'),
    'body_class' => 'dd-use-custom-header',
]);
```

#### Yöntem 1 — CSS (çoğu tema, en kolay)

Yukarıdaki `body_class` yeterli. Gizlenen seçiciler: `.top_panel`, `#masthead`, `.elementor-location-header` vb.

Hâlâ görünüyorsa: sayfada sağ tık → İncele → eski header’ın `class` veya `id` değerini bulun, `dd-header.css` dosyasının sonuna ekleyin:

```css
body.dd-use-custom-header .SIZIN-HEADER-SINIFI {
  display: none !important;
}
```

#### Yöntem 2 — PHP (kalıcı, önerilen)

Tema `header.php` dosyasını açın. Şuna benzer blokları **silin veya yorumlayın**:

```php
<?php get_template_part('templates/header'); ?>
<?php get_template_part('templates/header-navi'); ?>
<div class="top_panel">...</div>
```

Yerine sadece:

```php
<?php
dd_render_header([
    'cta_url' => home_url('/iletisim/'),
    'body_class' => 'dd-use-custom-header',
]);
```

`get_header()` satırını **kaldırmayın** (WP `<head>` için gerekli); sadece **görünen header HTML’ini** çıkarın.

#### Yöntem 3 — Elementor Theme Builder

1. **Elementor → Theme Builder → Header**
2. “Tüm site” veya ilgili şablonu **Sil** veya **Yayından kaldır**
3. Veya şablonu bırakıp koşulda “Exclude entire site” kullanın
4. DD header’ı `wp_body_open` veya `header.php` ile ekleyin

#### Yöntem 4 — Tema ayarları

Bazı temalarda: **Görünüm → Özelleştir → Header** → “Disable / Hide header” veya “Transparent header only”.

---

### 1.4 DD header’ı sayfaya ekleyin

Tema yapınıza göre **bir** yöntem seçin.

**Yöntem A — `header.php` içinde**

```php
<?php
// Eski top_panel / site-header çıktısını kaldırın veya yorumlayın
dd_render_header([
    'cta_url' => home_url('/iletisim/'),
    'body_class' => 'dd-use-custom-header',
]);
?>
```

**Yöntem B — Hook (Elementor / tema `wp_body_open` destekliyorsa)**

`functions.php`:

```php
function dd_output_custom_header(): void {
    dd_render_header([
        'cta_url' => home_url('/iletisim/'),
        'body_class' => 'dd-use-custom-header',
    ]);
}
add_action('wp_body_open', 'dd_output_custom_header', 5);
```

`dd-use-custom-header` sınıfı eski `.top_panel` alanını CSS ile gizler (`dd-header.css` sonunda).

### 1.5 Üst boşluk (sabit header payı)

Çoğu sayfada içerik header altında kalmaması için `body.dd-has-dd-header` otomatik eklenir (`dd-header.js`).

Anasayfada hero tam ekran ve üst padding istemiyorsanız:

```php
add_filter('body_class', function ($classes) {
    if (is_front_page()) {
        $classes[] = 'dd-front-hero';
    }
    return $classes;
});
```

---

## Adım 2 — Menüyü senkron tutun

Menüyü **yalnızca** Next projesinde düzenleyin:

1. `src/data/nav.json` dosyasını güncelleyin  
2. Terminalde:

```bash
npm run sync:wp-nav
```

Bu komut `wordpress/dd-header/nav.json` dosyasını günceller. Aynı dosyayı sunucudaki temadaki `dd-header/nav.json` ile değiştirin (veya tüm `dd-header` klasörünü yeniden yükleyin).

Next ve WordPress header **aynı linkleri** kullanır.

---

## Adım 3 — Anasayfa import (hazır paket)

Detaylı adımlar: **`dd-homepage/README.md`**

Özet:

```bash
NEXT_PUBLIC_BASE_PATH=/wp-content/themes/SIZIN-TEMANIZ/dd-homepage/static npm run build:wp-home
```

`wordpress/dd-homepage/` klasörünü temaya kopyalayın → Sayfa şablonu **DD Anasayfa (Next)** → Okuma ayarlarında statik anasayfa.

---

## Adım 4 — Vercel + reverse proxy (önerilen, hero sorunu yok)

Hero görselleri static iframe’de path yüzünden kaybolabiliyor. **Kalıcı çözüm:**

1. Next’i **basePath olmadan** Vercel’e deploy edin (`npm run build`)
2. Sunucuda yalnızca `/`, `/_next`, `/hero` → Vercel; diğer URL’ler → WordPress
3. Detay: `docs/vercel-reverse-proxy.md` ve `nginx-vercel-proxy.conf.example`

Bu yöntemde WP “DD Anasayfa” şablonu gerekmez; anasayfa doğrudan Next olur.

---

## Adım 5 — Anasayfa (alternatif: static iframe)

Üç pratik seçenek:

### Seçenek A — Önerilen: Alt domain veya path (reverse proxy)

| URL | Hedef |
|-----|--------|
| `https://durandogan.com/` | Next.js (Vercel / sunucu) |
| `https://durandogan.com/hakkimizda/` | WordPress |
| `https://durandogan.com/iletisim/` | WordPress |

**Nginx örneği** (sadece `/` Next’e):

```nginx
location = / {
    proxy_pass https://NEXT_DEPLOY_URL;
    proxy_set_header Host $host;
}
# Diğer tüm istekler WordPress (mevcut kurallarınız)
```

- Header Next’te (`layout.tsx`) anasayfada görünür  
- Alt sayfalarda WP temasındaki `dd-header` kullanılır  
- İki header’ın görünümü aynı menü JSON ile uyumludur  

Deploy:

```bash
npm run build
# Vercel: vercel deploy
# veya: npm run start -H 0.0.0.0
```

`.env` (production):

```
WORDPRESS_API_URL=https://dd.wordpressajansi.tr
NEXT_PUBLIC_WORDPRESS_URL=https://dd.wordpressajansi.tr
```

### Seçenek B — Sadece WordPress (Next referans / staging)

- Canlı site tamamen WordPress + Elementor kalır  
- `dd-header` paketi tüm sayfalarda yeni menüyü gösterir  
- Next projesi tasarım referansı veya gelecekteki anasayfa için geliştirme ortamı olur  
- Anasayfa içeriğini Elementor ile bölüm bölüm yeniden kurarsınız (veya HTML export)

**En hızlı canlıya alma yolu budur** — sadece Adım 1 + 2.

### Seçenek C — WP anasayfada iframe (hızlı test, SEO zayıf)

WordPress anasayfa şablonunda:

```html
<iframe src="https://NEXT_DEPLOY_URL" style="width:100%;min-height:100vh;border:0" title="Anasayfa"></iframe>
```

- Üstte WP `dd_render_header()` **veya** iframe içinde Next header (çift header olmamasına dikkat)  
- SEO ve mobil için kalıcı çözüm değildir  

---

## Adım 4 — Ortam değişkenleri

Next (`.env.local`):

```env
WORDPRESS_API_URL=https://dd.wordpressajansi.tr
NEXT_PUBLIC_WORDPRESS_URL=https://dd.wordpressajansi.tr
```

WordPress tarafında ekstra eklenti gerekmez; menü `nav.json` ile gelir.

---

## Adım 5 — Haberler (REST API)

`News` bölümü zaten `WORDPRESS_API_URL/wp-json/wp/v2/posts` kullanır. WP’de REST API açık olmalı (varsayılan açıktır).

---

## Kontrol listesi

- [ ] `dd-header/` temada mevcut  
- [ ] `functions.php` require + `wp_enqueue_scripts`  
- [ ] Eski tema header’ı gizlendi  
- [ ] Mobil menü açılıyor, alt menüler çalışıyor  
- [ ] Teklif Alın → `/iletisim/`  
- [ ] `nav.json` sunucuda güncel (`npm run sync:wp-nav`)  
- [ ] Anasayfa stratejisi seçildi (A / B / C)  

---

## Sık sorunlar

**Çift header**  
Hem tema `get_header()` hem `dd_render_header()` çalışıyorsa ikisi birden görünür. Birini kapatın.

**Menü linkleri yanlış domain**  
`nav.json` yolları `/hakkimizda/` gibi göreli olmalı; PHP `home_url()` ile birleştirir.

**Mobil menü açılmıyor**  
`dd-header.js` yüklendiğini tarayıcı ağı sekmesinde kontrol edin; önbellek eklentisi JS’i birleştirmesin.

**Next anasayfa WP linkine gitmiyor**  
`NEXT_PUBLIC_WORDPRESS_URL` doğru domain olmalı.

---

## Özet öneri (dd.wordpressajansi.tr için)

1. **Hemen:** Adım 1–2 ile `dd-header` paketini canlı WP temasına kurun.  
2. **Menü:** `src/data/nav.json` → `npm run sync:wp-nav` → sunucuya yükle.  
3. **Anasayfa:** Kısa vadede Elementor anasayfa + yeni header; orta vadede Next’i Vercel’e alıp `/` için reverse proxy (Seçenek A).

Sorularınız için: tema adı (Elementor header hook’u) ve hosting (cPanel / Nginx / Cloudflare) bilgisiyle proxy kuralı netleştirilebilir.
