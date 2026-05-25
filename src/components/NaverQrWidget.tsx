import { useState } from "react";
import { QrCode, ExternalLink, Copy, Check, Info, RefreshCw, Globe } from "lucide-react";

interface NaverQrWidgetProps {
  onClose?: () => void;
}

export default function NaverQrWidget({ onClose }: NaverQrWidgetProps) {
  const [naverUrl, setNaverUrl] = useState<string>("https://www.naver.com");
  const [copied, setCopied] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<"home" | "news" | "traditional" | "custom">("home");

  const PRESETS = {
    home: "https://www.naver.com",
    news: "https://news.naver.com",
    traditional: "https://search.naver.com/search.naver?query=한국+전통+문화",
  };

  const handleSelectPreset = (key: "home" | "news" | "traditional") => {
    setActiveTab(key);
    setNaverUrl(PRESETS[key]);
  };

  const setCustomUrl = (url: string) => {
    setActiveTab("custom");
    setNaverUrl(url);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(naverUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Modern high-contrast QR generation URL using secure public QR APIs
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&color=1a1a1a&bgcolor=fcfbf9&data=${encodeURIComponent(
    naverUrl
  )}`;

  return (
    <div
      id="naver-qr-widget-container"
      className="bg-[#fdfbf7] p-6 border-double border-4 border-stone-300 w-full max-w-md mx-auto relative select-none select-text shadow-xl rounded-xs"
    >
      {/* Vermilion Decorative Seal (낙관) in top right */}
      <div className="absolute top-5 right-5 flex flex-col items-center justify-center bg-[#c84b31] text-[#faf6f0] font-sans font-black text-[9px] w-8 h-8 leading-none p-1 border border-[#a23922] shadow-xs select-none rounded-[1px] transform rotate-3">
        <div className="font-serif tracking-tighter">소담</div>
        <div className="text-[5px] scale-75 opacity-80 uppercase">Naver</div>
      </div>

      {/* Header */}
      <div className="space-y-1 pb-4 border-b border-stone-200">
        <span className="text-[9px] font-mono tracking-[0.25em] text-[#c84b31] block uppercase font-bold">
          NAVER LINK PORTAL · QR CODE
        </span>
        <h3 className="text-xl font-serif font-black tracking-tight text-neutral-900 flex items-center gap-2">
          <QrCode size={20} className="text-stone-850" />
          네이버 QR 연결 도구
        </h3>
        <p className="text-[11px] text-stone-500 font-sans leading-relaxed">
          모바일 기기로 아래 QR 코드를 스캔하여 네이버의 다양한 서비스 및 전통 연구 검색 영역으로 즉시 이동하십시오.
        </p>
      </div>

      {/* Main QR Code Canvas Frame */}
      <div className="my-6 flex flex-col items-center justify-center bg-[#fcfbf9] border border-stone-200 p-6 relative rounded-sm shadow-2xs">
        {/* Fine corners decoration */}
        <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-stone-400"></div>
        <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-stone-400"></div>
        <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-stone-400"></div>
        <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-stone-400"></div>

        {/* QR Code Graphic Frame */}
        <div className="bg-[#faf8f4] p-3 border border-stone-300/60 rounded-sm relative group overflow-hidden">
          <img
            src={qrCodeUrl}
            alt="Naver Link QR Code"
            className="w-[180px] h-[180px] object-cover mix-blend-multiply transition-all duration-300 group-hover:scale-102"
            referrerPolicy="no-referrer"
          />
          {/* Subtle loading indicator backing */}
          <div className="absolute inset-0 bg-stone-100/5 opacity-0 group-hover:opacity-10 transition-opacity flex items-center justify-center cursor-pointer">
            <RefreshCw size={24} className="text-stone-700 animate-spin" />
          </div>
        </div>

        {/* Encoded URL Display Field */}
        <div className="mt-4 w-full bg-stone-100/80 border border-stone-200 p-2 flex items-center justify-between text-[11px] font-mono rounded-[2px]">
          <span className="text-stone-600 truncate pl-1 pr-3 select-all max-w-[240px]" title={naverUrl}>
            {naverUrl}
          </span>
          <div className="flex items-center space-x-1 shrink-0">
            <button
              onClick={handleCopy}
              className="p-1 hover:bg-stone-200/50 rounded-xs text-stone-500 hover:text-stone-800 transition-colors cursor-pointer"
              title="링크 주소 복사"
            >
              {copied ? <Check size={12} className="text-emerald-600 font-bold" /> : <Copy size={12} />}
            </button>
            <a
              href={naverUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1 hover:bg-stone-200/50 rounded-xs text-stone-500 hover:text-stone-800 transition-colors flex items-center justify-center"
              title="네이버로 즉し 이동"
            >
              <ExternalLink size={12} />
            </a>
          </div>
        </div>
      </div>

      {/* Tabs and Quick Selectors */}
      <div className="space-y-3">
        <label className="text-[10px] font-mono tracking-widest text-stone-400 font-bold uppercase block">
          NAVER DESTINATION SETTINGS
        </label>
        
        {/* Presets Grid */}
        <div className="grid grid-cols-3 gap-1.5 text-center font-sans">
          <button
            onClick={() => handleSelectPreset("home")}
            className={`py-2 px-1 text-[11px] border rounded-xs font-semibold cursor-pointer transition-all ${
              activeTab === "home"
                ? "bg-neutral-900 text-[#faf6f0] border-neutral-950 font-bold shadow-3xs"
                : "bg-white text-stone-600 border-stone-200 hover:border-stone-400 hover:bg-stone-50"
            }`}
          >
            NAVER 홈
          </button>
          <button
            onClick={() => handleSelectPreset("news")}
            className={`py-2 px-1 text-[11px] border rounded-xs font-semibold cursor-pointer transition-all ${
              activeTab === "news"
                ? "bg-neutral-900 text-[#faf6f0] border-neutral-950 font-bold shadow-3xs"
                : "bg-white text-stone-600 border-stone-200 hover:border-stone-400 hover:bg-stone-50"
            }`}
          >
            네이버 뉴스
          </button>
          <button
            onClick={() => handleSelectPreset("traditional")}
            className={`py-2 px-1 text-[10px] border rounded-xs font-semibold cursor-pointer transition-all leading-tight flex flex-col justify-center items-center ${
              activeTab === "traditional"
                ? "bg-neutral-900 text-[#faf6f0] border-neutral-950 font-bold shadow-3xs"
                : "bg-white text-stone-600 border-stone-200 hover:border-stone-400 hover:bg-stone-50"
            }`}
          >
            전통 문화 검색
          </button>
        </div>

        {/* Custom input panel */}
        <div className="space-y-1 pt-1.5">
          <div className="flex items-center justify-between text-[10px]">
            <span className="font-sans text-stone-500 font-bold">네이버 URL 직접 입력</span>
            {activeTab === "custom" && (
              <span className="text-[9px] font-mono text-stone-400 uppercase font-bold tracking-wider">
                Custom Activated
              </span>
            )}
          </div>
          <div className="flex gap-1.5">
            <div className="relative flex-1">
              <span className="absolute left-2.5 top-2.5 text-stone-400">
                <Globe size={12} />
              </span>
              <input
                type="text"
                value={naverUrl}
                onChange={(e) => setCustomUrl(e.target.value)}
                placeholder="https://www.naver.com"
                className="w-full pl-7 pr-3 py-1.5 border border-stone-250 bg-white font-mono text-xs rounded-xs text-stone-850 focus:outline-none focus:border-stone-500 placeholder-stone-300"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Spec sheet info block matches Image 7 specifications layout */}
      <div className="mt-5 p-3.5 bg-[#f5f2eb]/60 border border-stone-200 rounded-xs space-y-2">
        <div className="flex items-start gap-2">
          <Info size={13} className="text-[#c84b31] mt-0.5 shrink-0" />
          <div className="space-y-1">
            <h4 className="text-[10px] font-sans font-extrabold text-[#111] uppercase tracking-wider">
              동적 QR코드 리디렉션 원리
            </h4>
            <p className="text-[10px] font-serif leading-relaxed text-stone-600 text-justify">
              본 도구의 QR 코드는 모바일 환경에서 카메라나 네이버 렌즈 등으로 조회시 실시간 인코딩 데이터가 전달됩니다. 다른 주소를 입력하면 QR 코드가 비동기로 재생성됩니다.
            </p>
          </div>
        </div>
      </div>

      {onClose && (
        <button
          onClick={onClose}
          className="mt-5 w-full bg-stone-850 hover:bg-neutral-950 text-[#faf6f0] font-sans text-xs font-bold py-2 px-4 transition-colors tracking-widest cursor-pointer rounded-xs"
        >
          저장 및 포털 창 닫기
        </button>
      )}
    </div>
  );
}
