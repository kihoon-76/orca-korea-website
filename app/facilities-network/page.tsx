"use client";

import Image from "next/image";
import { SectionHeading } from "@/components/SectionHeading";
import { useLanguage } from "@/components/LanguageProvider";

const network = [
  ["수거·공급", "폐식용유 등 폐기물·잔재물 기반 원료의 수거 및 공급 채널을 운영합니다.", "Collection & supply", "We operate collection and supply channels for UCO and other waste- and residue-based feedstocks."],
  ["가공", "원료의 품질과 적용 목적에 맞는 가공 체계를 구축합니다.", "Processing", "We build processing systems aligned with feedstock quality and intended applications."],
  ["정제·생산", "바이오연료 원료와 바이오 선박유의 생산·정제 역량을 확대합니다.", "Refining & production", "We expand production and refining capabilities for biofuel feedstocks and bio marine fuel."],
];

export default function FacilitiesNetworkPage() {
  const { language } = useLanguage();
  const en = language === "en";
  return (
    <main>
      <section className="bg-seafoam px-5 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            eyebrow="BUSINESS NETWORK"
            title={en ? "From collection to processing and production" : "수거에서 가공·생산까지"}
            description={en ? "ORCA KOREA builds practical capabilities around UCO collection, feedstock processing and biofuel production." : "오르카코리아는 UCO 수거, 원료 가공과 바이오연료 생산을 중심으로 실질적인 사업 역량을 구축합니다."}
          />
          <div className="relative min-h-[440px] overflow-hidden rounded-[2.5rem]">
            <Image src="/hero-bioenergy-port.webp" alt="바이오에너지 생산 및 물류 협력 네트워크" fill priority sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>
      <section className="bg-white px-5 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {network.map(([title, text, titleEn, textEn], index) => (
            <article key={title} className="rounded-3xl border border-slate-200 bg-white p-8 shadow-[0_14px_45px_rgba(8,44,55,0.05)]">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-seafoam text-sm font-bold text-emerald">0{index + 1}</span>
              <h2 className="mt-7 text-2xl font-bold text-navy">{en ? titleEn : title}</h2>
              <p className="mt-4 text-base leading-8 text-slate-600">{en ? textEn : text}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
