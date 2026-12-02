"use client";

import { ContactForm } from "@/components/ContactForm";
import { SectionHeading } from "@/components/SectionHeading";
import { offices } from "@/data/site";
import { useLanguage } from "@/components/LanguageProvider";

export default function ContactPage() {
  const { language } = useLanguage();
  const en = language === "en";
  return (
    <main>
      <section className="relative overflow-hidden bg-seafoam px-5 py-24 lg:px-8">
        <div className="soft-grid absolute inset-0 opacity-70" />
        <div className="relative mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="CONTACT ORCA KOREA"
            title={en ? "Tell us about your product and trading needs." : "제품과 거래에 대해 이야기해 주세요."}
            description={en ? "Share the product, specification, quantity, origin and target market, and our team will review your inquiry." : "희망 품목, 규격, 수량, 원산지와 목표 시장을 알려주시면 담당자가 내용을 검토하겠습니다."}
          />
        </div>
      </section>
      <section className="bg-white px-5 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.82fr_1.18fr]">
          <aside className="rounded-[2rem] bg-navy p-8 text-white md:p-10">
            <p className="text-sm font-bold tracking-[0.14em] text-mint">COMPANY INQUIRY</p>
            <h2 className="mt-5 text-4xl font-bold">ORCA KOREA</h2>
            <p className="mt-5 text-base leading-8 text-white/68">
              {en ? "We welcome purchase, supply, international trading and partnership inquiries for biofuel feedstocks." : "바이오연료 원료의 구매·공급, 국제 거래 및 파트너십 제안을 기다립니다."}
            </p>
            <div className="mt-10 space-y-7">
              <div>
                <p className="text-sm font-bold text-mint">{en ? "Email" : "이메일"}</p>
                <a href="mailto:john@orca-korea.com" className="mt-2 block text-lg font-semibold text-white">john@orca-korea.com</a>
              </div>
              {offices.map((office) => (
                <div key={office.label}>
                  <p className="text-sm font-bold text-mint">{en ? office.labelEn : office.label}</p>
                  <address className="mt-2 text-base not-italic leading-7 text-white/72">{en ? office.addressEn : office.address}</address>
                </div>
              ))}
            </div>
          </aside>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
