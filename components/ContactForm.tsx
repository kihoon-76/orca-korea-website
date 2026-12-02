"use client";

import { useLanguage } from "@/components/LanguageProvider";

const productsKo = [
  "폐식용유(UCO)",
  "바이오디젤 피치",
  "바이오중유",
  "애시드 오일",
  "PFAD",
  "CNSL",
  "혼합 지방산",
  "동물성 유지",
  "식물성 유지",
  "SAF 원료",
  "바이오 선박유",
  "기타 문의",
];

const productsEn = [
  "Used Cooking Oil (UCO)",
  "Biodiesel Pitch",
  "Bio Heavy Oil",
  "Acid Oil",
  "PFAD",
  "CNSL",
  "Mixed Fatty Acid",
  "Animal Fat Oil",
  "Vegetable Fat Oil",
  "SAF Feedstock",
  "Bio Marine Fuel",
  "General Inquiry",
];

const fieldClass =
  "rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-base font-normal text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-emerald focus:ring-4 focus:ring-emerald/10";

export function ContactForm() {
  const { language } = useLanguage();
  const en = language === "en";
  const products = en ? productsEn : productsKo;
  return (
    <form className="grid gap-5 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-premium md:p-9">
      <div className="grid gap-5 md:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-navy">
          {en ? "Name" : "이름"}
          <input className={fieldClass} name="name" placeholder={en ? "Your name" : "성함을 입력해 주세요"} type="text" />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-navy">
          {en ? "Company" : "회사명"}
          <input className={fieldClass} name="company" placeholder={en ? "Company or organization" : "회사 또는 기관명"} type="text" />
        </label>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-navy">
          {en ? "Email" : "이메일"}
          <input className={fieldClass} name="email" placeholder="name@company.com" type="email" />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-navy">
          {en ? "Country" : "국가"}
          <input className={fieldClass} name="country" placeholder={en ? "Country" : "국가명"} type="text" />
        </label>
      </div>
      <label className="grid gap-2 text-sm font-semibold text-navy">
        {en ? "Product of interest" : "관심 품목"}
        <select className={fieldClass} name="product" defaultValue="">
          <option value="" disabled>{en ? "Select a product or inquiry type" : "품목 또는 문의 유형을 선택해 주세요"}</option>
          {products.map((product) => <option key={product} value={product}>{product}</option>)}
        </select>
      </label>
      <label className="grid gap-2 text-sm font-semibold text-navy">
        {en ? "Message" : "문의 내용"}
        <textarea
          className={`min-h-40 ${fieldClass}`}
          name="message"
          placeholder={en ? "Tell us the product, quantity, origin, destination and preferred terms." : "희망 품목, 수량, 원산지, 도착지, 선적 조건 등을 알려주세요."}
        />
      </label>
      <button className="rounded-full bg-emerald px-6 py-4 text-sm font-bold text-white transition hover:bg-navy focus:outline-none focus:ring-4 focus:ring-emerald/20" type="button">
        {en ? "Send inquiry" : "문의 보내기"}
      </button>
      <p className="text-sm leading-6 text-slate-500">
        {en
          ? "This form is currently for presentation. For a prompt response, contact john@orca-korea.com."
          : "현재 문의 양식은 화면용입니다. 빠른 상담은 john@orca-korea.com으로 연락해 주세요."}
      </p>
    </form>
  );
}
