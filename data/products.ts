export type Product = {
  name: string;
  enName: string;
  slug: string;
  description: string;
  applications: string[];
  sourcing: string;
  quality: string;
};

export const products: Product[] = [
  {
    name: "폐식용유",
    enName: "Used Cooking Oil (UCO)",
    slug: "uco",
    description: "바이오디젤·재생디젤·지속가능항공유 생산에 활용되는 회수 식용유 기반 원료입니다.",
    applications: ["바이오디젤", "재생디젤", "SAF 원료"],
    sourcing: "원산지, 취급 이력, 수출 서류를 고려한 수거·트레이딩 채널을 통해 공급을 협의합니다.",
    quality: "수분, 불순물, FFA, 오염 관리 및 선적 단위의 품질 일관성을 검토합니다.",
  },
  {
    name: "바이오디젤 피치",
    enName: "Biodiesel Pitch",
    slug: "biodiesel-pitch",
    description: "바이오디젤 생산 공정에서 발생하며 산업 및 에너지 분야에 활용되는 원료입니다.",
    applications: ["산업용 연료", "공정 원료", "블렌딩"],
    sourcing: "검토된 공급 채널과 프로젝트별 거래 조건을 기반으로 공급 가능성을 협의합니다.",
    quality: "대표 샘플과 안정적인 문서 관리를 바탕으로 선적별 규격을 확인합니다.",
  },
  {
    name: "바이오중유",
    enName: "Bio Heavy Oil",
    slug: "bio-heavy-oil",
    description: "발전 및 산업 에너지 용도로 활용되는 바이오 기반 중유입니다.",
    applications: ["발전", "산업용 보일러", "에너지 회수"],
    sourcing: "관련 규정과 수요처 조건에 맞춰 국내외 공급 프로그램을 협의합니다.",
    quality: "발열량, 수분, 회분, 황분, 점도 및 취급 특성을 중심으로 검토합니다.",
  },
  {
    name: "애시드 오일",
    enName: "Acid Oil",
    slug: "acid-oil",
    description: "올레오케미컬·바이오연료·산업 공정에 활용되는 지방산 함유 오일입니다.",
    applications: ["바이오디젤 원료", "올레오케미컬", "산업 공정"],
    sourcing: "정제 및 가공 네트워크를 통해 구매자의 선적 조건에 맞춰 공급을 협의합니다.",
    quality: "FFA, 수분, 불순물, 색상 및 적재 상태 등을 확인합니다.",
  },
  {
    name: "팜지방산 증류물",
    enName: "PFAD",
    slug: "pfad",
    description: "바이오연료·올레오케미컬·비누 및 산업 시장에서 활용되는 팜지방산 증류물입니다.",
    applications: ["바이오연료 원료", "올레오케미컬", "비누·산업용"],
    sourcing: "책임 있는 조달과 문서 요건을 고려해 지역 공급 채널을 통해 협의합니다.",
    quality: "FFA, 수분, 불순물, 색상 및 합의된 화물 규격을 확인합니다.",
  },
  {
    name: "캐슈넛쉘액",
    enName: "CNSL",
    slug: "cnsl",
    description: "수지·마찰재·코팅·연료 분야에 쓰이는 재생 가능한 산업 원료입니다.",
    applications: ["수지", "마찰재", "코팅", "산업용 연료"],
    sourcing: "공급사 네트워크와 컨테이너·벌크 선적 계획을 기반으로 국제 거래를 지원합니다.",
    quality: "카다놀 함량, 수분, 불순물, 산도 및 포장 상태를 검토합니다.",
  },
  {
    name: "혼합 지방산",
    enName: "Mixed Fatty Acid",
    slug: "mixed-fatty-acid",
    description: "산업·올레오케미컬·바이오연료 공정에 활용되는 혼합 지방산 원료입니다.",
    applications: ["올레오케미컬", "바이오디젤 원료", "산업용 블렌딩"],
    sourcing: "원산지, 등급, 물류 방식 및 목표 규격에 따라 공급 조건을 구성합니다.",
    quality: "조성, 수분, 불순물, FFA 및 구매자 승인 기준을 중심으로 검토합니다.",
  },
  {
    name: "동물성 유지",
    enName: "Animal Fat Oil",
    slug: "animal-fat-oil",
    description: "원산지와 규정 요건을 확인해 바이오연료 및 산업 시장에 공급하는 동물성 유지 원료입니다.",
    applications: ["바이오디젤", "재생디젤", "산업 공정"],
    sourcing: "원산지, 취급, 문서 및 수입 규정을 신중히 검토해 거래합니다.",
    quality: "FFA, MIU, 융점, 수분, 불순물 및 추적성 자료를 확인합니다.",
  },
  {
    name: "식물성 유지",
    enName: "Vegetable Fat Oil",
    slug: "vegetable-fat-oil",
    description: "바이오연료·올레오케미컬·산업 공정에 활용되는 식물성 유지 원료입니다.",
    applications: ["바이오연료 원료", "올레오케미컬", "산업용"],
    sourcing: "구매자 수요에 따라 아시아 및 글로벌 공급 시장에서 조달 구조를 협의합니다.",
    quality: "로트별 수분, 불순물, FFA 및 취급 상태를 확인합니다.",
  },
  {
    name: "지속가능항공유 원료",
    enName: "SAF Feedstock",
    slug: "saf-feedstock",
    description: "지속가능항공유 공급망에 적용 가능한 폐기물·잔재물 기반 원료 후보군입니다.",
    applications: ["SAF 생산", "재생연료", "저탄소 연료 공급망"],
    sourcing: "ISCC EU 및 ISCC CORSIA 인증 체계를 바탕으로 추적성과 규정 요건을 중심으로 거래 가능성을 검토합니다.",
    quality: "원산지 기록, 오염 관리, 추적성 및 인증·규정 준수 문서를 중점적으로 확인합니다.",
  },
  {
    name: "바이오 선박유",
    enName: "Bio Marine Fuel",
    slug: "bio-marine-fuel",
    description: "선박의 탄소배출 저감을 위해 바이오 기반 원료를 활용하는 친환경 선박 연료입니다.",
    applications: ["바이오 벙커 연료", "선박용 혼합유", "해운 탈탄소"],
    sourcing: "수요처 규격과 적용 시장에 맞춰 바이오 기반 원료 및 블렌딩 조건을 검토합니다.",
    quality: "점도, 밀도, 수분, 황분, 안정성 및 구매자 요구 규격을 중심으로 확인합니다.",
  },
];

