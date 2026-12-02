"use client";

import Link from "next/link";
import { productEnglish, type Product } from "@/data/products";
import { useLanguage } from "@/components/LanguageProvider";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const { language } = useLanguage();
  const en = language === "en";
  const translated = productEnglish[product.slug];
  return (
    <article
      id={product.slug}
      className="group flex h-full scroll-mt-28 flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-7 shadow-[0_12px_40px_rgba(8,44,55,0.06)] transition duration-300 hover:-translate-y-1.5 hover:border-emerald/30 hover:shadow-premium"
    >
      <div>
        <div className="mb-6 flex items-center justify-between">
          <div className="h-1.5 w-14 rounded-full bg-gradient-to-r from-emerald to-mint" />
          <span className="rounded-full bg-seafoam px-3 py-1 text-xs font-bold text-emerald">BIO FEEDSTOCK</span>
        </div>
        <h3 className="text-2xl font-bold text-navy">{en ? product.enName : product.name}</h3>
        <p className="mt-1 text-sm font-semibold text-emerald">{en ? "Sustainable feedstock" : product.enName}</p>
        <p className="mt-4 text-base leading-7 text-slate-600">{en ? translated.description : product.description}</p>
        <div className="mt-6">
          <p className="text-sm font-semibold text-navy">
            {en ? "Key applications" : "주요 활용 분야"}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {(en ? translated.applications : product.applications).map((application) => (
              <span
                key={application}
                className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600"
              >
                {application}
              </span>
            ))}
          </div>
        </div>
      </div>
      <Link
        href={`/products#${product.slug}`}
        className="mt-8 inline-flex text-sm font-semibold text-emerald transition group-hover:text-navy"
      >
        {en ? "View product details" : "제품 상세 보기"}
      </Link>
    </article>
  );
}
