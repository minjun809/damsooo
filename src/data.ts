import { OhaengElement, BeautyIngredient, FashionSection } from "./types";

// Absolute exact paths of our beautiful generated images
export const IMAGES = {
  cover: "/src/assets/images/sodam_editorial_cover_1779623538695.png",
  maleHanbok: "/src/assets/images/modern_hanbok_male_1779623555356.png",
  femaleHanbok: "/src/assets/images/modern_hanbok_female_1779623578677.png",
  royalRobeHeels: "/src/assets/images/royal_black_gold_1779623593990.png",
  riceGrains: "/src/assets/images/traditional_rice_grains_1779623615032.png",
  merchantWood: "/src/assets/images/modern_merchant_wood_1779624415775.png",
  minchoEarth: "/src/assets/images/modern_mincho_earth_1779624437436.png",
  donguibogam: "/src/assets/images/donguibogam_wellness_1779624454546.png"
};

export const OHAENG_ELEMENTS: OhaengElement[] = [
  {
    id: "wood",
    role: "상인",
    chineseChar: "木",
    elementName: "목 (木)",
    englishTheme: "GROWTH",
    themeColor: "emerald-600",
    borderColor: "border-emerald-500",
    textAccent: "text-emerald-700",
    bgAccent: "bg-emerald-50/50",
    description: "상인은 목의 성장과 유통을 상징하며, 동적인 에너지와 교류의 흐름을 주도한다.",
    significance: "목(木)의 성질은 위를 향해 뻗어 나가고 흐름을 트는 상업의 속성과 같습니다. 새로운 이지의 개척과 물류의 활성화를 시각적으로 대변합니다.",
    summaryText: "유통과 성장을 관장하는 목의 기운. 단단한 씨앗을 뚫고 솟아오르는 이파리처럼 국가와 대륙 간의 경제적 유대를 튼튼히 직조하는 가교 역할을 합니다.",
    visualSymbol: "푸른 잎의 잎맥, 대나무 직조 공예, 세련된 비취빛 비단 셔츠와 와이드 리넨 실루엣.",
    roleDescription: "목의 성장을 대변하는 세련된 엠버 그릇과 실크 조각보 디테일의 조화."
  },
  {
    id: "fire",
    role: "기생",
    chineseChar: "火",
    elementName: "화 (火)",
    englishTheme: "DESIRE",
    themeColor: "red-600",
    borderColor: "border-red-500",
    textAccent: "text-red-700",
    bgAccent: "bg-red-50/50",
    description: "기생은 화의 매혹과 표출을 상징하며, 아름다우면서도 파격적인 현대적 실루엣을 제안한다.",
    significance: "화(火)는 확산하고 타오르며 시선을 붙잡는 예술과 파격입니다. 억압에 굴하지 않고 솟구치는 불씨처럼 화려하게 피어눕니다.",
    summaryText: "매혹과 예술적 승화를 관장하는 화의 기운. 관습적인 의복 구조에 비대칭적 슬릿과 화려한 주홍빛 그라데이션 고름을 더해 한복의 역동적 불꽃을 표현합니다.",
    visualSymbol: "타오르는 붉은 진사 그릇, 시스루 투명 복, 매혹적인 비대칭 오프숄더 저고리.",
    roleDescription: "불꽃의 에너지를 담은 화려하고 전위적인 현대 예술로서의 실루엣."
  },
  {
    id: "water",
    role: "선비",
    chineseChar: "水",
    elementName: "수 (水)",
    englishTheme: "CONTEMPLATION",
    themeColor: "sky-700",
    borderColor: "border-sky-500",
    textAccent: "text-sky-800",
    bgAccent: "bg-sky-50/50",
    description: "선비는 수의 사유와 절제를 의미하며, 단정함과 내면의 깊이를 심오한 그레이/화이트 모노톤으로 표현한다.",
    significance: "수(水)는 아래로 흐르며 만물을 보듬고, 한없이 깊고 잔잔하게 성찰하는 차가운 지혜와 절개의 정신입니다.",
    summaryText: "학문과 사유에 침잠하는 물결의 깊이. 정밀한 주름 스커트와 심오한 회빛 도포 룩은 흐르는 물과 같은 마음, 꺾이지 않는 절제의 기품을 품습니다.",
    visualSymbol: "맑은 백자 연적, 먹빛 수안 워시 가죽, 정교하게 흐르는 무늬의 풀 먹인 견사 수트.",
    roleDescription: "물이 지나간 흐름을 연상시키는 섬세한 회백색 도포 주름의 레이어들."
  },
  {
    id: "metal",
    role: "왕",
    chineseChar: "金",
    elementName: "금 (金)",
    englishTheme: "AUTHORITY",
    themeColor: "amber-600",
    borderColor: "border-amber-500",
    textAccent: "text-amber-800",
    bgAccent: "bg-amber-50/50",
    description: "왕은 금의 권위와 규율을 강화한다. 금은 단단함, 위계를 뜻하며 블랙과 골드가 섞인 절제된 룩은 화화함보다 통제된 권력을 강조한다.",
    significance: "금(金)은 엄격한 결단, 날카롭고 공고한 질서와 격조를 뜻합니다. 함부로 침범하지 못할 엄정한 신비와 왕조의 품격입니다.",
    summaryText: "질서와 권위를 정립하는 단단한 금의 규율. 깊은 현색(玄色) 바탕에 섬세하게 가공된 황금색 자수 선은 절제된 힘을 극대화합니다.",
    visualSymbol: "황금 보검, 옻칠 왕좌, 조각 같은 가죽 원피스, 단정하게 단속된 블랙 하이 텍스처 의복.",
    roleDescription: "엄정한 비례미와 블랙 하이힐의 실루엣이 표방하는 질서정연한 권위."
  },
  {
    id: "earth",
    role: "민초",
    chineseChar: "土",
    elementName: "토 (土)",
    englishTheme: "FOUNDATION",
    themeColor: "yellow-700",
    borderColor: "border-yellow-600",
    textAccent: "text-yellow-800",
    bgAccent: "bg-stone-50/60",
    description: "민초는 토의 기반과 생명력을 상징한다. 모든 계층의 기반이자 삶의 실제를 이루는 층위다.",
    significance: "토(土)는 양육, 생존, 대지의 토대입니다. 이른 봄 차가운 땅을 뒤덮고 질기게 자라는 풀처럼 끈질긴 생명력의 본원입니다.",
    summaryText: "모든 것의 시작이자 품으로 돌아오는 흙의 포용력. 소박해 보이는 곡식 껍질과 황토의 직조감 아래 단단히 버텨온 일상의 근본적인 힘을 고백합니다.",
    visualSymbol: "투박하고 깊이 있는 분청사기, 거친 리넨 원사, 흙의 텍스처를 구현한 머드 워시 코트.",
    roleDescription: "가장 소박한 일상을 지지하는 흙과 곡물 껍질(토)의 깊고 거친 질감적 경배."
  }
];

