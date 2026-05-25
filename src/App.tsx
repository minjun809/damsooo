import { useState, useEffect } from "react";
import { BookOpen, Volume2, VolumeX, LayoutGrid, Sliders, ChevronLeft, ChevronRight, Eye, RefreshCw, ZoomIn, ZoomOut, QrCode } from "lucide-react";

// Import custom pages
import PageCover from "./components/PageCover";
import PageEditorsNote from "./components/PageEditorsNote";
import PageBeauty from "./components/PageBeauty";
import PageFashion from "./components/PageFashion";
import PageOhaeng from "./components/PageOhaeng";
import PageClosing from "./components/PageClosing";

// Import Custom QR Widget
import NaverQrWidget from "./components/NaverQrWidget";

// Import sound synth
import { startAmbientAudio, stopAmbientAudio } from "./audio";

type ReadMode = "single" | "double" | "grid" | "vertical";

export default function App() {
  const [currentMode, setCurrentMode] = useState<ReadMode>("single");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [isAudioOn, setIsAudioOn] = useState<boolean>(false);
  const [zoomLevel, setZoomLevel] = useState<number>(100); // % scale
  const [hasGridBackdrop, setHasGridBackdrop] = useState<boolean>(true);
  const [isQrOpen, setIsQrOpen] = useState<boolean>(false);

  // Manage Sound Synth based on state
  useEffect(() => {
    if (isAudioOn) {
      startAmbientAudio();
    } else {
      stopAmbientAudio();
    }
    return () => {
      stopAmbientAudio();
    };
  }, [isAudioOn]);

  const totalPages = 6;

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const handleGoToPage = (pageNum: number) => {
    setCurrentPage(pageNum);
    setCurrentMode("single"); // automatically switch to focus
  };

  // Render correct page element
  const renderPage = (pageNum: number, onNextOverride?: () => void, onBackOverride?: () => void) => {
    const nextFn = onNextOverride || handleNextPage;
    const backFn = onBackOverride || handlePrevPage;

    switch (pageNum) {
      case 1:
        return <PageCover onNext={nextFn} />;
      case 2:
        return <PageEditorsNote onBack={backFn} onNext={nextFn} />;
      case 3:
        return <PageBeauty onBack={backFn} onNext={nextFn} />;
      case 4:
        return <PageFashion onBack={backFn} onNext={nextFn} />;
      case 5:
        return <PageOhaeng onBack={backFn} onNext={nextFn} />;
      case 6:
        return <PageClosing onBack={backFn} onHome={() => handleGoToPage(1)} />;
      default:
        return <PageCover onNext={nextFn} />;
    }
  };

  return (
    <div className={`min-h-screen flex flex-col justify-between ${hasGridBackdrop ? "custom-grid-bg" : "bg-stone-50"}`}>
      
      {/* 1. Global Luxury Control Header */}
      <header className="sticky top-0 z-50 bg-[#fdfbf7]/90 backdrop-blur-md border-b border-stone-200/80 px-4 py-3 lg:px-8 shadow-xs flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        
        {/* Brand Logo & Meta */}
        <div className="flex items-center space-x-3 select-none">
          <div className="bg-neutral-900 text-stone-100 font-display font-black text-xs px-2 py-1 tracking-widest rounded-xs">
            소담
          </div>
          <div>
            <h1 className="font-display text-sm font-black tracking-widest text-[#1a1a1a]">
              SODAM <span className="font-serif font-medium text-xs text-stone-500">소담</span>
            </h1>
            <p className="text-[9px] font-mono tracking-wider text-stone-400 uppercase">
              2026 Web companion outlet
            </p>
          </div>
        </div>

        {/* Curation Display Controls (Center) */}
        <div className="flex items-center bg-[#f5f2eb] p-1 border border-stone-200/90 rounded-sm overflow-x-auto scrollbar-none">
          
          <button
            onClick={() => setCurrentMode("single")}
            aria-label="View single page"
            title="Read portrait sheets one-by-one"
            className={`flex items-center space-x-1.5 px-3 py-1 text-[11px] font-medium transition-all ${
              currentMode === "single"
                ? "bg-white text-stone-950 font-bold shadow-2xs"
                : "text-stone-500 hover:text-stone-900"
            }`}
          >
            <BookOpen size={13} />
            <span>판형 집중 뷰</span>
          </button>

          <button
            onClick={() => setCurrentMode("double")}
            aria-label="View side-by-side spread"
            title="Double page catalog layout"
            className={`flex items-center space-x-1.5 px-3 py-1 text-[11px] font-medium transition-all ${
              currentMode === "double"
                ? "bg-white text-stone-950 font-bold shadow-2xs"
                : "text-stone-500 hover:text-stone-900"
            }`}
          >
            <Sliders size={13} />
            <span>더블 스플레드</span>
          </button>

          <button
            onClick={() => setCurrentMode("grid")}
            aria-label="View page matrix"
            title="Overview of all portrait layouts, exactly like reference images"
            className={`flex items-center space-x-1.5 px-3 py-1 text-[11px] font-medium transition-all ${
              currentMode === "grid"
                ? "bg-white text-stone-950 font-bold shadow-2xs"
                : "text-stone-500 hover:text-stone-900"
            }`}
          >
            <LayoutGrid size={13} />
            <span>도판 전체 스택</span>
          </button>

          <button
            onClick={() => setCurrentMode("vertical")}
            aria-label="View scrolling long design"
            title="Continuous scroll experience"
            className={`flex items-center space-x-1.5 px-3 py-1 text-[11px] font-medium transition-all ${
              currentMode === "vertical"
                ? "bg-white text-stone-950 font-bold shadow-2xs"
                : "text-stone-500 hover:text-stone-900"
            }`}
          >
            <Eye size={13} />
            <span>종스크롤 보기</span>
          </button>
        </div>

        {/* Ambient Tone & Accessibility Controls (Right) */}
        <div className="flex items-center justify-between md:justify-end gap-3 self-stretch md:self-auto">
          
          {/* Naver QR Link Button */}
          <button
            onClick={() => setIsQrOpen(!isQrOpen)}
            className={`flex items-center space-x-1.5 px-3 py-1 text-[11px] border rounded-xs transition-colors cursor-pointer ${
              isQrOpen
                ? "bg-[#c84b31] text-white border-[#a23922] font-bold shadow-2xs"
                : "bg-white text-stone-500 border-stone-200 hover:text-stone-900 hover:border-stone-400"
            }`}
            title="네이버 QR 연결 포털 열기"
          >
            <QrCode size={13} className={isQrOpen ? "animate-pulse" : ""} />
            <span>네이버 QR 연결</span>
          </button>

          {/* Tone switch */}
          <button
            onClick={() => setIsAudioOn(!isAudioOn)}
            className={`flex items-center space-x-1.5 px-3 py-1 text-[11px] border rounded-xs transition-colors cursor-pointer ${
              isAudioOn
                ? "bg-amber-50/70 text-amber-900 border-amber-300 font-bold"
                : "bg-white text-stone-500 border-stone-200 hover:text-stone-900"
            }`}
            title="Toggle peaceful traditional tea-museum chord generator"
          >
            {isAudioOn ? <Volume2 size={13} className="animate-pulse" /> : <VolumeX size={13} />}
            <span className="hidden sm:inline">명상 찻집 음원: {isAudioOn ? "ON" : "OFF"}</span>
            <span className="sm:hidden">{isAudioOn ? "음원 켬" : "음원 끔"}</span>
          </button>

          {/* Scale Adjusters for focus panels */}
          <div className="hidden lg:flex items-center bg-stone-100 rounded-xs overflow-hidden border border-stone-200">
            <button 
              onClick={() => setZoomLevel((z) => Math.max(70, z - 10))}
              className="p-1 px-2 text-stone-500 hover:bg-stone-200 text-xs cursor-pointer"
              title="Scale down"
            >
              <ZoomOut size={12} />
            </button>
            <span className="text-[10px] px-1 font-mono text-stone-600 font-bold select-none">{zoomLevel}%</span>
            <button 
              onClick={() => setZoomLevel((z) => Math.min(130, z + 10))}
              className="p-1 px-2 text-stone-500 hover:bg-stone-200 text-xs cursor-pointer"
              title="Scale up"
            >
              <ZoomIn size={12} />
            </button>
          </div>

          {/* Toggle Drafting Grid Lines */}
          <button
            onClick={() => setHasGridBackdrop(!hasGridBackdrop)}
            className="p-1.5 border border-stone-200 bg-white hover:bg-stone-50 text-stone-500 rounded-xs flex items-center justify-center cursor-pointer"
            title="Toggle design grid lines"
          >
            <RefreshCw size={13} className={hasGridBackdrop ? "text-stone-500 font-bold" : "text-stone-300"} />
          </button>
        </div>

      </header>

      {/* 2. Primary Layout Render Chamber */}
      <main className="flex-1 py-6 px-4 lg:py-10 max-w-7xl mx-auto w-full flex flex-col justify-center items-center">
        
        {/* VIEW 1: SINGLE SHEET PORTRAIT READER */}
        {currentMode === "single" && (
          <div className="w-full flex flex-col items-center space-y-4">
            
            {/* Nav anchors at the side layout */}
            <div className="w-full flex justify-between items-center max-w-[620px] lg:max-w-[780px] text-xs text-stone-400 select-none">
              <span>FOLDER INTERPRETATION SPREAD</span>
              <span className="font-mono text-[10px] bg-stone-200/50 px-2 py-0.5 rounded-sm text-stone-600 font-bold">
                PAGE {currentPage} / {totalPages}
              </span>
            </div>

            <div 
              style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: "top center" }}
              className="w-full max-w-[620px] lg:max-w-[780px] transition-all duration-300 ease-out"
            >
              {renderPage(currentPage)}
            </div>

            {/* Pagination Floating Controller */}
            <div className="flex items-center space-x-4 bg-white/95 backdrop-blur-md px-6 py-2 border border-stone-200/90 shadow-md rounded-full mt-4 select-none">
              <button
                onClick={handlePrevPage}
                disabled={currentPage === 1}
                className={`p-2 rounded-full cursor-pointer transition-colors ${
                  currentPage === 1 ? "text-stone-300 bg-stone-50" : "text-stone-800 hover:bg-stone-100"
                }`}
              >
                <ChevronLeft size={18} />
              </button>
              
              <div className="flex items-center space-x-1.5 font-mono text-xs font-bold text-stone-700">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((el) => (
                  <button
                    key={el}
                    onClick={() => setCurrentPage(el)}
                    className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                      currentPage === el
                        ? "bg-neutral-900 text-stone-100"
                        : "text-stone-400 hover:text-stone-800"
                    }`}
                  >
                    {el}
                  </button>
                ))}
              </div>

              <button
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
                className={`p-2 rounded-full cursor-pointer transition-colors ${
                  currentPage === totalPages ? "text-stone-300 bg-stone-50" : "text-stone-800 hover:bg-stone-100"
                }`}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        )}

        {/* VIEW 2: DOUBLE-PAGE SPREAD CATALOG LAYOUT */}
        {currentMode === "double" && (
          <div className="w-full max-w-7xl flex flex-col items-center space-y-6">
            
            <div className="w-full flex justify-between items-center text-xs text-stone-400 select-none border-b border-stone-200 pb-2">
              <span>DOUBLE-PAGE CATALOG READ SPREAD</span>
              <span className="font-mono text-[10px] bg-stone-200/60 px-2 py-0.5 text-stone-700 font-bold">
                {currentPage === 1 ? "COVER SPREAD" : `PAGES ${Math.floor((currentPage / 2) * 2)} - ${Math.min(totalPages, Math.floor((currentPage / 2) * 2) + 1)}`}
              </span>
            </div>

            {/* Display Spreads side-by-side */}
            <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              {currentPage === 1 ? (
                <>
                  {renderPage(1, () => setCurrentPage(2))}
                  {/* Decorative side editorial details just to balance the cover layout */}
                  <div className="paper-sheet p-8 lg:p-12 flex flex-col justify-between overflow-hidden relative border border-dashed border-stone-300 bg-[#fdfaf5]/70 select-none">
                    <div className="absolute top-0 right-0 p-4 border-l border-b border-stone-200 text-stone-300 font-display text-[8px] tracking-widest uppercase">
                      SODAM SYSTEM
                    </div>
                    
                    <div className="my-auto space-y-8 max-w-md mx-auto py-10">
                      <div className="text-center space-y-2">
                        <span className="text-[10px] font-mono tracking-widest text-[#999] block">INDEX GUIDE REGISTER</span>
                        <h3 className="text-2xl font-serif text-neutral-800 font-extrabold tracking-tight">차례와 이야기의 흐름</h3>
                      </div>
                      
                      <div className="space-y-4 font-sans text-xs text-stone-600">
                        <div className="flex justify-between items-center border-b border-stone-200 pb-1">
                          <span className="font-bold text-stone-800">01 / MESSAGE & EDITORIAL</span>
                          <span className="font-mono text-stone-400">PLATE 02</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-stone-200 pb-1">
                          <span className="font-bold text-stone-800">02 / WELLNESS & BEAUTY</span>
                          <span className="font-mono text-stone-400">PLATE 03</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-stone-200 pb-1">
                          <span className="font-bold text-stone-800">03 / FASHION INNOVATION</span>
                          <span className="font-mono text-stone-400">PLATE 04</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-stone-200 pb-1">
                          <span className="font-bold text-stone-800">04 / OHAENG COSMIC SYSTEM</span>
                          <span className="font-mono text-stone-400">PLATE 05</span>
                        </div>
                        <div className="flex justify-between items-center pb-1">
                          <span className="font-bold text-stone-800">05 / CLOSING POSTSCRIPT</span>
                          <span className="font-mono text-stone-400">PLATE 06</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-center text-[10px] text-stone-400">
                      정적인 인쇄 매체의 영속성 위에 모던 리액트의 인터랙티비티를 정갈하게 수혈합니다.
                    </div>
                  </div>
                </>
              ) : (
                <>
                  {/* Pair current even elements */}
                  {renderPage(Math.floor(currentPage / 2) * 2, () => {
                    const nextSpread = (Math.floor(currentPage / 2) * 2) + 2;
                    if (nextSpread <= totalPages) setCurrentPage(nextSpread);
                  }, () => {
                    const prevSpread = (Math.floor(currentPage / 2) * 2) - 2;
                    if (prevSpread >= 1) setCurrentPage(prevSpread);
                  })}
                  
                  {Math.floor(currentPage / 2) * 2 + 1 <= totalPages ? (
                    renderPage(Math.floor(currentPage / 2) * 2 + 1, () => {
                      const nextSpread = (Math.floor(currentPage / 2) * 2) + 2;
                      if (nextSpread <= totalPages) setCurrentPage(nextSpread);
                    }, () => {
                      const prevSpread = (Math.floor(currentPage / 2) * 2) - 2;
                      if (prevSpread >= 1) setCurrentPage(prevSpread);
                    })
                  ) : (
                    <div className="paper-sheet flex items-center justify-center p-12 bg-stone-100/50 text-stone-400 border border-dashed border-stone-300">
                      <span className="font-mono text-xs uppercase tracking-widest">END OF SODAM WEB EDITION</span>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Quick Slices Navigation */}
            <div className="flex items-center space-x-2 py-2 select-none">
              <button 
                onClick={() => setCurrentPage(1)}
                className={`px-3 py-1 font-mono text-[10px] font-bold border transition-colors cursor-pointer ${
                  currentPage === 1 ? "bg-stone-900 text-stone-100 border-stone-900" : "bg-white text-stone-500 hover:text-stone-900 border-stone-200"
                }`}
              >
                COVER
              </button>
              <button 
                onClick={() => setCurrentPage(2)}
                className={`px-3 py-1 font-mono text-[10px] font-bold border transition-colors cursor-pointer ${
                  currentPage >= 2 && currentPage <= 3 ? "bg-stone-900 text-stone-100 border-stone-900" : "bg-white text-stone-500 hover:text-stone-900 border-stone-200"
                }`}
              >
                PAGES 2-3
              </button>
              <button 
                onClick={() => setCurrentPage(4)}
                className={`px-3 py-1 font-mono text-[10px] font-bold border transition-colors cursor-pointer ${
                  currentPage >= 4 && currentPage <= 5 ? "bg-stone-900 text-stone-100 border-stone-900" : "bg-white text-stone-500 hover:text-stone-900 border-stone-200"
                }`}
              >
                PAGES 4-5
              </button>
              <button 
                onClick={() => setCurrentPage(6)}
                className={`px-3 py-1 font-mono text-[10px] font-bold border transition-colors cursor-pointer ${
                  currentPage === 6 ? "bg-stone-900 text-stone-100 border-stone-900" : "bg-white text-stone-500 hover:text-stone-900 border-stone-200"
                }`}
              >
                PAGE 6
              </button>
            </div>
          </div>
        )}

        {/* VIEW 3: GRAPHIC PRINT GALLERY/DECK OF PORTRAIT CARDS */}
        {currentMode === "grid" && (
          <div className="w-full space-y-8 text-center select-none">
            
            <div className="max-w-xl mx-auto space-y-2 border-b border-stone-200 pb-4">
              <span className="text-[10px] font-mono tracking-[0.2em] text-neutral-400 block uppercase">
                2026 GENERAL LAYOUT REVIEW / PAGE INVOICES
              </span>
              <h2 className="text-2xl font-sans font-black tracking-tight text-neutral-900">
                인쇄 매거진 도판 모아보기
              </h2>
              <p className="text-xs text-stone-500">
                마지막에 전달해주신 인쇄 파일 레이아웃 수치 그대로 번역한 7개의 단일 도판입니다. 각 도판을 선택 해상도로 크게 읽으시려면 클릭하십시오.
              </p>
            </div>

            {/* Grid display perfectly matching Image 7 structure */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-1 text-left">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((el) => (
                <div
                  key={el}
                  onClick={() => handleGoToPage(el)}
                  className="paper-sheet cursor-pointer group hover:scale-[1.02] transition-all hover:shadow-lg relative border border-stone-200 bg-[#fdfbf7] p-4 flex flex-col justify-between"
                  style={{ minHeight: "420px" }}
                >
                  {/* Index Indicator at bottom-right */}
                  <div className="absolute top-2 right-2 bg-stone-900 text-stone-100 font-mono text-[9px] px-1.5 py-0.5 rounded-xs font-bold">
                    PLATE 0{el}
                  </div>

                  {/* Scaled-down preview representation inside the tiny card */}
                  <div className="flex-1 overflow-hidden pointer-events-none origin-top transition-transform duration-500 scale-[0.9] mt-3 transform group-hover:scale-[0.94]">
                    {renderPage(el)}
                  </div>
                  
                  {/* Label strip */}
                  <div className="border-t border-stone-100 pt-2 mt-2 flex justify-between items-center text-[10px] tracking-wider text-stone-400 font-bold uppercase">
                    <span>PLATE 0{el}</span>
                    <span className="text-stone-800 font-sans font-extrabold group-hover:underline">선택하여 읽기</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIEW 4: CONTINUOUS EDITORIAL LONG SCROLL */}
        {currentMode === "vertical" && (
          <div className="w-full max-w-[840px] flex flex-col space-y-12">
            
            <div className="text-center space-y-2 py-6 border-b border-stone-200/80">
              <span className="text-[10px] font-mono tracking-[0.25em] text-neutral-400 block uppercase">
                CONTINUOUS SCROLL COMPANION EDITION
              </span>
              <h2 className="text-3xl font-serif font-black tracking-tight text-stone-950">
                에디토리얼 종스크롤 본문
              </h2>
              <p className="text-xs text-stone-500 font-serif max-w-lg mx-auto leading-relaxed">
                각 도판 번호(Plate 01 ~ PLATE 07)를 하나의 지면 흐름으로 나열하여, 끊김 없이 깊게 명독하는 스크롤형 풀 레이아웃입니다.
              </p>
            </div>

            {/* Render all pages with separating beautiful margins */}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((el) => (
              <div key={el} id={`scroll-section-${el}`} className="relative group p-1 bg-stone-150 rounded-sm">
                
                {/* Visual marker board */}
                <div className="absolute -top-4 -left-4 z-10 bg-neutral-900 text-stone-50 font-mono text-[9px] px-2.5 py-1 tracking-widest font-black uppercase shadow-xs">
                  PLATE 0{el} / SECTION 0{el}
                </div>

                <div className="transition-all duration-300">
                  {renderPage(el)}
                </div>
              </div>
            ))}
          </div>
        )}

      </main>

      {/* 3. Global Elegant Legal Footer */}
      <footer className="bg-[#1c1c1a] text-stone-400 font-sans border-t border-stone-800 py-8 px-6 lg:px-12 mt-12 select-none select-text">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          
          <div className="space-y-2">
            <h5 className="font-display font-black text-xs text-stone-200 tracking-wider">
              SODAM (소담) · WEB JOURNAL EDITORIAL COMPANION
            </h5>
            <p className="text-[10px] text-stone-500 max-w-md leading-relaxed text-justify">
              본 저작물의 텍스트, 비주얼 구상은 댐소 아틀리에 및 소담 매거진의 소유이며, 2026 에디션은 종이 매체와 웹 매체 간의 감각적인 공명을 이룩하기 위해 맞춤 빌드되었습니다.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 font-mono text-[9px] uppercase text-stone-500">
            <div>
              <span className="text-stone-300 block font-bold">ADDRESS</span>
              <span>Seoul, Republic of Korea</span>
            </div>
            <div>
              <span className="text-stone-300 block font-bold">TYPE SYSTEM</span>
              <span>Noto Serif KR & Cinzel</span>
            </div>
            <div>
              <span className="text-stone-300 block font-bold">PLATFORM DEV</span>
              <span>AI STUDIO AGENT CODE BUILD</span>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto border-t border-stone-800/80 mt-6 pt-4 flex flex-col sm:flex-row justify-between items-center text-[9px] text-stone-600 font-mono gap-2">
          <span>© 2026 TEAM DAMSO. ALL DIRECTIVES RESERVED.</span>
          <span>CURATED BY AI EMULATION AGENT</span>
        </div>
      </footer>

      {/* Naver QR Code Portal Modal Overlay */}
      {isQrOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-stone-950/40 backdrop-blur-xs p-4 overflow-y-auto animate-in fade-in duration-200">
          <div className="absolute inset-0 cursor-pointer" onClick={() => setIsQrOpen(false)}></div>
          <div className="relative z-10 w-full max-w-md transform animate-in fade-in speed-75">
            <NaverQrWidget onClose={() => setIsQrOpen(false)} />
          </div>
        </div>
      )}

    </div>
  );
}
