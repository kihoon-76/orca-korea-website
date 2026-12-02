"use client";

import Image from "next/image";
import Link from "next/link";
import { businessAreas, businessAreasEn, navItems, offices } from "@/data/site";
import { useLanguage } from "@/components/LanguageProvider";

export function Footer() {
  const { language } = useLanguage();
  const en = language === "en";
  const areas = en ? businessAreasEn : businessAreas;
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.1fr_0.8fr_1.2fr] lg:px-8">
        <div>
          <Link href="/" className="inline-flex rounded-2xl bg-white p-4" aria-label="오르카코리아 홈">
            <Image src="/orca-logo.png" alt="ORCA KOREA" width={180} height={107} className="h-20 w-auto object-contain" />
          </Link>
          <p className="mt-5 max-w-md text-base leading-7 text-white/65">
            {en
              ? "We discover the value of sustainable fuel feedstocks and connect them through trusted global supply chains."
              : "지속가능한 연료 원료의 가치를 발견하고, 신뢰할 수 있는 글로벌 공급망으로 연결합니다."}
          </p>
          <p className="mt-3 text-sm font-semibold text-mint">john@orca-korea.com</p>
        </div>
        <div>
          <p className="text-sm font-bold tracking-[0.14em] text-mint">{en ? "Quick Links" : "바로가기"}</p>
          <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 md:grid-cols-1">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm text-white/65 transition hover:text-white">
                {en ? item.labelEn : item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm font-bold tracking-[0.14em] text-mint">{en ? "Locations" : "오시는 길"}</p>
          <div className="mt-5 space-y-5">
            {offices.map((office) => (
              <div key={office.label}>
                <p className="text-sm font-semibold text-white">{en ? office.labelEn : office.label}</p>
                <address className="mt-1 text-sm not-italic leading-6 text-white/62">{en ? office.addressEn : office.address}</address>
              </div>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap gap-2">
            {areas.slice(0, 6).map((area) => (
              <span key={area} className="rounded-full border border-white/12 px-3 py-1.5 text-xs text-white/60">
                {area}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-5">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 text-xs text-white/45 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>© {new Date().getFullYear()} ORCA KOREA. All rights reserved.</p>
          <p>Biofuel Feedstock · Sustainable Energy · Global Trading</p>
        </div>
      </div>
    </footer>
  );
}