export const BEAUTY_INGREDIENTS: BeautyIngredient[] = [
  {
    id: "nokdu",
    number: "INGREDIENT 01",
    name: "녹두",
    englishName: "Mung Bean",
    origin: "동의보감 · 조화와 해독",
    description: "옛 의서 '동의보감'에서 피부를 맑게 하고 성난 열을 다스리는 최상의 해독 원료로 기록되어 있습니다. 현대의 과학으로 해석된 녹두는 무더위나 외부 환경에 거칠어진 피부를 부드럽게 진정시키고 피부 장벽의 열을 내려주어 자연 그대로의 투명하고 차가운 단아함을 선사합니다."
  },
  {
    id: "yulmu",
    number: "INGREDIENT 02",
    name: "율무",
    englishName: "Adlay",
    origin: "조선 왕실 영양 · 미백",
    description: "조선 왕실과 사대부 처소에서 지치고 얼룩진 결을 가꾸기 위해 애용했던 친숙하고도 고급스러운 영양 성분입니다. 한올 한올 수확한 율무의 고소함과 유분 밸런스가 결어우러져 부드러운 수분 코팅막을 형성하고, 맑은 혈색과 보습감을 전하여 피부에 우아한 윤기와 밝은 영채를 선물합니다."
  },
  {
    id: "ssalgyeo",
    number: "INGREDIENT 03",
    name: "쌀겨",
    englishName: "Rice Bran",
    origin: "세안 비법 · 각질 정돈",
    description: "예로부터 궁녀들이 세안 시 피부 윤택과 미백의 비밀로 활용했던 오랜 쌀겨 가루 비법입니다. 버려지는 농업 부산물로 치부되었던 껍질을 현대 스킨케어의 핵심 활성 성분으로 고도화하여, 미세한 잔여물을 부드럽게 없애고 깊은 광채와 씻은 듯 깨끗한 본래의 피부 상태로 복구시킵니다."
  }
];

