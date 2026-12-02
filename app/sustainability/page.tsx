import type { Metadata } from "next";
import Image from "next/image";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "지속가능성",
  description: "오르카코리아의 지속가능 조달, 추적성, 순환경제와 책임 있는 거래 원칙을 소개합니다.",
};

const pillars = [
  ["지속가능한 조달", "폐기물·잔재물·바이오 기반 원료를 중심으로 재생연료와 순환경제 시장에 기여할 가능성을 검토합니다."],
  ["추적성 중심", "원산지, 취급 이력, 물류와 문서를 상업적 품질을 구성하는 핵심 요소로 다룹니다."],
  ["규정 인식", "확인되지 않은 인증을 주장하지 않으며, 구매자와 목적지의 규정 요건을 거래 과정에 반영합니다."],
  ["순환경제", "회수 원료와 지방산계 부산물이 더 높은 가치의 에너지·산업 원료로 전환되도록 연결합니다."],
];

export default function SustainabilityPage() {
  return (
    <main>
      <section className="relative min-h-[520px] overflow-hidden bg-navy text-white">
        <Image src="/hero-bioenergy-port.webp" alt="깨끗한 바이오에너지 항만 시설" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/78 to-emerald/20" />
        <div className="relative mx-auto flex min-h-[520px] max-w-7xl items-end px-5 py-20 lg:px-8">
          <SectionHeading
            eyebrow="SUSTAINABILITY"
            title="지속가능성을 거래의 기본 기준으로"
            description="책임 있는 조달, 품질 검토, 추적성 인식과 투명한 문서 관리로 재생연료 공급망의 신뢰를 높입니다."
            theme="dark"
          />
        </div>
      </section>
      <section className="bg-white px-5 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
          {pillars.map(([title, text], index) => (
            <article key={title} className="rounded-3xl border border-slate-200 bg-mist p-8">
              <p className="text-sm font-bold text-emerald">0{index + 1}</p>
              <h2 className="mt-5 text-3xl font-bold text-navy">{title}</h2>
              <p className="mt-4 text-base leading-8 text-slate-600">{text}</p>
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
            title="말이 아닌 과정으로 실천합니다."
            description="재생연료 수요가 성장할수록 제품 적합성, 원산지 문서, 오염 관리와 거래 실행의 중요성도 커집니다. 오르카코리아는 지속가능성을 모든 상업적 협의에 적용해야 할 실무 기준으로 생각합니다."
          />
        </div>
      </section>
    </main>
  );
}