export const productEnglish: Record<
  string,
  { description: string; applications: string[]; sourcing: string; quality: string }
> = {
  uco: {
    description: "Recovered cooking oil feedstock used in biodiesel, renewable diesel and sustainable aviation fuel production.",
    applications: ["Biodiesel", "Renewable diesel", "SAF feedstock"],
    sourcing: "Supply is discussed through collection and trading channels with attention to origin, handling history and export documentation.",
    quality: "Moisture, impurities, FFA, contamination control and shipment consistency are reviewed.",
  },
  "biodiesel-pitch": {
    description: "A biodiesel production by-product used in industrial and energy applications.",
    applications: ["Industrial fuel", "Processing feedstock", "Blending"],
    sourcing: "Availability is discussed through reviewed supply channels and project-specific commercial terms.",
    quality: "Shipment specifications are reviewed through representative samples and consistent documentation.",
  },
  "bio-heavy-oil": {
    description: "Bio-based heavy oil used for power generation and industrial energy applications.",
    applications: ["Power generation", "Industrial boilers", "Energy recovery"],
    sourcing: "Domestic and international supply programs are discussed in line with applicable regulations and buyer requirements.",
    quality: "Calorific value, moisture, ash, sulfur, viscosity and handling characteristics are reviewed.",
  },
  "acid-oil": {
    description: "A fatty-acid-rich oil stream used in oleochemical, biofuel and industrial processing markets.",
    applications: ["Biodiesel feedstock", "Oleochemicals", "Industrial processing"],
    sourcing: "Supply is coordinated through refining and processing networks according to buyer shipment terms.",
    quality: "FFA, moisture, impurities, color and loading condition are reviewed.",
  },
  pfad: {
    description: "Palm Fatty Acid Distillate for biofuel, oleochemical, soap and industrial markets.",
    applications: ["Biofuel feedstock", "Oleochemicals", "Soap and industrial uses"],
    sourcing: "Regional supply channels are reviewed with responsible sourcing and documentation requirements in mind.",
    quality: "FFA, moisture, impurities, color and agreed cargo specifications are reviewed.",
  },
  cnsl: {
    description: "A renewable industrial raw material used in resins, friction materials, coatings and fuels.",
    applications: ["Resins", "Friction materials", "Coatings", "Industrial fuel"],
    sourcing: "International trade is supported through supplier networks and container or bulk shipment planning.",
    quality: "Cardanol content, moisture, impurities, acidity and packaging condition are reviewed.",
  },
  "mixed-fatty-acid": {
    description: "Mixed fatty acid streams for industrial, oleochemical and biofuel-oriented processing.",
    applications: ["Oleochemicals", "Biodiesel feedstock", "Industrial blending"],
    sourcing: "Supply terms are structured by origin, grade, logistics mode and target specification.",
    quality: "Composition, moisture, impurities, FFA and buyer-approved parameters are reviewed.",
  },
  "animal-fat-oil": {
    description: "Rendered animal fat oil feedstock for biofuel and industrial markets, subject to origin and regulatory requirements.",
    applications: ["Biodiesel", "Renewable diesel", "Industrial processing"],
    sourcing: "Origin, handling, documentation and applicable import rules are carefully reviewed.",
    quality: "FFA, MIU, titer, moisture, impurities and traceability records are reviewed.",
  },
  "vegetable-fat-oil": {
    description: "Vegetable fat oil streams for biofuel, oleochemical and industrial processing uses.",
    applications: ["Biofuel feedstock", "Oleochemicals", "Industrial uses"],
    sourcing: "Sourcing structures are discussed across Asian and global markets according to buyer needs.",
    quality: "Moisture, impurities, FFA and handling condition are reviewed by lot.",
  },
  "saf-feedstock": {
    description: "Waste- and residue-based feedstock candidates for sustainable aviation fuel supply chains.",
    applications: ["SAF production", "Renewable fuels", "Low-carbon fuel supply chains"],
    sourcing: "Trade opportunities are reviewed under the ISCC EU and ISCC CORSIA certification frameworks with a focus on traceability and regulatory requirements.",
    quality: "Origin records, contamination control, traceability and certification documentation are central to every review.",
  },
  "bio-marine-fuel": {
    description: "A lower-carbon marine fuel using bio-based feedstocks to support shipping decarbonization.",
    applications: ["Bio-bunker fuel", "Marine fuel blends", "Shipping decarbonization"],
    sourcing: "Bio-based feedstocks and blending conditions are reviewed against buyer specifications and target markets.",
    quality: "Viscosity, density, moisture, sulfur, stability and buyer requirements are reviewed.",
  },
};
