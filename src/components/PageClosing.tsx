interface PageProps {
  onBack?: () => void;
  onHome?: () => void;
}

export default function PageClosing({ onBack, onHome }: PageProps) {
  return (
    <div id="page-closing" className="paper-sheet w-full h-full min-h-[720px] lg:min-h-[840px] p-6 lg:p-10 flex flex-col justify-between overflow-hidden select-text border-double border-4 border-stone-300">
      
      {/* Page Header */}
      <div className="flex justify-between items-center text-[10px] tracking-[0.2em] uppercase font-sans border-b border-stone-200 pb-3 text-stone-500 w-full">
        <span>SODAM 2026</span>
        <span>06 / CLOSING POSTSCRIPT</span>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-auto pt-6 pb-4 items-center">
        
        {/* Left Side: Final Manifesto Note */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
          <div className="space-y-1">
            <span className="text-[10px] font-mono tracking-[0.3em] text-[#c84b31] block uppercase font-bold">
              05 / FINALE MANIFESTO
            </span>
            <h2 className="text-3xl lg:text-4xl font-serif font-black tracking-tight text-neutral-900 leading-tight">
              기록을 넘어선 제안,<br />전통은 살아있는 물결이다
            </h2>
          </div>

          <div className="w-16 h-[2px] bg-stone-900"></div>

          <p className="font-serif text-xs lg:text-sm text-stone-700 leading-relaxed text-justify leading-6">
            소담의 본 장정은 지식의 건조한 기록으로 끝나지 않고, 독자 여러분이 <em>한국이라는 깊고 찬란한 문화적 영혼</em>의 맥락과 감각을 지금의 일상 안에서 유용하게 소비하는 방향타가 되기를 소망합니다. 백색 잔에 고인 차 한 모금에서, 한복 깃의 단호한 선에서, 그리고 피부를 맑게 다스리는 천연 알알의 숨결 속에서 우리는 언제고 다시 만날 것입니다.
          </p>

          {/* Large calligraphic citation */}
          <div className="bg-[#fcfaf5] border border-stone-200 p-6 italic font-serif text-center text-stone-700 text-xs tracking-wider leading-relaxed shadow-3xs">
            "과거는 박제된 박물관의 유물이 아니요,<br />
            오늘의 한복판에서 우리의 감각을 곧게 세우는 가장 유려하고 힘찬 언어입니다."
          </div>
        </div>

        {/* Right Side: Editorial Book Blueprint Specification Table */}
        <div className="lg:col-span-5 flex flex-col justify-center space-y-6 lg:border-l lg:border-stone-200 lg:pl-6">
          <div className="text-[10px] uppercase font-mono tracking-widest text-[#999] font-bold pb-1 border-b border-stone-100">
            PUBLISHING DETAILS / SPECIFICATIONS
          </div>

          {/* Clean minimal structural table representing Image 7 look */}
          <div className="border border-stone-205 font-mono text-[10px] bg-stone-55">
            <div className="grid grid-cols-2 border-b border-stone-200 p-3 bg-stone-50/50">
              <span className="text-stone-400 uppercase tracking-widest">PUBLICATION</span>
              <span className="text-stone-800 font-bold">소담 (SODAM)</span>
            </div>
            <div className="grid grid-cols-2 border-b border-stone-200 p-3 bg-stone-50/50">
              <span className="text-stone-400 uppercase tracking-widest">CURATION</span>
              <span className="text-stone-800 font-medium">CLOTHING · HEALTH · FIVE ELEMENTS</span>
            </div>
            <div className="grid grid-cols-2 border-b border-stone-200 p-3 bg-stone-50/50">
              <span className="text-stone-400 uppercase tracking-widest">EDITORIAL TEAM</span>
              <span className="text-stone-800">DAMSO COOPERATIVE (댐소)</span>
            </div>
            <div className="grid grid-cols-2 border-b border-stone-200 p-3 bg-stone-50/50">
              <span className="text-stone-400 uppercase tracking-widest">RELEASE DATE</span>
              <span className="text-stone-800">2026 WEB DIGITAL EDITION</span>
            </div>
            <div className="grid grid-cols-2 p-3 bg-stone-50/50">
              <span className="text-stone-400 uppercase tracking-widest">ROLE</span>
              <span className="text-stone-800">CULTURE INTERACTIVE ADVOCATE</span>
            </div>
          </div>

          <div className="p-4 bg-stone-900 text-stone-100 text-center font-sans tracking-wide rounded-sm">
            <h4 className="text-xs font-bold tracking-widest text-[#faf6f0]">THANK YOU FOR READING</h4>
            <p className="text-[9px] text-stone-400 mt-1 uppercase tracking-wider">소담 인쇄 매거진 2026 디지털 컴패니언</p>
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
          <span>PLATE 05: 오행 (FIVE ELEMENTS)</span>
        </button>
        <span>PLATE 06 / 06</span>
        <button 
          onClick={onHome}
          className="hover:text-neutral-900 transition-colors cursor-pointer group flex items-center space-x-1 font-bold text-neutral-800"
        >
          <span>처음 표지로 (GO COVER)</span>
          <span className="transform group-hover:translate-x-1 transition-transform inline-block">⟳</span>
        </button>
      </div>
    </div>
  );
}
