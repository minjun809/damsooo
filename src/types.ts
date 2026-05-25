export interface OhaengElement {
  id: string;
  role: string;
  chineseChar: string;
  elementName: string;
  englishTheme: string;
  themeColor: string; // Tailwind color class or hex representer
  borderColor: string;
  textAccent: string;
  bgAccent: string;
  description: string;
  significance: string;
  summaryText: string;
  visualSymbol: string;
  roleDescription: string;
}

export interface BeautyIngredient {
  id: string;
  number: string;
  name: string;
  englishName: string;
  origin: string;
  description: string;
}

export interface FashionSection {
  id: string;
  number: string;
  title: string;
  englishTitle: string;
  brands: string;
  description: string;
}
