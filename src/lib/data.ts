export const brand = {
  name: "Duran Doğan",
  tagline: "Ambalajda Öncü Marka",
  phone: "+90 212 771 46 06",
  fax: "+90 212 771 46 26",
  email: "info@durandogan.com",
  address:
    "Hadımköy Mahallesi, Mustafa İnan Caddesi No:41 34555 Arnavutköy, İstanbul, Türkiye",
} as const;

export { navLinks, brandLogo, WORDPRESS_SITE, type NavLinkItem } from "@/lib/nav";

export const heroSlides = [
  {
    title: "Duran Doğan",
    subtitle: "90 Yıllık Tecrübe, Geleceğe Üretim",
    description:
      "Ambalaj üretiminde 90 yıllık birikimimizle; 3 fabrikamız ve 30.000 m² kapalı alan kapasitemizle yüzlerce markaya değer katıyoruz.",
    cta: "Daha Fazla",
    image: "/hero/hero-01-uretim.png",
    imagePosition: "center center" as const,
    alt: "Otomatik ambalaj üretim hattı ve konveyör bantlar",
  },
  {
    title: "Sürdürülebilir Ambalaj",
    subtitle: "Çevreci Üretim, Teknolojik Altyapı",
    description:
      "Çevreye duyarlı yaklaşımımızı teknoloji yatırımlarıyla büyütüyor, ambalaj üretimindeki uzmanlığımızı İstanbul'dan dünyaya taşıyoruz.",
    cta: "Keşfet",
    image: "/hero/hero-02-surdurulebilir.png",
    imagePosition: "center 40%" as const,
  },
  {
    title: "AR-GE & Kalite",
    subtitle: "Markanıza Değer Katan Üretim",
    description:
      "AR-GE çalışmaları, kalite yönetim sistemleri ve analiz altyapımızla ambalaj üretimini güven ve yüksek standartla buluşturuyoruz.",
    cta: "Hakkımızda",
    image: "/hero/hero-03-kalite.png",
    imagePosition: "center 35%" as const,
  },
] as const;

export const services = [
  {
    title: "Özel Tasarım Ambalajlar",
    description:
      "Markanıza özel ölçü, form ve baskı seçenekleriyle raf etkisi yüksek ambalaj çözümleri üretiyoruz.",
    icon: "package",
  },
  {
    title: "Metalize & Özel Efekt Baskı",
    description:
      "Metalize, lak, gofre ve özel efektlerle premium görünüm sağlayan yüksek kalite baskı uygulamaları.",
    icon: "sparkles",
  },
  {
    title: "Sürdürülebilir Üretim",
    description:
      "Çevreci malzeme ve süreçlerle geri dönüştürülebilir ambalaj çözümleri geliştiriyoruz.",
    icon: "leaf",
  },
  {
    title: "Kalite Kontrol & İzlenebilirlik",
    description:
      "Üretimin her aşamasında kontrol süreçleriyle tutarlı kalite ve izlenebilirlik sağlıyoruz.",
    icon: "shield",
  },
] as const;

export const stats = [
  { value: 98, suffix: "+", label: "Proje" },
  { value: 65, suffix: "+", label: "Partner" },
  { value: 90, suffix: "", label: "Yıl" },
  { value: 15, suffix: "+", label: "Ülke" },
] as const;

export const regions = [
  { name: "Avrupa", x: 52, y: 38 },
  { name: "Orta Doğu", x: 58, y: 48 },
  { name: "Asya", x: 72, y: 42 },
  { name: "Amerika", x: 22, y: 45 },
  { name: "Afrika", x: 54, y: 58 },
] as const;

