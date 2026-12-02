"use client";

import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeading } from "@/components/SectionHeading";
import { products } from "@/data/products";
import { useLanguage } from "@/components/LanguageProvider";

const strengths = [
  {
    label: "SOURCING",
    title: "지속가능 원료 조달",
    text: "폐기물·잔재물 기반 원료를 중심으로 공급처, 원산지, 취급 이력과 문서 요건을 함께 검토합니다.",
    titleEn: "Sustainable feedstock sourcing",
    textEn: "We review suppliers, origin, handling history and documentation for waste- and residue-based feedstocks.",
    icon: "01",
  },
  {
    label: "QUALITY",
    title: "품질 중심의 거래",
    text: "규격 검토, 대표 샘플, 오염 관리와 선적 단위 확인을 통해 거래의 예측 가능성을 높입니다.",
    titleEn: "Quality-focused trading",
    textEn: "Specification review, representative samples and contamination control improve transaction predictability.",
    icon: "02",
  },
  {
    label: "GLOBAL",
    title: "글로벌 실행 네트워크",
    text: "아시아를 기반으로 유럽·미주·중동까지 구매자와 공급자를 연결하고 물류·서류를 조율합니다.",
    titleEn: "Global execution network",
    textEn: "We connect buyers and suppliers across Asia, Europe, the Americas and the Middle East.",
    icon: "03",
  },
];

