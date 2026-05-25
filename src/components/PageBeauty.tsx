import { useState } from "react";
import { BEAUTY_INGREDIENTS, IMAGES } from "../data";

interface PageProps {
  onBack?: () => void;
  onNext?: () => void;
}

export default function PageBeauty({ onBack, onNext }: PageProps) {
  const [activeIngredient, setActiveIngredient] = useState<string>("nokdu");

  return (
    <div id="page-beauty" className="paper-sheet w-full h-full min-h-[720px] lg:min-h-[840px] p-6 lg:p-10 flex flex-col justify-between overflow-hidden select-text border-double border-4 border-stone-300">
      
      {/* Page Header */}
      <div className="flex justify-between items-center text-[10px] tracking-[0.2em] uppercase font-sans border-b border-stone-200 pb-3 text-stone-500 w-full">
        <span>SODAM 2026</span>
        <span>03 / WELLNESS & BEAUTY</span>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 my-auto pt-6 pb-4">
        
        {/* Left Col: Image AT THE TOP, followed by Headings */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
          
          {/* Donguibogam wellness image element AT THE ABSOLUTE TOP */}
          <div className="relative overflow-hidden group border border-stone-200 shadow-2xs">
            <img
              src={IMAGES.donguibogam}
              alt="Donguibogam Organic Skincare Heritage Documentation Book"
              className="w-full h-[190px] object-cover transition-transform duration-1000 group-hover:scale-103"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-2 left-2 bg-[#c84b31] text-white px-2 py-0.5 text-[8px] tracking-widest uppercase font-mono font-bold border border-[#a23922]">
              HERITAGE SOURCE / 東醫寶鑑
            </div>
            {/* Elegant glass watermark */}
            <div className="absolute bottom-2 right-2 bg-white/80 backdrop-blur-xs text-[8px] px-1.5 py-0.5 font-sans tracking-widest text-[#555]">
              PLATE 03 ASSET
            </div>
          </div>

          {/* Heading set underneath the photo as requested */}
          <div className="space-y-1.5">
            <span className="text-[10px] font-mono tracking-[0.3em] text-neutral-400 block uppercase font-bold">
              INGREDIENT & SCIENCE SPREAD
            </span>
            <h2 className="text-3xl lg:text-3xl font-serif font-black tracking-tight text-[#111] leading-tight select-text">
              동의보감에서 시작한<br />뷰티와 웰니스
            </h2>
            <p className="text-[11px] leading-relaxed text-stone-650 font-sans text-justify pt-1">
              소담의 웰니스 챕터는 한국 전통 한의학의 정수인 동의보감의 조화와 치유 비법을 스러지는 민간요법이 아닌, 현대 스킨케어 패러다임과 친환경 유기농 영양 설득의 고급스러운 과학 과학적 언어로 투명하게 재해석합니다.
            </p>
          </div>

          <p className="text-[10px] leading-relaxed text-stone-500 font-serif border-t border-stone-200/80 pt-3 text-justify">
            웰니스란 단순한 외면 가꿈에서 벗어나 본연의 몸과 마음의 흐름을 정갈히 어루만지는 고요한 다도 같은 비움이자 성찰의 사유관입니다. 피부 세포의 건강한 자생과 자연이 주는 맑은 음양 에너지가 서로 교신하기를 지향합니다.
          </p>
        </div>

        {/* Right Col: High-density interactive elements layout */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-4 lg:pl-4">
          
          {/* Ingredient blocks grid */}
          <div className="grid grid-cols-1 gap-4">
            {BEAUTY_INGREDIENTS.map((ing) => {
              const isActive = activeIngredient === ing.id;
              return (
                <div
                  key={ing.id}
                  onClick={() => setActiveIngredient(ing.id)}
                  className={`p-4 border text-left cursor-pointer transition-all duration-350 relative rounded-[2px] ${
                    isActive 
                      ? "bg-stone-50 border-neutral-800 shadow-sm" 
                      : "bg-[#fdfdfc]/80 border-stone-250 hover:border-stone-400 hover:bg-[#fafaf6]"
                  }`}
                >
                  {/* Fine red-accent stripe on active, matching sodam stamp theme */}
                  {isActive && <div className="absolute top-0 bottom-0 left-0 w-[3px] bg-[#c84b31]"></div>}
                  
                  <div className="flex justify-between items-start">
                    <div className="space-y-0.5">
                      <span className="text-[9px] font-mono tracking-widest text-[#999] block font-semibold">
                        {ing.number}
                      </span>
                      <h3 className="text-lg font-sans font-black text-[#111] flex items-center space-x-2">
                        <span>{ing.name}</span>
                        <span className="text-xs font-mono text-stone-400 font-normal">
                          / {ing.englishName}
                        </span>
                      </h3>
                    </div>
                    <span className="text-[9px] font-display bg-stone-100 border border-stone-200/60 px-2 py-0.5 text-stone-600 rounded-xs font-bold">
                      {ing.origin}
                    </span>
                  </div>

                  {/* Expand-collapse content based on click */}
                  <div className={`mt-2 transition-all duration-350 overflow-hidden ${
                    isActive ? "max-h-[160px] opacity-100 mt-2" : "max-h-0 opacity-0 my-0 mt-0"
                  }`}>
                    <p className="font-serif text-[11px] leading-relaxed text-stone-700 text-justify border-t border-dashed border-stone-200 pt-2 bg-stone-50/20 px-1 leading-5">
                      {ing.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-stone-50 border border-stone-200/50 p-3.5 text-center">
            <p className="text-[9px] font-sans tracking-wider text-stone-500 uppercase font-extrabold flex items-center justify-center space-x-1.5">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#c84b31] animate-pulse"></span>
              <span>각 원물 카드를 클릭하여 고유의 고서 해록 및 정수를 상세하게 호흡해 보십시오.</span>
            </p>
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
          <span>PLATE 02: EDITORIAL MANIFESTO</span>
        </button>
        <span>PLATE 03 / 06</span>
        <button 
          onClick={onNext}
          className="hover:text-neutral-900 transition-colors cursor-pointer group flex items-center space-x-1 font-bold text-stone-700"
        >
          <span>PLATE 04: 패션의 변신 (FASHION EVOLUTION)</span>
          <span className="transform group-hover:translate-x-1 transition-transform inline-block">→</span>
        </button>
      </div>
    </div>
  );
}
