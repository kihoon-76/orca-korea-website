"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

export function Hero() {
  const { language } = useLanguage();
  const en = language === "en";
  return (
    <section className="relative min-h-[740px] overflow-hidden bg-[#edf7f6]">
      <Image
        src="/hero-bioenergy-port.webp"
        alt="친환경 바이오에너지 저장시설과 글로벌 물류 항만"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[58%_center]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.98)_0%,rgba(255,255,255,0.94)_34%,rgba(255,255,255,0.5)_58%,rgba(255,255,255,0.05)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-white to-transparent" />

      <div className="pointer-events-none absolute right-[4%] top-16 hidden lg:block xl:right-[7%] xl:top-20">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white/90 p-5 shadow-[0_24px_70px_rgba(10,36,49,0.18)] backdrop-blur-xl xl:p-7">
          <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-emerald/10 blur-2xl" />
          <Image
            src="/orca-logo.png"
            alt="ORCA KOREA 범고래 로고"
            width={460}
            height={329}
            priority
            className="relative h-auto w-64 object-contain xl:w-96"
          />
        </div>
      </div>

      <div className="relative mx-auto flex min-h-[740px] max-w-7xl items-center px-5 py-24 lg:px-8">
        <div className="max-w-2xl">
          <div className="mb-8 w-56 overflow-hidden rounded-3xl border border-white/80 bg-white/90 p-4 shadow-[0_18px_50px_rgba(10,36,49,0.16)] backdrop-blur lg:hidden">
            <Image
              src="/orca-logo.png"
              alt="ORCA KOREA 범고래 로고"
              width={320}
              height={229}
              priority
              className="h-auto w-full object-contain"
            />
          </div>
          <p className="inline-flex rounded-full border border-emerald/20 bg-white/80 px-4 py-2 text-sm font-bold tracking-[0.08em] text-emerald shadow-sm backdrop-blur">
            KOREA-BASED BIOENERGY PARTNER
          </p>
          <h1 className="mt-7 text-balance text-5xl font-bold leading-[1.12] tracking-[-0.04em] text-navy md:text-7xl">
            {en ? "Creating a new flow" : "지속가능한 에너지의"}
            <span className="mt-2 block text-emerald">{en ? "for sustainable energy." : "새로운 흐름을 만듭니다."}</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600 md:text-xl">
            {en
              ? "ORCA KOREA connects biofuel feedstocks—including used cooking oil, bio heavy oil, SAF feedstock and bio marine fuel—with global markets."
              : "오르카코리아는 폐식용유(UCO), 바이오중유, SAF 원료와 바이오 선박유를 비롯한 바이오연료 원료를 글로벌 시장과 연결하는 전문 파트너입니다."}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/products" className="rounded-full bg-navy px-7 py-4 text-center text-sm font-semibold text-white shadow-lg transition hover:bg-emerald">
              {en ? "Product Portfolio" : "제품 포트폴리오"}
            </Link>
            <Link href="/about" className="rounded-full border border-slate-300 bg-white/80 px-7 py-4 text-center text-sm font-semibold text-navy transition hover:border-emerald hover:text-emerald">
              {en ? "About ORCA KOREA" : "오르카코리아 소개"}
            </Link>
          </div>
          <div className="mt-12 grid max-w-xl grid-cols-3 gap-3">
            {[
              ["Sourcing", en ? "Global sourcing" : "글로벌 조달"],
              ["Quality", en ? "Quality focus" : "품질 중심"],
              ["Certified", en ? "ISCC EU · CORSIA" : "ISCC EU · CORSIA"],
            ].map(([en, ko]) => (
              <div key={en} className="rounded-2xl border border-white bg-white/75 p-4 shadow-sm backdrop-blur">
                <p className="text-sm font-bold text-emerald">{en}</p>
                <p className="mt-1 text-sm text-slate-600">{ko}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
