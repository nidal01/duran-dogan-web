# Duran Doğan — Anasayfa (Next.js)

WordPress (`fabrica` teması) ile birlikte çalışan yeni anasayfa. Alt sayfalar WordPress’te; anasayfa **Vercel** üzerinde reverse proxy ile sunulur.

## Geliştirme

```bash
npm install
cp .env.example .env.local   # isteğe bağlı
npm run dev
```

## Vercel deploy

1. [GitHub](https://github.com/new) → yeni repo → bu projeyi push edin  
2. [vercel.com](https://vercel.com) → **Import Git Repository**  
3. Environment variables:

| Key | Value |
|-----|--------|
| `WORDPRESS_API_URL` | `https://dd.wordpressajansi.tr` |
| `NEXT_PUBLIC_WORDPRESS_URL` | `https://dd.wordpressajansi.tr` |

4. Deploy → `https://PROJE.vercel.app` üzerinde hero ve tüm bölümler test edilir  

**Önemli:** Vercel build’de `NEXT_PUBLIC_BASE_PATH` tanımlamayın (yalnızca WP static export için).

## WordPress (fabrica)

- Header: `wordpress/dd-header/` → `wp-content/themes/fabrica/dd-header/`  
- Menü senkron: `npm run sync:wp-nav`  
- Reverse proxy: `docs/vercel-reverse-proxy.md`, `wordpress/nginx-vercel-proxy.conf.example`  

## Komutlar

| Komut | Açıklama |
|--------|----------|
| `npm run dev` | Yerel geliştirme |
| `npm run build` | Production build (Vercel) |
| `npm run build:wp-home` | WP iframe static export (alternatif) |
| `npm run sync:wp-nav` | `nav.json` → WordPress header |

## Dokümantasyon

- Vercel + proxy: `docs/vercel-reverse-proxy.md`
- WP header: `wordpress/README.md`
- WP anasayfa static: `wordpress/dd-homepage/README.md`
