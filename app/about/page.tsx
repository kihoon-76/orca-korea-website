"use client";

import Image from "next/image";
import { SectionHeading } from "@/components/SectionHeading";
import { offices } from "@/data/site";
import { useLanguage } from "@/components/LanguageProvider";

const values = [
  ["현장 중심", "시장과 현장에서 확인한 정보를 바탕으로 실현 가능한 거래 구조를 만듭니다.", "Market focus", "We build practical transaction structures based on direct market insight."],
  ["품질 우선", "제품 규격, 대표 샘플, 인증 문서의 일관성을 중요하게 생각합니다.", "Quality first", "We prioritize product specifications, representative samples and consistent certification records."],
  ["투명한 소통", "구매자와 공급자가 같은 기준으로 판단할 수 있도록 조건과 정보를 명확히 전달합니다.", "Transparent communication", "We communicate terms and information clearly so every partner can make informed decisions."],
];

export default function AboutPage() {
  const { language } = useLanguage();
  const en = language === "en";
  return (
    <main>
      <section className="relative min-h-[570px] overflow-hidden bg-navy text-white">
        <Image src="/about-conference-enhanced.webp" alt="글로벌 바이오연료 콘퍼런스에서 발표하는 오르카코리아" fill priority sizes="100vw" className="object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/68 to-navy/15" />
        <div className="relative mx-auto flex min-h-[570px] max-w-7xl items-end px-5 py-20 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-bold tracking-[0.16em] text-mint">ABOUT ORCA KOREA</p>
            <h1 className="mt-5 text-balance text-4xl font-bold leading-tight tracking-[-0.03em] md:text-6xl">
              {en ? "A Korean partner connecting sustainable fuel markets" : "지속가능한 연료 시장을 연결하는 한국의 글로벌 파트너"}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75">
              {en ? "ORCA KOREA connects biofuel feedstock sourcing, production partnerships, blending, quality review and global trading." : "오르카코리아는 바이오연료 원료의 조달, 생산 협력, 블렌딩, 품질 검토와 글로벌 거래를 연결합니다."}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading
              eyebrow="WHO WE ARE"
              title={en ? "Better feedstocks for better energy" : "더 나은 원료가 더 나은 에너지가 되도록"}
              description={en ? "We handle UCO, biodiesel pitch, vegetable and animal fats, mixed oils, SAF feedstock and bio marine fuel while building reliable partnerships at home and abroad." : "폐식용유(UCO), 바이오디젤 피치, 식물성·동물성 유지, SAF 원료와 바이오 선박유 등 지속가능 연료 생산에 필요한 원료를 다룹니다."}
            />
            <p className="mt-7 text-base leading-8 text-slate-600">
              {en ? "We reduce information gaps between buyers and suppliers and coordinate technical review, risk management and commercial terms transparently." : "구매자와 공급자 사이의 정보 차이를 줄이고, 기술 검토·리스크 관리·상업 조건을 투명하게 조율해 글로벌 청정에너지 전환에 기여하는 신뢰받는 파트너를 지향합니다."}
            </p>
          </div>
          <div className="relative min-h-[470px] overflow-hidden rounded-[2.5rem]">
            <Image src="/global-team-enhanced.webp" alt="Argus Biofuel Conference 2026의 오르카코리아 팀" fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
            <div className="absolute inset-x-5 bottom-5 rounded-2xl bg-navy/85 p-5 shadow-xl backdrop-blur">
              <p className="text-sm font-bold text-white">ARGUS BIOFUEL CONFERENCE 2026</p>
              <p className="mt-1 text-sm font-semibold leading-6 text-white">{en ? "ORCA KOREA meeting global industry partners" : "글로벌 업계 파트너와 만나는 오르카코리아 현장"}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-mist px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
            <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-4 shadow-[0_20px_60px_rgba(8,44,55,0.08)]">
              <Image src="/argus-gold-sponsor.webp" alt="Argus Biofuels Conference Gold Sponsors의 ORCA Korea 소개" width={1248} height={840} className="h-auto w-full rounded-2xl" />
            </div>
            <div>
              <SectionHeading
              eyebrow="GLOBAL RECOGNITION"
              title={en ? "Part of the global biofuel community" : "글로벌 바이오연료 커뮤니티와 함께합니다."}
              description={en ? "ORCA KOREA was introduced as a Gold Sponsor at the Argus Biofuels & Feedstocks Asia Conference and shared its vision for feedstocks and global partnerships in Singapore." : "오르카코리아는 Argus Biofuels & Feedstocks Asia Conference의 Gold Sponsor 기업으로 소개되었으며, 싱가포르 현장에서 바이오연료 원료와 글로벌 네트워크에 대한 비전을 공유했습니다."}
              />
              <div className="mt-8 rounded-3xl border border-emerald/15 bg-white p-7">
                <p className="text-sm font-bold text-emerald">2026 · SINGAPORE</p>
                <p className="mt-3 text-lg font-semibold leading-8 text-navy">
                  {en ? "We presented our expertise in UCO-based SAF feedstocks, bio-bunker feedstocks and global market partnerships." : "UCO 기반 SAF 원료, 바이오 벙커 원료와 글로벌 시장 파트너십에 대한 전문성을 국제 시장에서 알렸습니다."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="OUR VALUES" title={en ? "How ORCA KOREA works" : "오르카코리아가 일하는 기준"} align="center" />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {values.map(([title, text, titleEn, textEn], index) => (
              <article key={title} className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-[0_14px_45px_rgba(8,44,55,0.06)]">
                <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-seafoam text-sm font-bold text-emerald">0{index + 1}</span>
                <h2 className="mt-6 text-2xl font-bold text-navy">{en ? titleEn : title}</h2>
                <p className="mt-4 text-base leading-8 text-slate-600">{en ? textEn : text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy px-5 py-24 text-white lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="ISCC CERTIFIED"
            title={en ? "Certified for sustainable and aviation fuel supply chains" : "지속가능 연료와 항공 연료 공급망 인증"}
            description={en ? "ORCA KOREA is certified under ISCC EU and ISCC CORSIA. Both certificates are valid from 29 July 2026 through 28 July 2027." : "오르카코리아는 ISCC EU 및 ISCC CORSIA 인증 기업입니다. 두 인증서는 2026년 7월 29일부터 2027년 7월 28일까지 유효합니다."}
            theme="dark"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              ["/iscc-eu-certificate.webp", "ISCC EU", en ? "Renewable Energy Directive (RED III) certification" : "유럽 재생에너지지침(RED III) 인증"],
              ["/iscc-corsia-certificate.webp", "ISCC CORSIA", en ? "CORSIA sustainable aviation fuel supply-chain certification" : "국제항공 탄소상쇄·감축제도 공급망 인증"],
            ].map(([src, title, text]) => (
              <article key={title} className="overflow-hidden rounded-3xl bg-white p-4 text-navy">
                <Image src={src} alt={`ORCA KOREA ${title} certificate`} width={1200} height={1683} className="h-[480px] w-full rounded-2xl object-cover object-top" />
                <div className="p-4">
                  <h2 className="text-2xl font-bold">{title}</h2>
                  <p className="mt-2 text-base text-slate-600">{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-seafoam px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="OFFICES & PLANT" title={en ? "Connecting Korea with global markets" : "한국에서 세계 시장을 연결합니다."} description={en ? "Our head office, capital area branch and UCO plant support responsive communication with domestic and international partners." : "본사, 수도권 지사와 UCO 공장을 기반으로 국내외 파트너와 신속하게 소통합니다."} />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {offices.map((office, index) => (
              <article key={office.label} className="rounded-3xl bg-white p-8 shadow-[0_16px_50px_rgba(8,44,55,0.07)]">
                <div className="flex items-center gap-4">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-navy text-sm font-bold text-white">0{index + 1}</span>
                <p className="text-sm font-bold tracking-[0.12em] text-emerald">{en ? office.labelEn : office.label}</p>
                </div>
                <address className="mt-7 text-xl font-semibold not-italic leading-8 text-navy">{en ? office.addressEn : office.address}</address>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