export default function Home() {
  const { language } = useLanguage();
  const en = language === "en";
  return (
    <main>
      <Hero />

      <section className="border-y border-slate-100 bg-white px-5 py-8 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 text-center sm:grid-cols-3">
          {[
            ["ISCC EU", en ? "Certified sustainable supply chain" : "지속가능 공급망 인증"],
            ["ISCC CORSIA", en ? "Certified aviation fuel pathway" : "항공 연료 공급망 인증"],
            ["KOREA → GLOBAL", en ? "Global biofuel markets" : "글로벌 바이오연료 시장"],
          ].map(([title, text]) => (
            <div key={title} className="px-4 sm:border-r sm:border-slate-200 sm:last:border-r-0">
              <p className="text-sm font-bold tracking-[0.12em] text-emerald">{title}</p>
              <p className="mt-1 text-sm text-slate-500">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden bg-white px-5 py-24 lg:px-8">
        <div className="soft-grid absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="OUR STRENGTHS"
            title={en ? "Connecting feedstocks with global markets." : "원료에서 글로벌 시장까지, 거래의 전 과정을 연결합니다."}
            description={en ? "ORCA KOREA brings sourcing, quality review and commercial coordination together to support reliable transactions." : "오르카코리아는 조달, 품질 검토와 상업 조건을 하나의 흐름으로 연결해 실질적인 거래 실행을 지원합니다."}
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {strengths.map((item) => (
              <article key={item.title} className="rounded-3xl border border-slate-200/80 bg-white p-8 shadow-[0_16px_50px_rgba(8,44,55,0.07)]">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold tracking-[0.16em] text-emerald">{item.label}</span>
                  <span className="text-3xl font-light text-slate-200">{item.icon}</span>
                </div>
                <h3 className="mt-10 text-2xl font-bold text-navy">{en ? item.titleEn : item.title}</h3>
                <p className="mt-4 text-base leading-8 text-slate-600">{en ? item.textEn : item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mist px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="PRODUCT PORTFOLIO"
              title={en ? "Core feedstocks for sustainable fuels" : "지속가능 연료를 위한 핵심 원료"}
              description={en ? "We discuss availability based on intended use, origin, specification, quantity and commercial terms." : "구매 목적, 원산지, 규격, 수량과 거래 조건을 바탕으로 품목별 공급 가능성을 협의합니다."}
            />
            <Link href="/products" className="shrink-0 rounded-full border border-emerald px-6 py-3 text-center text-sm font-semibold text-emerald transition hover:bg-emerald hover:text-white">
              {en ? "View all products" : "전체 제품 보기"}
            </Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {products.slice(0, 6).map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.04fr_0.96fr]">
          <div className="relative min-h-[500px] overflow-hidden rounded-[2.5rem] bg-seafoam">
            <Image
              src="/quality-lab.webp"
              alt="바이오연료 원료 품질관리 연구 환경"
              fill
              sizes="(min-width: 1024px) 52vw, 100vw"
              className="object-cover"
            />
            <div className="absolute bottom-5 left-5 rounded-2xl bg-white/90 px-5 py-4 shadow-lg backdrop-blur">
              <p className="text-sm font-bold text-emerald">QUALITY FIRST</p>
              <p className="mt-1 text-sm text-slate-600">{en ? "Quality review through specifications, samples and records" : "규격·샘플·문서 중심의 품질 검토"}</p>
            </div>
          </div>
          <div>
            <SectionHeading
              eyebrow="QUALITY & TRACEABILITY"
              title={en ? "Trust begins with verifiable quality." : "신뢰는 확인 가능한 품질에서 시작됩니다."}
              description={en ? "We review key parameters such as moisture, impurities, FFA and viscosity, along with origin, handling and certification documentation." : "제품의 수분, 불순물, FFA, 점도 등 핵심 항목을 거래 조건에 맞게 검토하고, 원산지·취급·인증 문서를 함께 확인합니다."}
            />
            <ul className="mt-9 grid gap-4">
              {[
                en ? "Pre-trade quality review against buyer specifications" : "구매자 규격에 맞춘 사전 품질 검토",
                en ? "Representative sample and lot consistency review" : "대표 샘플과 로트 단위의 일관성 확인",
                en ? "Origin, traceability and certification documentation" : "원산지·추적성·인증 문서 커뮤니케이션",
                en ? "ISCC EU and ISCC CORSIA certified operations" : "ISCC EU 및 ISCC CORSIA 인증 운영",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-base text-slate-700">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-seafoam text-sm font-bold text-emerald">✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/sustainability" className="mt-9 inline-flex rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald">
              {en ? "Our sustainability standards" : "지속가능성 원칙"}
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-seafoam px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <SectionHeading
              eyebrow="GLOBAL PRESENCE"
              title={en ? "Global partnerships built in the market" : "현장에서 쌓아가는 글로벌 파트너십"}
              description={en ? "We engage directly with buyers, suppliers and energy partners across the global biofuel market." : "국제 바이오연료 시장의 흐름을 직접 확인하고, 구매자·공급자·에너지 파트너와 실질적인 협력 기회를 만들어갑니다."}
            />
            <div className="lg:text-right">
              <div className="flex flex-wrap gap-3 lg:max-w-xl lg:justify-end">
                {(en ? ["Asia", "Europe", "Americas", "Middle East", "Southeast Asia", "China"] : ["아시아", "유럽", "미주", "중동", "동남아시아", "중국"]).map((region) => (
                  <span key={region} className="rounded-full border border-emerald/20 bg-white px-4 py-2 text-sm font-semibold text-emerald">
                    {region}
                  </span>
                ))}
              </div>
              <Link href="/global-trading" className="mt-6 inline-flex rounded-full bg-emerald px-6 py-3 text-sm font-semibold text-white transition hover:bg-navy">
                {en ? "Global trading capabilities" : "글로벌 무역 역량"}
              </Link>
            </div>
          </div>

          <div className="mt-14 space-y-8">
            <figure className="overflow-hidden rounded-[2rem] border border-white/80 bg-white p-2 shadow-[0_24px_60px_rgba(10,36,49,0.12)] sm:p-3">
              <Image
                src="/global-team-enhanced.webp"
                alt={en ? "ORCA KOREA team at a global biofuel conference" : "글로벌 바이오연료 콘퍼런스에 참가한 오르카코리아 팀"}
                width={748}
                height={462}
                sizes="(min-width: 1280px) 1216px, 100vw"
                className="h-auto w-full rounded-[1.5rem] object-contain"
              />
            </figure>
            <figure className="mx-auto w-full max-w-4xl overflow-hidden rounded-[2rem] border border-white/80 bg-white p-2 shadow-[0_24px_60px_rgba(10,36,49,0.12)] sm:p-3">
              <Image
                src="/about-conference-enhanced.webp"
                alt={en ? "ORCA KOREA presentation at Argus Biofuels & Feedstocks Asia Conference" : "Argus Biofuels & Feedstocks Asia Conference에서 발표하는 오르카코리아"}
                width={2200}
                height={2934}
                sizes="(min-width: 1024px) 896px, 100vw"
                className="h-auto w-full rounded-[1.5rem] object-contain"
              />
            </figure>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy px-5 py-24 text-white lg:px-8">
        <Image src="/global-logistics.webp" alt="" fill sizes="100vw" className="object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/55" />
        <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="text-sm font-bold tracking-[0.16em] text-mint">START A CONVERSATION</p>
            <h2 className="mt-5 max-w-4xl text-balance text-4xl font-bold leading-tight tracking-[-0.03em] md:text-6xl">
              {en ? "Tell us the feedstock and market you need." : "필요한 원료와 시장을 알려주세요."}
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
              {en ? "We will review practical opportunities based on product, specification, quantity, origin and target market." : "품목, 목표 규격, 수량, 원산지와 목표 시장을 바탕으로 현실적인 거래 가능성을 함께 검토하겠습니다."}
            </p>
          </div>
          <Link href="/contact" className="rounded-full bg-white px-8 py-4 text-center text-sm font-bold text-navy transition hover:bg-mint">
            {en ? "Start an inquiry" : "거래 문의하기"}
          </Link>
        </div>
      </section>
    </main>
  );
}
