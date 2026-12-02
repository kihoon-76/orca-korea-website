"use client";

import Image from "next/image";
import { SectionHeading } from "@/components/SectionHeading";
import { useLanguage } from "@/components/LanguageProvider";

const pillars = [
  ["지속가능한 조달", "폐기물·잔재물·바이오 기반 원료를 중심으로 재생연료와 순환경제 시장에 기여할 가능성을 검토합니다.", "Sustainable sourcing", "We focus on waste-, residue- and bio-based materials that can contribute to renewable fuels and circular markets."],
  ["추적성 중심", "원산지, 취급 이력과 인증 문서를 상업적 품질을 구성하는 핵심 요소로 다룹니다.", "Traceability", "Origin, handling history and certification documents are treated as core elements of commercial quality."],
  ["ISCC 인증", "ISCC EU 및 ISCC CORSIA 인증 체계를 거래와 추적성 관리에 반영합니다.", "ISCC certification", "ISCC EU and ISCC CORSIA certification frameworks are integrated into trading and traceability management."],
  ["순환경제", "회수 원료와 지방산계 부산물이 더 높은 가치의 에너지·산업 원료로 전환되도록 연결합니다.", "Circular economy", "We help recovered materials and fatty-acid by-products move into higher-value energy and industrial uses."],
];

export default function SustainabilityPage() {
  const { language } = useLanguage();
  const en = language === "en";
  return (
    <main>
      <section className="relative min-h-[520px] overflow-hidden bg-navy text-white">
        <Image src="/hero-bioenergy-port.webp" alt="깨끗한 바이오에너지 항만 시설" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/78 to-emerald/20" />
        <div className="relative mx-auto flex min-h-[520px] max-w-7xl items-end px-5 py-20 lg:px-8">
          <SectionHeading
            eyebrow="SUSTAINABILITY"
            title={en ? "Sustainability as a working standard" : "지속가능성을 거래의 기본 기준으로"}
            description={en ? "Responsible sourcing, quality review, traceability and transparent certification records strengthen renewable fuel supply chains." : "책임 있는 조달, 품질 검토, 추적성과 투명한 인증 문서 관리로 재생연료 공급망의 신뢰를 높입니다."}
            theme="dark"
          />
        </div>
      </section>
      <section className="bg-white px-5 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
          {pillars.map(([title, text, titleEn, textEn], index) => (
            <article key={title} className="rounded-3xl border border-slate-200 bg-mist p-8">
              <p className="text-sm font-bold text-emerald">0{index + 1}</p>
              <h2 className="mt-5 text-3xl font-bold text-navy">{en ? titleEn : title}</h2>
              <p className="mt-4 text-base leading-8 text-slate-600">{en ? textEn : text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-seafoam px-5 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div className="relative min-h-[460px] overflow-hidden rounded-[2.5rem]">
            <Image src="/quality-lab.webp" alt="원료 샘플을 확인하는 품질관리 환경" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <SectionHeading
            eyebrow="WORKING STANDARD"
            title={en ? "Certification supported by real processes" : "인증을 실무 과정으로 이어갑니다."}
            description={en ? "As renewable fuel demand grows, product suitability, origin records, contamination control and certification become increasingly important. ORCA KOREA holds valid ISCC EU and ISCC CORSIA certifications." : "재생연료 수요가 성장할수록 제품 적합성, 원산지 문서, 오염 관리와 인증의 중요성도 커집니다. 오르카코리아는 유효한 ISCC EU 및 ISCC CORSIA 인증을 보유하고 있습니다."}
          />
        </div>
      </section>
    </main>
  );
}