export const testimonials = [
  {
    company: "Korozo Flexibles",
    role: "İş Ortağımız",
    text: "Duran Doğan kalite ve hizmet anlayışı ile en önemli karton ambalaj tedarikçimizdir. Satış sonrası hizmetleriyle tüm sorunlarımıza ortak olmakta ve çözümler üretmektedir.",
  },
  {
    company: "Ülker",
    role: "İş Ortağımız",
    text: "Zor günlerde gösterdiğiniz emek ve fedakarlık azımsanamaz. Destekleriniz ve el birliği ile bu zor günleri atlatacağımıza inanıyoruz.",
  },
  {
    company: "Lila Kağıt",
    role: "İş Ortağımız",
    text: "Uyum içinde çalışıyoruz. Yakaladığımız sinerji iş süreçlerimize yansıyor ve son derece verimli bir çalışma modeli ortaya çıkıyor.",
  },
  {
    company: "Benat's",
    role: "İş Ortağımız",
    text: "70 ülkeye ihracat gerçekleştirebiliyorsak, bu başarıda tedarikçi firmaların katkısı da büyüktür. Güzel birlikteliğimizin devamı dileğiyle.",
  },
] as const;

export const news = [
  {
    title: "Sürdürülebilirlik Ödülünü Kazandık",
    date: "Şubat 20, 2023",
    category: "Haberler",
  },
  {
    title: "Duran Doğan Ambalaj, CDP SEA A Listesi Başarısı",
    date: "Şubat 12, 2024",
    category: "Haberler",
  },
  {
    title: "InSoft IMP Yazılımını Devreye Aldık",
    date: "Şubat 12, 2025",
    category: "Haberler",
  },
] as const;

export const clients = [
  "Korozo",
  "Ülker",
  "Lila",
  "Benat's",
  "Global FMCG",
  "Premium Markalar",
] as const;

export const highlightStats = [
  { value: 90, suffix: "+", label: "Yıllık Tecrübe" },
  { value: 3, suffix: "", label: "Üretim Tesisi" },
  { value: 30, suffix: "K", label: "m² Kapalı Alan" },
  { value: 70, suffix: "+", label: "İhracat Ülkesi" },
] as const;

export const productionSteps = [
  {
    step: "01",
    title: "Tasarım & AR-GE",
    description:
      "Marka kimliğinize uygun ambalaj tasarımı, numune üretimi ve teknik onay süreçleri.",
  },
  {
    step: "02",
    title: "Baskı & Kaplama",
    description:
      "Ofset, metalize, lak ve özel efekt baskılarla premium görünüm ve yüksek renk tutarlılığı.",
  },
  {
    step: "03",
    title: "Kesim & Şekillendirme",
    description:
      "Hassas kesim, gofre, pencere ve özel form uygulamalarıyla ürününüze özel ambalaj.",
  },
  {
    step: "04",
    title: "Montaj & Paketleme",
    description:
      "Otomatik montaj hatlarında hızlı ve güvenilir üretim, sevkiyata hazır teslimat.",
  },
  {
    step: "05",
    title: "Kalite Kontrol",
    description:
      "Her aşamada ölçüm, test ve izlenebilirlik ile tutarlı kalite güvencesi.",
  },
] as const;

