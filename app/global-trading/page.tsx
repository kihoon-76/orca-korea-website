import type { Metadata } from "next";
import Image from "next/image";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "글로벌 무역",
  description: "오르카코리아의 바이오에너지 원료 수출입, 물류, 문서와 글로벌 파트너십 역량을 소개합니다.",
};

const regions = ["대한민국", "동남아시아", "중국", "인도", "유럽", "미주", "중동"];
const capabilities = [
  ["거래 조건", "FOB·CIF 등 목적지와 제품 특성에 맞는 상업 조건 협의"],
  ["국제 물류", "컨테이너·플렉시백·벌크 등 화물 특성에 맞는 선적 방식 검토"],
  ["파트너 연결", "국내외 공급자, 구매자, 정유 및 에너지 파트너 커뮤니케이션"],
  ["문서 관리", "제품 자료, 상업 서류, 품질 자료와 선적 문서 조율"],
  ["품질 확인", "구매 규격과 선적 단위에 따른 샘플·품질 검토"],
  ["시장 대응", "지역별 규정과 시장 조건을 고려한 실무 중심 거래 실행"],
];

export default function GlobalTradingPage() {
  return (
    <main>
      <section className="relative min-h-[560px] overflow-hidden bg-navy text-white">
        <Image src="/global-logistics.webp" alt="오르카코리아의 글로벌 바이오연료 물류 네트워크" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/94 via-navy/68 to-transparent" />
        <div className="relative mx-auto flex min-h-[560px] max-w-7xl items-end px-5 py-20 lg:px-8">
          <SectionHeading
            eyebrow="GLOBAL TRADING"
            title="한국에서 세계 시장까지 연결하는 실행력"
            description="국제 수요와 공급을 연결하고, 물류·품질·문서·상업 조건을 일관된 흐름으로 조율합니다."
            theme="dark"
          />
        </div>
      </section>
      <section className="bg-white px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="TRADE NETWORK" title="지역을 넘어, 목적에 맞는 공급망으로" description="아시아를 중심으로 유럽, 미주와 중동 시장의 파트너십을 확대하고 있습니다." />
          <div className="mt-9 flex flex-wrap gap-3">
            {regions.map((region) => <span key={region} className="rounded-full border border-emerald/20 bg-seafoam px-5 py-3 text-sm font-semibold text-emerald">{region}</span>)}
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {capabilities.map(([title, text], index) => (
              <article key={title} className="rounded-3xl border border-slate-200 p-7">
                <p className="text-sm font-bold text-emerald">0{index + 1}</p>
                <h2 className="mt-5 text-2xl font-bold text-navy">{title}</h2>
                <p className="mt-4 text-base leading-8 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
