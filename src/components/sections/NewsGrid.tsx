"use client";

import type { NewsPost } from "@/lib/wordpress";
import { SectionReveal } from "@/components/ui/SectionReveal";
import Image from "next/image";
import Link from "next/link";

type Props = {
  posts: NewsPost[];
};

export function NewsGrid({ posts }: Props) {
  return (
    <section className="bg-[#F9F9F9] py-16 sm:py-24 md:py-32">
      <div className="section-container mx-auto max-w-7xl">
        <SectionReveal className="text-center">
          <h2 className="heading-section font-display font-semibold text-[#181D4E]">Haberlerimiz</h2>
        </SectionReveal>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {posts.map((item, i) => (
            <SectionReveal key={item.id} delay={i * 0.1}>
              <article className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-[#D3DCE0] transition hover:shadow-lg">
                <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-[#8e292b]/25 to-[#0B0D26]/15 sm:aspect-[890/664]">
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      unoptimized
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  ) : null}
                </div>
                <div className="p-6">
                  <p className="text-xs text-[#8e292b]">
                    {item.category} · {item.date}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-semibold text-[#181D4E] group-hover:text-[#8e292b]">
                    <Link href={item.href} target="_blank" rel="noopener noreferrer">
                      {item.title}
                    </Link>
                  </h3>
                  {item.excerpt ? (
                    <p className="mt-2 line-clamp-2 text-sm text-[#898A8E]">{item.excerpt}</p>
                  ) : null}
                  <Link
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block text-sm font-semibold text-[#882731]"
                  >
                    Devamını oku →
                  </Link>
                </div>
              </article>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
