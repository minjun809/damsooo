import { IMAGES } from "../data";

interface PageProps {
  onNext?: () => void;
}

export default function PageCover({ onNext }: PageProps) {
  return (
    <div id="page-cover" className="paper-sheet w-full h-full min-h-[720px] lg:min-h-[840px] p-6 lg:p-10 flex flex-col justify-between overflow-hidden relative select-none select-text border-double border-4 border-stone-300">
      
      {/* Background traditional watermarks or patterns */}
      <div className="absolute inset-0 opacity-1 pointer-events-none z-0">
        <div className="absolute top-10 right-10 text-[90px] font-serif font-black text-stone-100/35 rotate-12 select-none tracking-widest leading-none">
          훈민정음
        </div>
        <div className="absolute bottom-20 left-10 text-[11px] font-mono text-stone-200 leading-normal max-w-xs rotate-[-6deg] text-justify">
          나랏말ᄊᆞ미 듕국에 달아 문ᄍᆞ와로 ᄉᆞᄅᆞᆺ ᄉᆞᄆᆞᆺ디 아니ᄒᆞᆯᄊᆡ 이런 져ᄎᆞ로 어린 백셩이 니ᄅ고져 홀 배 이셔도 ᄆᆞᄎᆞᆷ내 제 뜨들 시러 펴디 못ᄒᆞᆯ 노미 ᄒᆞ니라...
        </div>
      </div>

      {/* Page Header */}
      <div className="flex justify-between items-center text-[10px] tracking-[0.25em] h-6 uppercase font-sans border-b border-stone-200 pb-3 text-stone-500 z-10 w-full">
        <span>SODAM VOL. 01 / 2026</span>
        <span>TRADITIONAL RESEARCH JOURNAL</span>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-auto pt-6 pb-4 items-center z-10">
        
        {/* Left Side: Calligraphy Title, Traditional Seal and Cover Image */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
          <div className="space-y-3 relative">
            
            {/* Super premium top block */}
            <div className="flex items-center space-x-3">
              <span className="text-[10px] font-mono tracking-[0.25em] text-stone-400 block uppercase">
                KOREAN HERITAGE EDITORIAL · WEB COVER
              </span>
              
              {/* Premium Vermillion Seal Stamp (낙관) */}
              <div className="flex flex-col items-center justify-center bg-[#c84b31] text-[#faf6f0] font-sans font-black text-[9px] w-7 h-7 leading-none p-1 border border-[#a23922] shadow-xs select-none rounded-[1px] transform rotate-[-2deg]">
                <div className="font-serif tracking-tighter">소담</div>
                <div className="text-[5px] scale-75 opacity-80 uppercase">素淡</div>
              </div>
            </div>

            {/* Title with Hunminjeongeum-inspired styling: geometry, bangjeom pitch dots, and gorgeous typography pairing */}
            <div className="flex items-start gap-3">
              {/* Authentic Pitch/Tone Dots (방점) used in ancient Hangul texts */}
              <div className="text-stone-400 text-3xl font-serif select-none pt-2 leading-none">
                :
              </div>
              <div className="space-y-0.5">
                <h1 className="text-7xl lg:text-8xl font-serif font-black tracking-widest text-[#151515] leading-none select-text">
                  소·담
                </h1>
                <p className="text-stone-400 text-xs tracking-[0.6em] font-sans pl-1 pt-1">
                  素 淡 / PURE & ELEGANT HERITAGE
                </p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-b border-stone-800 py-2.5">
            <p className="text-[10px] lg:text-xs tracking-[0.55em] font-sans text-center font-bold text-neutral-800 uppercase pl-1">
              CLOTHING · SKINCARE · FIVE ELEMENTS · RETRO
            </p>
          </div>

          {/* Cover image area with portrait-heavy feel */}
          <div className="relative overflow-hidden group border border-stone-200/90 shadow-sm">
            <img
              src={IMAGES.cover}
              alt="Sodam Modern Ceramic Cover Image"
              className="w-full h-[260px] lg:h-[300px] object-cover transition-transform duration-1000 group-hover:scale-103"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-3 left-3 bg-neutral-900/90 backdrop-blur-xs px-2.5 py-1 text-[8px] tracking-widest uppercase text-stone-100 border border-neutral-700">
              PLATE 01 / ORIGINAL SODAM PORCELAIN
            </div>
            {/* Soft decorative shading */}
            <div className="absolute inset-0 bg-linear-to-t from-stone-900/30 via-transparent to-transparent opacity-40"></div>
          </div>
        </div>

        {/* Right Side: Editorial Note & Vertical SODAM Title */}
        <div className="lg:col-span-5 lg:pl-4 flex flex-col justify-between h-full space-y-6">
          
          {/* Vertical Large branding word as artistic watermarked graphic */}
          <div className="flex justify-between items-start">
            <div className="text-[9px] uppercase font-sans tracking-widest text-neutral-400 font-bold border-l border-stone-300 pl-2">
              / REDEFINING KOREAN SENSIBILITY
            </div>
            <div className="font-display text-4xl font-extrabold tracking-[0.25em] transform rotate-90 origin-top-right text-stone-200/50 leading-none mr-[-24px] select-none pointer-events-none font-sans uppercase">
              SODAM
            </div>
          </div>

          {/* Editor's Note card block like Image 5 */}
          <div className="bg-[#fcfbf9]/95 border-l-3 border-stone-800 p-5 shadow-2xs relative">
            <div className="absolute -top-3 left-4 bg-[#fdfaf5] border border-stone-200 px-2 py-0.5 text-[8px] font-sans tracking-widest uppercase text-stone-500 font-bold">
              KOREAN ESSENCE
            </div>
            <div className="space-y-3 pt-1">
              <p className="font-serif text-[11px] leading-relaxed text-stone-800 leading-6 text-justify">
                "전통은 오래된 박물이 아니라, 단지 아직 새로이 해독되지 못한 미래다." 소담은 한주의 맑은 청주처럼 한국의 전통 직조, 고유의 식물 원료, 그리고 동양의 순환 의식(오행)을 현대적인 비주얼 언어로 풀어낸 정교한 감각 제안입니다.
              </p>
              <div className="border-t border-stone-100 my-2"></div>
              <p className="font-serif text-[10px] leading-relaxed text-stone-500 text-justify leading-5">
                우리는 박제된 유물에 향을 피우며 참배하는 대신, 과거의 유산에 세련된 현대 패션·뷰티의 전류를 흘려 아름다움과 지혜의 극치를 이 시대의 감각으로 호흡합니다.
              </p>
            </div>
          </div>

          {/* Bottom details block */}
          <div className="pt-2 text-[10px] text-stone-500 leading-relaxed font-sans space-y-1.5 border-t border-stone-200/60">
            <div className="flex items-center space-x-2">
              <span className="w-1 h-3 bg-neutral-950"></span>
              <p className="font-serif italic text-neutral-800 font-semibold">잡지의 여백, 한지의 서정성, 비대칭 배치</p>
            </div>
            <p className="leading-relaxed">정형화된 웹 컴포넌트 구조를 파괴하고 백색 도판 위의 잉크 주입처럼 가독성과 격조의 깊은 조화를 시도합니다.</p>
          </div>

        </div>
      </div>

      {/* Pages indicator / Next anchor */}
      <div className="flex justify-between items-center text-[10px] tracking-[0.2em] text-stone-400 border-t border-stone-100 pt-3 z-10 w-full">
        <span>PLATE 01 / 06</span>
        <button 
          onClick={onNext}
          className="hover:text-neutral-900 transition-colors cursor-pointer group flex items-center space-x-1 font-bold text-[9px]"
        >
          <span>PLATE 02: 전하고자 하는 메시지 (MESSAGE)</span>
          <span className="transform group-hover:translate-x-1 transition-transform inline-block">→</span>
        </button>
      </div>
    </div>
  );
}