export const FASHION_SECTIONS: FashionSection[] = [
  {
    id: "tchai-dan-lee",
    number: "01",
    title: "차이킴 · 단하 · 리슬",
    englishTitle: "Tchai Kim · DANHA · LEESLE",
    brands: "Tchai Kim · DANHA · LEESLE",
    description: "차이킴은 전통 한복의 구조미와 선을 낭만적이고 현대적인 드레스로 치환합니다. 단하는 한옥의 기와와 전통 패턴에서 영감을 받아 전 세계 팝스타와 글로벌 관객의 마음을 모던 프린트로 사로잡으며, 리슬은 데님과 테일러드 수트에 한복 깃을 영리하게 접목해 매일 입을 수 있는 옷으로 재해석합니다."
  },
  {
    id: "hanji-lacquer",
    number: "02",
    title: "한지와 옻칠의 변신",
    englishTitle: "Hanji · Lacquer",
    brands: "Traditional Artistry in Runway",
    description: "한국의 전통 한지는 가벼움과 강인함을 겸비한 친환경 첨단 패션 텍스타일 소재로 확장됩니다. 목기와 고 가구에 머물던 심오한 검은 빛의 전통 옻칠 공예는 패션 액세서리와 런웨이 의복의 가죽 같은 강렬한 보호 덧대에 사용되어 세계 무대에서 새로운 차원의 텍스타일 텍스처 가치를 증명합니다."
  },
  {
    id: "global-luxury",
    number: "03",
    title: "구찌 · 샤넬 · 프라다",
    englishTitle: "Chanel · Gucci · Prada · Bottega",
    brands: "Global Luxury Reference",
    description: "샤넬은 조각보와 정교한 모시 패치워크의 기하학적 리듬을 빌리고, 구찌는 한국 전통 단청의 농밀하고 오색찬란한 원색과 경복궁의 건축적 질서에서 영감을 얻습니다. 프라다와 보테가 베네타는 수공예 가죽공예에 한국의 꼬임 직조와 바구니를 짜던 매듭 디테일을 은근하게 차용하여 가장 세련된 하이 기호로 융합시킵니다."
  },
  {
    id: "high-jewelry",
    number: "04",
    title: "까르띠에 & 반클리프",
    englishTitle: "Cartier · Van Cleef & Arpels",
    brands: "Korean Motifs in High Jewelry",
    description: "역사적인 하이 주얼리 메종 까르띠에와 반클리프 아펠은 전통 자개 공예의 무지갯빛 자개 디테일이나 단아하고 부드러운 한글의 곡선 실루엣을 하이엔드 아틀리에 다이아몬드 광채로 조각합니다. 지극히 조용한 동양적 문양이 세계적인 보석 가치로 승화되는 고혹적인 순간을 장조합니다."
  }
];
