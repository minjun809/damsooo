import { FASHION_SECTIONS } from "../data";

interface PageProps {
  onBack?: () => void;
  onNext?: () => void;
}

export default function PageFashion({ onBack, onNext }: PageProps) {
  return (
    <div id="page-fashion" className="paper-sheet w-full h-full min-h-[720px] lg:min-h-[840px] p-6 lg:p-10 flex flex-col justify-between overflow-hidden select-text border-double border-4 border-stone-300">
      
      {/* Page Header */}
      <div className="flex justify-between items-center text-[10px] tracking-[0.2em] uppercase font-sans border-b border-stone-200 pb-3 text-stone-500 w-full">
        <span>SODAM 2026</span>
        <span>04 / FASHION INNOVATION</span>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 my-auto pt-6 pb-4 items-stretch">
        
        {/* Left Side Col: Heading, Intro, and Dark Magazine Index Banner */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
          <div className="space-y-1">
            <span className="text-[10px] font-mono tracking-[0.3em] text-neutral-400 block uppercase font-bold">
              03 / FASHION SPREAD
            </span>
            <h2 className="text-2xl lg:text-3xl font-serif font-black tracking-tight text-[#111] leading-tight select-text">
              패션은 한국의 가장 오래된 소재를 오늘의 언어로 입는다
            </h2>
            <p className="text-[11px] leading-relaxed text-stone-500 font-sans text-justify">
              소담 매거진의 패션 파트는 전통 직물과 실루엣의 현대적인 복각, 일양의 고유 기호를 새롭게 해독하는 동시대 글로벌 디자이너 메종의 혁신을 소개하고 있습니다.
            </p>
          </div>

          {/* Majestic dark Table of contents block precisely mirroring Image 3 */}
          <div className="bg-[#1a1a1a] text-stone-100 p-6 flex flex-col justify-between py-8 space-y-6">
            <div className="border-b border-stone-750 pb-2">
              <h3 className="text-2xl font-sans font-black tracking-widest text-[#faf6f0]">
                FASHION
              </h3>
            </div>
            
            <div className="space-y-4 font-sans text-left">
              <div className="flex items-start space-x-3 group">
                <span className="text-xs font-mono text-stone-500 font-bold mt-1">01</span>
                <div>
                  <h4 className="text-xs font-bold text-stone-200 group-hover:text-white transition-colors">소재, 다시 태어나다</h4>
                  <span className="text-[9px] font-mono text-stone-400">Raw Material, Reborn</span>
                </div>
              </div>

              <div className="flex items-start space-x-3 group">
                <span className="text-xs font-mono text-stone-500 font-bold mt-1">02</span>
                <div>
                  <h4 className="text-xs font-bold text-stone-200 group-hover:text-white transition-colors">한복, 지금을 걷다</h4>
                  <span className="text-[9px] font-mono text-stone-400">Hanbok Walks Today</span>
                </div>
              </div>

              <div className="flex items-start space-x-3 group">
                <span className="text-xs font-mono text-stone-500 font-bold mt-1">03</span>
                <div>
                  <h4 className="text-xs font-bold text-stone-200 group-hover:text-white transition-colors">오행, 직업을 입다</h4>
                  <span className="text-[9px] font-mono text-stone-400">Five Elements, Dressed for Work</span>
                </div>
              </div>
            </div>

            <div className="text-[9px] text-[#bf9c65] uppercase tracking-widest border-t border-stone-800 pt-3 select-none font-bold">
              SODAM EDITORIAL ARCHIVE
            </div>
          </div>
        </div>

        {/* Right Side Col: Mini-bento Grid Cards mirroring Image 3 */}
        <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-4">
          {FASHION_SECTIONS.map((section) => (
            <div 
              key={section.id} 
              className="border border-stone-200 bg-[#fdfdfc]/80 p-4 flex flex-col justify-between hover:border-neutral-900 transition-all hover:shadow-xs group"
            >
              <div className="space-y-2">
                <div className="flex justify-between items-center border-b border-stone-100 pb-1.5">
                  <h4 className="text-xs font-sans font-extrabold text-neutral-900 group-hover:text-neutral-950">
                    {section.title}
                  </h4>
                  <span className="text-[9px] font-mono text-neutral-400 font-semibold uppercase font-bold tracking-wider">
                    {section.number}
                  </span>
                </div>
                
                {/* Brand names in subtle visual marker */}
                <div className="text-[9px] font-display uppercase tracking-wider text-[#c84b31] font-bold">
                  / {section.englishTitle}
                </div>

                <p className="font-serif text-[10px] leading-relaxed text-stone-600 text-justify leading-5">
                  {section.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Pages indicator / Navigation */}
      <div className="flex justify-between items-center text-[10px] tracking-[0.2em] text-stone-400 border-t border-stone-100 pt-3 w-full">
        <button 
          onClick={onBack}
          className="hover:text-neutral-900 transition-colors cursor-pointer group flex items-center space-x-1"
        >
          <span className="transform group-hover:-translate-x-1 transition-transform inline-block">←</span>
          <span>PLATE 03: WELLNESS & BEAUTY</span>
        </button>
        <span>PLATE 04 / 06</span>
        <button 
          onClick={onNext}
          className="hover:text-neutral-900 transition-colors cursor-pointer group flex items-center space-x-1 font-bold text-stone-700"
        >
          <span>PLATE 05: 오행 융합 시스템 (FIVE ELEMENTS)</span>
          <span className="transform group-hover:translate-x-1 transition-transform inline-block">→</span>
        </button>
      </div>
    </div>
  );
}