export const portfolioItems = [
  {
    title: "Katlanır Karton",
    description: "Gıda, kozmetik ve FMCG için yüksek hacimli karton ambalaj çözümleri.",
    tag: "FMCG",
    image:
      "https://dd.wordpressajansi.tr/wp-content/uploads/2023/02/ambalaj-tasarimi-840x458.png",
    span: "lg" as const,
  },
  {
    title: "Rigid Box",
    description: "Premium ürünler için sert kutu ve lüks açılış deneyimi.",
    tag: "Premium",
    image:
      "https://dd.wordpressajansi.tr/wp-content/uploads/elementor/thumbs/gorsel_netlestirilmis_2x-rjrhas35q2sk9d6q1yowztdsf8fg0999oyr3ynz48k.png",
    span: "sm" as const,
  },
  {
    title: "Metalize Ambalaj",
    description: "Raf etkisi yüksek metalize ve özel efekt baskı uygulamaları.",
    tag: "Özel Efekt",
    image:
      "https://dd.wordpressajansi.tr/wp-content/uploads/2023/02/ambalaj-tasarimi-840x458.png",
    span: "sm" as const,
  },
  {
    title: "Sürdürülebilir Seri",
    description: "Geri dönüştürülebilir malzeme ve çevreci üretim süreçleri.",
    tag: "Gloss & Green",
    image:
      "https://dd.wordpressajansi.tr/wp-content/uploads/elementor/thumbs/ChatGPT-Image-26-Sub-2026-15_49_24-rjq1xemnjws49wgmr0ja9dcc11f1nh1so24s0tp8mc.png",
    span: "md" as const,
  },
  {
    title: "Etiket & Sleeve",
    description: "Shrink sleeve, etiket ve tamamlayıcı ambalaj bileşenleri.",
    tag: "Tamamlayıcı",
    image:
      "https://dd.wordpressajansi.tr/wp-content/uploads/2023/02/ambalaj-tasarimi-840x458.png",
    span: "md" as const,
  },
  {
    title: "Özel Kesim & Form",
    description: "Markanıza özel form, pencere ve yapısal ambalaj tasarımları.",
    tag: "Özel Üretim",
    image:
      "https://dd.wordpressajansi.tr/wp-content/uploads/elementor/thumbs/gorsel_netlestirilmis_2x-rjrhas35q2sk9d6q1yowztdsf8fg0999oyr3ynz48k.png",
    span: "lg" as const,
  },
] as const;

export const sustainabilityPillars = [
  {
    title: "Gloss & Green",
    description:
      "Çevreci malzeme seçenekleri ve sürdürülebilir üretim süreçleriyle karbon ayak izini azaltıyoruz.",
    icon: "leaf",
  },
  {
    title: "CDP A Listesi",
    description:
      "Kurumsal sürdürülebilirlik performansımızı uluslararası standartlarla raporluyor ve geliştiriyoruz.",
    icon: "award",
  },
  {
    title: "Enerji Verimliliği",
    description:
      "Modern tesis yatırımları ve otomasyonla kaynak tüketimini optimize ediyoruz.",
    icon: "zap",
  },
  {
    title: "Geri Dönüşüm",
    description:
      "Atık yönetimi ve geri dönüştürülebilir ambalaj çözümleriyle döngüsel ekonomiye katkı.",
    icon: "recycle",
  },
] as const;

export const factories = [
  {
    name: "Hadımköy Tesisi",
    location: "Arnavutköy, İstanbul",
    area: "12.000 m²",
    focus: "Ana üretim ve ihracat merkezi",
  },
  {
    name: "İstanbul Üretim",
    location: "İstanbul",
    area: "10.000 m²",
    focus: "Baskı ve özel efekt hatları",
  },
  {
    name: "Kapasite Genişleme",
    location: "Türkiye",
    area: "8.000 m²",
    focus: "Montaj ve kalite kontrol altyapısı",
  },
] as const;

export const certifications = [
  { name: "ISO 9001", desc: "Kalite Yönetimi" },
  { name: "ISO 14001", desc: "Çevre Yönetimi" },
  { name: "FSC", desc: "Sorumlu Orman" },
  { name: "CDP A", desc: "İklim Performansı" },
  { name: "BRC", desc: "Gıda Güvenliği" },
  { name: "ISO 22000", desc: "Gıda Güvenliği" },
] as const;

export const whyChooseUs = [
  {
    title: "90 Yıllık Birikim",
    text: "Sektörde köklü tecrübe ve güvenilir iş ortaklığı kültürü.",
  },
  {
    title: "Uçtan Uca Üretim",
    text: "Tasarımdan sevkiyata tek çatı altında entegre süreç yönetimi.",
  },
  {
    title: "Global Teslimat",
    text: "15+ ülkeye zamanında ve izlenebilir lojistik çözümleri.",
  },
  {
    title: "AR-GE Merkezi",
    text: "Numune, test ve analiz altyapısıyla hızlı ürün geliştirme.",
  },
] as const;
