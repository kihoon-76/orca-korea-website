"use client";

import Image from "next/image";
import { SectionHeading } from "@/components/SectionHeading";
import { useLanguage } from "@/components/LanguageProvider";

const regions = [
  ["대한민국", "Korea"],
  ["동남아시아", "Southeast Asia"],
  ["중국", "China"],
  ["인도", "India"],
  ["유럽", "Europe"],
  ["미주", "Americas"],
  ["중동", "Middle East"],
];
const capabilities = [
  ["거래 조건", "제품과 시장 특성에 맞는 상업 조건 협의", "Commercial terms", "Commercial terms aligned with product and market requirements"],
  ["파트너 연결", "국내외 공급자, 구매자, 정유 및 에너지 파트너 커뮤니케이션", "Partner connection", "Communication with suppliers, buyers, refiners and energy partners"],
  ["인증 원료", "ISCC EU·CORSIA 인증 체계 기반의 지속가능 원료 거래", "Certified feedstocks", "Sustainable feedstock trading under ISCC EU and CORSIA frameworks"],
  ["시장 대응", "지역별 규정과 시장 조건을 고려한 실무 중심 거래 실행", "Market response", "Practical trading based on regional regulations and market conditions"],
];

export default function GlobalTradingPage() {
  const { language } = useLanguage();
  const en = language === "en";
  return (
    <main>
      <section className="relative min-h-[560px] overflow-hidden bg-navy text-white">
        <Image src="/global-logistics.webp" alt="오르카코리아의 글로벌 바이오연료 물류 네트워크" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/94 via-navy/68 to-transparent" />
        <div className="relative mx-auto flex min-h-[560px] max-w-7xl items-end px-5 py-20 lg:px-8">
          <SectionHeading
            eyebrow="GLOBAL TRADING"
            title={en ? "Connecting Korea with global markets" : "한국에서 세계 시장까지 연결하는 실행력"}
            description={en ? "We connect international demand and supply through market insight, certified feedstocks and responsive commercial coordination." : "국제 수요와 공급을 연결하고, 시장 정보·인증 원료·상업 조건을 일관된 흐름으로 조율합니다."}
            theme="dark"
          />
        </div>
      </section>
      <section className="bg-white px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="TRADE NETWORK" title={en ? "Partnerships across global markets" : "지역을 넘어, 목적에 맞는 파트너십으로"} description={en ? "We are expanding partnerships across Asia, Europe, the Americas and the Middle East." : "아시아를 중심으로 유럽, 미주와 중동 시장의 파트너십을 확대하고 있습니다."} />
          <div className="mt-9 flex flex-wrap gap-3">
            {regions.map(([ko, enLabel]) => <span key={ko} className="rounded-full border border-emerald/20 bg-seafoam px-5 py-3 text-sm font-semibold text-emerald">{en ? enLabel : ko}</span>)}
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {capabilities.map(([title, text, titleEn, textEn], index) => (
              <article key={title} className="rounded-3xl border border-slate-200 p-7">
                <p className="text-sm font-bold text-emerald">0{index + 1}</p>
                <h2 className="mt-5 text-2xl font-bold text-navy">{en ? titleEn : title}</h2>
                <p className="mt-4 text-base leading-8 text-slate-600">{en ? textEn : text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
