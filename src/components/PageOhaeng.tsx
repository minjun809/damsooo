import { useState } from "react";
import { OHAENG_ELEMENTS, IMAGES } from "../data";

interface PageProps {
  onBack?: () => void;
  onNext?: () => void;
}

export default function PageOhaeng({ onBack, onNext }: PageProps) {
  const [selectedElement, setSelectedElement] = useState<string>("wood"); // Default to Wood/Merchant

  const activeData = OHAENG_ELEMENTS.find((el) => el.id === selectedElement) || OHAENG_ELEMENTS[0];

  // Map each Ohaeng element to its specific image path
  const getElementImage = (id: string) => {
    switch (id) {
      case "wood":
        return IMAGES.merchantWood;
      case "fire":
        return IMAGES.femaleHanbok;
      case "earth":
        return IMAGES.minchoEarth;
      case "metal":
        return IMAGES.royalRobeHeels;
      case "water":
        return IMAGES.maleHanbok;
      default:
        return IMAGES.merchantWood;
    }
  };

  return (
    <div id="page-ohaeng" className="paper-sheet w-full h-full min-h-[720px] lg:min-h-[840px] p-6 lg:p-10 flex flex-col justify-between overflow-hidden select-text border-double border-4 border-stone-300">
      
      {/* Page Header */}
      <div className="flex justify-between items-center text-[10px] tracking-[0.2em] uppercase font-sans border-b border-stone-200 pb-3 text-stone-500 w-full">
        <span>SODAM 2026</span>
        <span>05 / OHAENG COSMIC SYSTEM</span>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 my-auto pt-4 pb-2 items-center">
        
        {/* Top/Left Section: Main Title & Descriptions */}
        <div className="lg:col-span-12 flex flex-col space-y-3">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-2 border-b border-stone-200 pb-2">
            <div>
              <span className="text-[10px] font-mono tracking-[0.3em] text-[#c84b31] block uppercase font-bold">
                04 / OHANG ARCHETYPES
              </span>
              <h2 className="text-3xl lg:text-3xl font-serif font-black tracking-tight text-neutral-900 leading-tight">
                오행의 의미를 입은 조선의 계층
              </h2>
            </div>
            <p className="max-w-xl text-xs text-stone-500 font-sans leading-relaxed text-left text-justify lg:pb-1">
              상인은 목의 성장과 유통, 기생은 화의 표출, 민초는 토의 생명력, 왕은 금의 권위, 선비는 수의 사유를 대변합니다. 한복의 의복 작법 또한 이 오행의 순환 고리와 우주 삼법을 고품격 기호 언어로 해독해 냅니다.
            </p>
          </div>

          {/* Majestic Interactive Horizontal Row Selector - Mutual Generative Cycle (상생 순환 순서) */}
          <div className="grid grid-cols-5 gap-1.5 pt-1.5 pb-1 bg-stone-50 p-1 border border-stone-200">
            {/* Display in natural sequence of Five Elements: Wood(상인) -> Fire(기생) -> Earth(민초) -> Metal(왕) -> Water(선비) */}
            {["wood", "fire", "earth", "metal", "water"].map((id) => {
              const el = OHAENG_ELEMENTS.find((item) => item.id === id);
              if (!el) return null;
              const isSelected = selectedElement === el.id;
              
              // Define a small color dot or bar matching element's theme colour
              const getDotColor = (elmId: string) => {
                switch (elmId) {
                  case "wood": return "bg-emerald-600";
                  case "fire": return "bg-red-600";
                  case "earth": return "bg-amber-600";
                  case "metal": return "bg-stone-850";
                  case "water": return "bg-sky-600";
                  default: return "bg-gray-400";
                }
              };

              return (
                <button
                  key={el.id}
                  onClick={() => setSelectedElement(el.id)}
                  className={`py-3 px-1 lg:px-4 text-center cursor-pointer border-t-3 transition-all flex flex-col items-center justify-center space-y-1 relative duration-200 ${
                    isSelected
                      ? `bg-white border-stone-900 shadow-xs font-bold`
                      : "border-transparent bg-transparent opacity-60 hover:opacity-100 hover:bg-neutral-50/40"
                  }`}
                >
                  <div className="flex items-center space-x-1 sm:space-x-1.5">
                    <span className={`w-1.5 h-1.5 rounded-full ${getDotColor(el.id)}`}></span>
                    <span className="text-xs sm:text-sm font-sans text-neutral-900">{el.role}</span>
                  </div>
                  <div className="flex space-x-1.5 items-center text-[9px] text-[#888] font-mono tracking-widest uppercase">
                    <span>{el.chineseChar}</span>
                    <span>·</span>
                    <span className="hidden sm:inline font-bold">{el.englishTheme}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Split Layout: Details on left, 5 stunning portrait columns on right */}
        <div className="lg:col-span-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch pt-2">
          
          {/* Left Block: Active Element Details */}
          <div className="lg:col-span-5 flex flex-col justify-between p-5 bg-[#fafaf8] border border-stone-200 shadow-3xs relative overflow-hidden">
            {/* Color thematic stripe */}
            <div className={`absolute top-0 left-0 w-full h-[3px] ${
              selectedElement === "wood" ? "bg-emerald-600" :
              selectedElement === "fire" ? "bg-red-500" :
              selectedElement === "earth" ? "bg-amber-600" :
              selectedElement === "metal" ? "bg-stone-850" : "bg-sky-600"
            }`}></div>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-stone-100 pb-2">
                <div>
                  <span className="text-[9px] uppercase font-mono tracking-widest text-[#999] font-bold">COSMIC ARCHETYPE ANALYSIS</span>
                  <h3 className="text-2xl font-sans font-black text-neutral-900 mt-0.5">
                    {activeData.role} <span className="font-serif text-xs text-stone-500 font-normal"> / {activeData.elementName}</span>
                  </h3>
                </div>
                <div className={`text-sm font-black border border-stone-300 w-8 h-8 flex items-center justify-center rounded-full bg-white shadow-3xs`}>
                  {activeData.chineseChar}
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-xs sm:text-sm font-sans font-extrabold text-[#111] leading-relaxed text-justify">
                  {activeData.description}
                </p>
                <p className="font-serif text-[11px] leading-relaxed text-stone-600 text-justify leading-5">
                  {activeData.significance}
                </p>
                <p className="font-serif text-[11px] leading-relaxed text-[#222] text-justify leading-5 border-t border-dashed border-stone-200 pt-2.5">
                  {activeData.summaryText}
                </p>
              </div>
            </div>

            <div className="mt-4 p-3 bg-stone-50 border border-stone-200/60 flex items-start space-x-2 rounded-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-stone-800 mt-1 shrink-0"></span>
              <p className="text-[10px] font-sans text-stone-600 leading-normal">
                <strong className="text-stone-800">에디토리얼 시각화:</strong> {activeData.visualSymbol}
              </p>
            </div>
          </div>

          {/* Right Block: 5 Columns Grid displaying all 5 generated images side-by-side as requested */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
            
            {/* Display each element in sequence */}
            {["wood", "fire", "earth", "metal", "water"].map((id) => {
              const el = OHAENG_ELEMENTS.find((item) => item.id === id);
              if (!el) return null;
              const isSelected = selectedElement === el.id;
              
              // Style variables
              const borderStyles = isSelected 
                ? "ring-2 ring-neutral-950 font-black" 
                : "border-stone-200 opacity-70 hover:opacity-100";

              return (
                <div
                  key={el.id}
                  onClick={() => setSelectedElement(el.id)}
                  className={`relative overflow-hidden group border cursor-pointer transition-all duration-300 flex flex-col justify-between ${borderStyles}`}
                >
                  <img
                    src={getElementImage(el.id)}
                    alt={`${el.role} visual in modern hanbok`}
                    className="w-full h-full min-h-[170px] lg:min-h-[250px] object-cover transition-transform duration-700 group-hover:scale-104"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-neutral-900/90 text-[#faf6f0] p-1.5 text-center text-[10px] font-sans">
                    <p className={`font-sans tracking-tight ${isSelected ? "font-black" : "font-normal"}`}>
                      {el.role} / {el.chineseChar}
                    </p>
                    <p className="text-[7.5px] opacity-70 mt-0.5 tracking-wider uppercase">{el.englishTheme}</p>
                  </div>
                  
                  {/* Subtle active tab dot indicator inside photos */}
                  {isSelected && (
                    <div className="absolute top-2 right-2 bg-neutral-900 border border-white text-stone-100 font-bold block w-2 h-2 rounded-full shadow-md"></div>
                  )}
                </div>
              );
            })}

          </div>

        </div>
      </div>

      {/* Pages indicator / Navigation */}
      <div className="flex justify-between items-center text-[10px] tracking-[0.2em] text-stone-400 border-t border-stone-100 pt-3 w-full">
        <button 
          onClick={onBack}
          className="hover:text-neutral-900 transition-colors cursor-pointer group flex items-center space-x-1"
        >
          <span className="transform group-hover:-translate-x-1 transition-transform inline-block">←</span>
          <span>PLATE 04: 패션의 변신 (FASHION INNOVATION)</span>
        </button>
        <span>PLATE 05 / 06</span>
        <button 
          onClick={onNext}
          className="hover:text-neutral-900 transition-colors cursor-pointer group flex items-center space-x-1 font-bold text-stone-700"
        >
          <span>PLATE 06: 에필로그 (CONCLUSION)</span>
          <span className="transform group-hover:translate-x-1 transition-transform inline-block">→</span>
        </button>
      </div>
    </div>
  );
}
