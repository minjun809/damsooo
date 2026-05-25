interface PageProps {
  onBack?: () => void;
  onNext?: () => void;
}

export default function PageEditorsNote({ onBack, onNext }: PageProps) {
  return (
    <div id="page-editors-note" className="paper-sheet w-full h-full min-h-[720px] lg:min-h-[840px] p-6 lg:p-10 flex flex-col justify-between overflow-hidden select-text border-double border-4 border-stone-300">
      
      {/* Page Header */}
      <div className="flex justify-between items-center text-[10px] tracking-[0.2em] uppercase font-sans border-b border-stone-200 pb-3 text-stone-500 w-full">
        <span>SODAM 2026</span>
        <span>02 / EDITORIAL MANIFESTO</span>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-auto pt-6 pb-4">
        
        {/* Left Side: Giant Bold Section Header & Core Message */}
        <div className="lg:col-span-5 flex flex-col justify-center space-y-5 lg:pr-4">
          <div className="space-y-1">
            <span className="text-[10px] font-mono tracking-[0.3em] text-[#c84b31] block uppercase font-bold">
              01 / CORE MISSION
            </span>
            <h2 className="text-4xl lg:text-4xl font-serif font-black tracking-tight text-neutral-900 leading-tight">
              전하고자 하는<br />메시지
            </h2>
          </div>

          <div className="w-16 h-[2px] bg-stone-850"></div>

          <p className="font-serif text-xs lg:text-[13px] text-stone-800 leading-relaxed text-left text-justify py-1 leading-6">
            소담은 우리 역사 속에 봉인되어 가던 <strong>전통적인 의상과 원료들(Garments & Ingredients)을 현대적인 생활 양식과 기술 아래 새로운 차원의 미학으로 온전히 제안</strong>하고자 합니다. 
          </p>
          
          <p className="font-sans text-[11px] text-stone-500 leading-relaxed text-left text-justify">
            과거는 보존되어 박제되는 소멸의 유산이 아닙니다. 이 웹 자습서 지면은 한복의 실루엣, 동의보감의 조화 성분, 그리고 우주의 원리인 오행(Ohaeng) 기호를 동시대의 라이프스타일 코드로 전방위적 재해석을 도모합니다.
          </p>

          {/* Core signature mark */}
          <div className="border-t border-stone-200 pt-3 flex items-center justify-between text-[9px] font-mono text-stone-400">
            <span>ISSUED BY TEAM DAMSO</span>
            <span>SEOUL ATELIER</span>
          </div>
        </div>

        {/* Right Side: Chapter blocks merged from Page 3 */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6 lg:border-l lg:border-stone-200 lg:pl-6">
          
          {/* Section Chapter 1 */}
          <div className="border border-stone-200/80 bg-[#fdfdfb] p-5 flex flex-col space-y-2 relative overflow-hidden shadow-2xs">
            <div className="absolute top-0 left-0 w-full h-[3px] bg-stone-900"></div>
            <div className="space-y-0.5">
              <span className="text-[9px] font-mono tracking-widest text-neutral-400 block font-bold">CHAPTER 01</span>
              <h3 className="text-base font-sans font-black text-neutral-900">
                전통 옷과 원물의 현재형 번역
              </h3>
            </div>
            <p className="font-serif text-[11px] leading-relaxed text-stone-600 text-justify leading-5">
              단순한 박물관식 박제가 아닌 차이킴, 단하, 리슬 등의 모던 한복 디자이너들처럼 한국적 선과 실루엣을 하이패션으로 영리하게 재정립합니다. 또한 농업 원물로 치부되던 쌀겨, 녹두, 율무를 고도의 청정 하이엔드 오가닉 웰니스 뷰티 정수로 승화시키는 현대적이고 감각적인 치환의 여정을 전개합니다.
            </p>
          </div>

          {/* Section Chapter 2 */}
          <div className="border border-stone-200/80 bg-[#fdfdfb] p-5 flex flex-col space-y-2 relative overflow-hidden shadow-2xs">
            <div className="absolute top-0 left-0 w-full h-[3px] bg-stone-900"></div>
            <div className="space-y-0.5">
              <span className="text-[9px] font-mono tracking-widest text-[#c84b31] block font-bold">CHAPTER 02</span>
              <h3 className="text-base font-sans font-black text-neutral-900">
                TEAM 'DAMSO' (팀 담소)
              </h3>
            </div>
            <p className="font-serif text-[11px] leading-relaxed text-stone-600 text-justify leading-5">
              댐소 팀은 기품 있는 전통 가치 위에 모던 웹 인터랙티비티의 뜨거운 활력을 더해, 누구나 직관적으로 우리 결의 정수를 탐미하도록 돕습니다. 깊은 사유의 여백을 굵은 타이포그래피, 비대칭 판형, 동적인 상태 피드백을 활용해 고품격 매거진 판형으로 집필합니다.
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
          <span>COVER SPREAD</span>
        </button>
        <span>PLATE 02 / 06</span>
        <button 
          onClick={onNext}
          className="hover:text-neutral-900 transition-colors cursor-pointer group flex items-center space-x-1 font-bold text-stone-700"
        >
          <span>PLATE 03: 웰니스와 뷰티 (WELLNESS & BEAUTY)</span>
          <span className="transform group-hover:translate-x-1 transition-transform inline-block">→</span>
        </button>
      </div>
    </div>
  );
}
