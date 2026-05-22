# Vercel + WordPress reverse proxy (önerilen)

Static iframe yerine **anasayfa Vercel’de**, alt sayfalar WordPress’te kalır. Hero görselleri ve tüm asset’ler sorunsuz çalışır.

## Mimari

```
https://dd.wordpressajansi.tr/
        │
        ▼ (Nginx / Cloudflare)
   ┌────┴────┐
   │  /      │────► Vercel (Next.js anasayfa + _next + hero)
   │ /_next  │
   │ /hero   │
   └────┬────┘
        │ /hakkimizda/, /wp-content/, /wp-admin/ …
        ▼
   WordPress (fabrica teması + dd-header)
```

- **Anasayfa:** Next tam sürüm (header dahil veya WP header için ayrı ayar)
- **Diğer URL’ler:** Mevcut WP
- **Menü linkleri:** Zaten `siteUrl()` → WP sayfaları

## 1. Vercel deploy

```bash
cd dd-new
# basePath KULLANMAYIN — kök domain için normal build
npm run build
```

Vercel projesinde **Environment Variables:**

| Değişken | Değer |
|----------|--------|
| `WORDPRESS_API_URL` | `https://dd.wordpressajansi.tr` |
| `NEXT_PUBLIC_WORDPRESS_URL` | `https://dd.wordpressajansi.tr` |

Deploy URL örneği: `https://dd-new.vercel.app`

## 2. Anasayfa: hangi header?

| Seçenek | Açıklama |
|---------|----------|
| **A — Next header** (basit) | Sadece `/` Vercel’e gider; Next `layout.tsx` header’ı kullanılır. WP sayfalarında `dd-header`. |
| **B — Hep WP header** | Next’te `/embed` route proxy edilir; karmaşık, önerilmez. |

**Öneri: Seçenek A** — anasayfa Vercel + Next header, iç sayfalar WP + `dd-header`.

## 3. Nginx (sunucuda)

`wordpress/nginx-vercel-proxy.conf.example` dosyasını site config’inize uyarlayın.

Özet kurallar:

1. `/_next`, `/hero`, favicon → Vercel  
2. `= /` (sadece anasayfa) → Vercel  
3. `/wp-content`, `/wp-admin`, `/wp-json`, `.php` → WordPress  
4. Diğer path’ler → WordPress (`/hakkimizda/` vb.)

SSL: `proxy_ssl_server_name on;` ve `Host` header’ı Vercel host adına.

## 4. Cloudflare (alternatif)

**Workers** veya **Origin Rules**:

- If URI Path equals `/` → redirect/proxy to Vercel  
- If URI Path starts with `/_next` → Vercel  
- Else → WordPress origin  

Page Rules ile de benzer mantık kurulabilir.

## 5. WordPress tarafı

- `fabrica` temasında **dd-header** alt sayfalarda kalsın  
- Anasayfa artık Vercel’den geldiği için WP’de “DD Anasayfa” şablonu **gerekmez**  
- WP **Ayarlar → Okuma** anasayfayı statik sayfa yapmayın; anasayfa proxy ile Next olur  

## 6. Avantajlar (iframe/static’e göre)

- Hero ve tüm `public/` dosyaları doğru yüklenir  
- Güncelleme: `git push` → Vercel otomatik deploy  
- Mobil menü / animasyonlar tam çalışır  
- SEO: tek HTML, iframe değil  

## 7. Dikkat

- Vercel ve WP **aynı domain** altında; çerez/oturum ayrı kalır (genelde sorun olmaz)  
- Önbellek (LiteSpeed): `/_next` ve `/` için Vercel’e bypass  
- İlk yüklemede DNS + SSL doğrulayın  

## Hızlı test (proxy öncesi)

Vercel URL’yi doğrudan açın: `https://PROJE.vercel.app` — hero görselleri görünmeli.

Proxy sonrası: `https://dd.wordpressajansi.tr/` aynı görünmeli.
