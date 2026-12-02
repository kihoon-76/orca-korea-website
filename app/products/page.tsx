"use client";

import Image from "next/image";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeading } from "@/components/SectionHeading";
import { productEnglish, products } from "@/data/products";
import { useLanguage } from "@/components/LanguageProvider";

export default function ProductsPage() {
  const { language } = useLanguage();
  const en = language === "en";
  return (
    <main>
      <section className="relative min-h-[480px] overflow-hidden bg-navy text-white">
        <Image src="/quality-lab.webp" alt="바이오연료 원료 샘플과 품질관리 환경" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/96 via-navy/82 to-navy/30" />
        <div className="relative mx-auto flex min-h-[480px] max-w-7xl items-end px-5 py-20 lg:px-8">
          <SectionHeading
            eyebrow="PRODUCTS"
            title={en ? "Feedstocks for sustainable fuels" : "지속가능 연료를 위한 다양한 원료"}
            description={en ? "We review origin, specification, quantity and inspection requirements to discuss practical supply opportunities." : "품목별 원산지, 규격, 수량과 검사 조건을 검토해 구매자의 요구에 맞는 거래 가능성을 협의합니다."}
            theme="dark"
          />
        </div>
      </section>
      <section className="bg-mist px-5 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => <ProductCard key={product.slug} product={product} />)}
        </div>
      </section>
      <section className="bg-white px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="COMMERCIAL DETAILS"
            title={en ? "Commercial terms are confirmed for each product and transaction." : "모든 거래 조건은 품목과 거래 계획에 따라 확인합니다."}
            description={en ? "The information below is general. Final specifications, quantities, inspection and documentation requirements are agreed for each transaction." : "아래 내용은 일반적인 안내입니다. 최종 규격, 수량, 검사와 문서 조건은 거래별로 협의해야 합니다."}
          />
          <div className="mt-12 grid gap-6">
            {products.map((product) => {
              const translated = productEnglish[product.slug];
              return (
              <article key={product.slug} id={`${product.slug}-detail`} className="scroll-mt-28 rounded-3xl border border-slate-200 bg-white p-7 md:p-9">
                <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr]">
                  <div>
                    <p className="text-sm font-bold text-emerald">{en ? "SUSTAINABLE FEEDSTOCK" : product.enName}</p>
                    <h3 className="mt-2 text-3xl font-bold text-navy">{en ? product.enName : product.name}</h3>
                    <p className="mt-4 text-base leading-8 text-slate-600">{en ? translated.description : product.description}</p>
                  </div>
                  <div className="grid gap-5 md:grid-cols-3">
                    {[
                      [en ? "Applications" : "활용 분야", (en ? translated.applications : product.applications).join(" · ")],
                      [en ? "Sourcing & trading" : "조달·거래", en ? translated.sourcing : product.sourcing],
                      [en ? "Quality review" : "품질 검토", en ? translated.quality : product.quality],
                    ].map(([label, text]) => (
                      <div key={label} className="rounded-2xl bg-mist p-5">
                        <p className="text-sm font-bold text-emerald">{label}</p>
                        <p className="mt-3 text-sm leading-7 text-slate-600">{text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            )})}
          </div>
        </div>
      </section>
    </main>
  );
}
