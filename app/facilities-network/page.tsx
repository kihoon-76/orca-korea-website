import type { Metadata } from "next";
import Image from "next/image";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "사업 네트워크",
  description: "오르카코리아의 수거, 가공, 정제, 보관, 물류와 문서 협력 네트워크를 소개합니다.",
};

const network = [
  ["수거·공급", "폐식용유 등 폐기물·잔재물 기반 원료의 수거 및 공급 채널을 조율합니다."],
  ["가공", "제품 준비와 취급이 필요한 경우 적합한 가공 파트너와 협업합니다."],
  ["정제·수요처", "제품 적합성과 시장 수요에 따라 정제사 및 최종 구매자와 연결합니다."],
  ["국제 물류", "컨테이너, 플렉시백, 벌크와 목적지 요건에 맞는 선적 계획을 검토합니다."],
  ["보관·취급", "제품과 프로젝트의 조건에 맞는 보관 및 취급 옵션을 협의합니다."],
  ["문서·품질", "거래 조건에 맞춰 상업 서류, 제품 자료와 품질 문서를 조율합니다."],
];

export default function FacilitiesNetworkPage() {
  return (
    <main>
      <section className="bg-seafoam px-5 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            eyebrow="BUSINESS NETWORK"
            title="각 분야의 전문성을 하나의 공급망으로"
            description="수거, 가공, 정제, 보관과 국제 물류 파트너의 역량을 프로젝트별 조건에 맞게 연결합니다."
          />
          <div className="relative min-h-[440px] overflow-hidden rounded-[2.5rem]">
            <Image src="/hero-bioenergy-port.webp" alt="바이오에너지 생산 및 물류 협력 네트워크" fill priority sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>
      <section className="bg-white px-5 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {network.map(([title, text], index) => (
            <article key={title} className="rounded-3xl border border-slate-200 bg-white p-8 shadow-[0_14px_45px_rgba(8,44,55,0.05)]">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-seafoam text-sm font-bold text-emerald">0{index + 1}</span>
              <h2 className="mt-7 text-2xl font-bold text-navy">{title}</h2>
              <p className="mt-4 text-base leading-8 text-slate-600">{text}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
