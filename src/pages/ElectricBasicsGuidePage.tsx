import React from 'react';
import { ExternalLink, Zap } from 'lucide-react';

export const ElectricBasicsGuidePage: React.FC = () => {
  const guideUrl = './guides/jeongi-gico-jeongri.html';

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#0b192c] text-white px-5 py-3.5 border border-slate-800 shadow-xs">
        <div className="flex items-center gap-2 min-w-0">
          <Zap className="w-4 h-4 text-amber-400 shrink-0" />
          <div className="min-w-0">
            <h1 className="font-display font-bold text-sm sm:text-base truncate">
              전기 기초 정리 (인터랙티브 9단계 통합 가이드)
            </h1>
            <p className="text-[11px] text-slate-300 truncate">
              전압·전류·저항·전력 · 옴의 법칙 · 전기요금 · 줄의 법칙 · 교류/직류 · 패러데이/렌츠 · 발전기 · 12문항 퀴즈
            </p>
          </div>
        </div>
        <a
          href={guideUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold whitespace-nowrap shrink-0 transition"
        >
          <span>새 탭에서 크게 보기</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      <div className="rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-sm">
        <iframe
          src={guideUrl}
          title="전기 기초 정리"
          className="w-full h-[calc(100vh-9.5rem)] min-h-[680px] border-0 block"
        />
      </div>
    </div>
  );
};
