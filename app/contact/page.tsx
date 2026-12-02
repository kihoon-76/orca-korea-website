import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { SectionHeading } from "@/components/SectionHeading";
import { offices } from "@/data/site";

export const metadata: Metadata = {
  title: "문의",
  description: "오르카코리아에 제품, 조달, 글로벌 바이오에너지 거래를 문의하세요.",
};

export default function ContactPage() {
  return (
    <main>
      <section className="relative overflow-hidden bg-seafoam px-5 py-24 lg:px-8">
        <div className="soft-grid absolute inset-0 opacity-70" />
        <div className="relative mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="CONTACT ORCA KOREA"
            title="제품과 거래에 대해 이야기해 주세요."
            description="희망 품목, 규격, 수량, 원산지와 도착지를 알려주시면 담당자가 내용을 검토하겠습니다."
          />
        </div>
      </section>
      <section className="bg-white px-5 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.82fr_1.18fr]">
          <aside className="rounded-[2rem] bg-navy p-8 text-white md:p-10">
            <p className="text-sm font-bold tracking-[0.14em] text-mint">COMPANY INQUIRY</p>
            <h2 className="mt-5 text-4xl font-bold">ORCA KOREA</h2>
            <p className="mt-5 text-base leading-8 text-white/68">
              바이오연료 원료의 구매·공급, 국제 거래, 물류 및 파트너십 제안을 기다립니다.
            </p>
            <div className="mt-10 space-y-7">
              <div>
                <p className="text-sm font-bold text-mint">이메일</p>
                <a href="mailto:info@orca-korea.com" className="mt-2 block text-lg font-semibold text-white">info@orca-korea.com</a>
              </div>
              {offices.map((office) => (
                <div key={office.label}>
                  <p className="text-sm font-bold text-mint">{office.label}</p>
                  <address className="mt-2 text-base not-italic leading-7 text-white/72">{office.address}</address>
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
