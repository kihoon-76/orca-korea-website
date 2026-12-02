import type { Metadata } from "next";
import Image from "next/image";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeading } from "@/components/SectionHeading";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "제품",
  description: "폐식용유, 바이오중유, SAF 원료 등 오르카코리아의 바이오연료 원료 포트폴리오를 확인하세요.",
};

export default function ProductsPage() {
  return (
    <main>
      <section className="relative min-h-[480px] overflow-hidden bg-navy text-white">
        <Image src="/quality-lab.webp" alt="바이오연료 원료 샘플과 품질관리 환경" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/96 via-navy/82 to-navy/30" />
        <div className="relative mx-auto flex min-h-[480px] max-w-7xl items-end px-5 py-20 lg:px-8">
          <SectionHeading
            eyebrow="PRODUCTS"
            title="지속가능 연료를 위한 다양한 원료"
            description="품목별 원산지, 규격, 수량, 검사 및 선적 조건을 검토해 구매자의 요구에 맞는 거래 가능성을 협의합니다."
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
            title="모든 거래 조건은 품목과 선적 계획에 따라 확인합니다."
            description="아래 내용은 일반적인 안내입니다. 최종 규격, 수량, 검사, 문서와 물류 조건은 거래별로 협의해야 합니다."
          />
          <div className="mt-12 grid gap-6">
            {products.map((product) => (
              <article key={product.slug} id={`${product.slug}-detail`} className="scroll-mt-28 rounded-3xl border border-slate-200 bg-white p-7 md:p-9">
                <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr]">
                  <div>
                    <p className="text-sm font-bold text-emerald">{product.enName}</p>
                    <h3 className="mt-2 text-3xl font-bold text-navy">{product.name}</h3>
                    <p className="mt-4 text-base leading-8 text-slate-600">{product.description}</p>
                  </div>
                  <div className="grid gap-5 md:grid-cols-3">
                    {[
                      ["활용 분야", product.applications.join(" · ")],
                      ["조달·거래", product.sourcing],
                      ["품질 검토", product.quality],
                    ].map(([label, text]) => (
                      <div key={label} className="rounded-2xl bg-mist p-5">
                        <p className="text-sm font-bold text-emerald">{label}</p>
                        <p className="mt-3 text-sm leading-7 text-slate-600">{text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
