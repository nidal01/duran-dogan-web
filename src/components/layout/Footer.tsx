import { brand } from "@/lib/data";
import Link from "next/link";

const footerCols = [
  {
    title: "Kurumsal",
    links: ["Anasayfa", "Hakkımızda", "Kalite Güvence", "İletişim"],
  },
  {
    title: "Portföyümüz",
    links: ["Butik", "Medikal", "Kişisel Bakım", "İçecek", "Gıda", "Ev Ürünleri"],
  },
  {
    title: "Bağlantılar",
    links: ["Yıllık Raporlar", "Finansal Bilgiler", "İnsan Kaynakları", "BGYS Politikamız"],
  },
];

export function Footer() {
  return (
    <footer id="iletisim" className="bg-[#0B0D26] text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[1.2fr_repeat(3,1fr)] lg:px-10">
        <div>
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#8e292b] font-display text-lg font-bold">
            DD
          </div>
          <p className="font-display text-xl font-semibold">{brand.name}</p>
          <p className="mt-1 text-sm text-white/50">Ambalajda Dünya Markası</p>
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/60">{brand.address}</p>
          <p className="mt-4 text-sm">
            <a href={`mailto:${brand.email}`} className="text-[#e8a0a8] hover:underline">
              {brand.email}
            </a>
          </p>
          <p className="text-sm text-white/70">{brand.phone}</p>
        </div>

        {footerCols.map((col) => (
          <div key={col.title}>
            <h6 className="mb-4 text-xs font-semibold tracking-[0.15em] text-white/40 uppercase">
              {col.title}
            </h6>
            <ul className="space-y-2.5">
              {col.links.map((link) => (
                <li key={link}>
                  <Link href="#" className="text-sm text-white/70 transition hover:text-white">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-sm text-white/50 md:flex-row lg:px-10">
          <p>Duran Doğan © {new Date().getFullYear()}. Tüm hakları saklıdır.</p>
          <p className="text-white/30">Yeni yüz — React + 3D deneyim</p>
        </div>
      </div>
    </footer>
  );
}
