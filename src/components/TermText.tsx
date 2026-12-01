import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { BookOpen, ExternalLink, Lightbulb, Sparkles, X } from 'lucide-react';
import { GLOSSARY_TERMS, GlossaryTerm } from '../data/glossary';

// 긴 용어부터 매칭되도록 정규식 한 번만 컴파일 (예: '교류 회로'가 '교류'보다 먼저 매칭됨)
const { termRegex, termLookup } = (() => {
  const lookup = new Map<string, GlossaryTerm>();
  const allTokens: string[] = [];

  GLOSSARY_TERMS.forEach((item) => {
    const candidates = [item.term, ...(item.aliases ?? [])];
    candidates.forEach((tok) => {
      if (!lookup.has(tok)) {
        lookup.set(tok, item);
        allTokens.push(tok);
      }
    });
  });

  allTokens.sort((a, b) => b.length - a.length);
  const escaped = allTokens.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  // 앞글자가 한글/영문/숫자인 단어 중간("반대입니다"의 "대입", "높이도"의 "이도" 등)은 오매칭되지 않도록 경계 체크
  return {
    termRegex: new RegExp(`(?<![가-힣A-Za-z0-9])(${escaped.join('|')})`, 'g'),
    termLookup: lookup,
  };
})();

interface TermTextProps {
  text: string;
  className?: string;
}

// 본문 텍스트 속 전기 전문용어를 자동 감지해 위키 스타일 클릭 툴팁으로 띄워주는 컴포넌트
export const TermText: React.FC<TermTextProps> = ({ text, className = '' }) => {
  const [activeTerm, setActiveTerm] = useState<GlossaryTerm | null>(null);
  const [anchorRect, setAnchorRect] = useState<{ top: number; left: number } | null>(null);
  const popupRef = useRef<HTMLDivElement | null>(null);

  const segments = useMemo(() => {
    if (!text) return [];
    const parts = text.split(termRegex);
    return parts.map((part, idx) => ({
      key: `${idx}-${part}`,
      text: part,
      entry: termLookup.get(part) ?? null,
    }));
  }, [text]);

  useEffect(() => {
    if (!activeTerm) return;
    const handleOutside = (e: MouseEvent) => {
      if (popupRef.current && !popupRef.current.contains(e.target as Node)) {
        setActiveTerm(null);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveTerm(null);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [activeTerm]);

  const handleOpenTerm = (e: React.MouseEvent<HTMLButtonElement>, entry: GlossaryTerm) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    const viewportW = window.innerWidth;
    const popupW = Math.min(350, viewportW - 24);
    const desiredLeft = Math.min(
      Math.max(12, rect.left + rect.width / 2 - popupW / 2),
      viewportW - popupW - 12
    );
    const showAbove = rect.bottom + 250 > window.innerHeight && rect.top > 240;
    const desiredTop = showAbove ? Math.max(12, rect.top - 235) : rect.bottom + 8;

    setAnchorRect({ top: desiredTop, left: desiredLeft });
    setActiveTerm(entry);
  };

  return (
    <>
      <span className={className}>
        {segments.map((seg) =>
          seg.entry ? (
            <button
              key={seg.key}
              type="button"
              onClick={(e) => handleOpenTerm(e, seg.entry!)}
              title={`클릭해서 '${seg.entry.term}' 쉬운 뜻 보기`}
              className="inline p-0 m-0 bg-transparent border-0 border-b-2 border-dotted border-amber-500/80 hover:bg-amber-100/80 hover:text-slate-950 font-inherit text-inherit rounded-xs transition cursor-help align-baseline"
            >
              {seg.text}
            </button>
          ) : (
            <React.Fragment key={seg.key}>{seg.text}</React.Fragment>
          )
        )}
      </span>

      {/* 위키 스타일 플로팅 툴팁 팝오버 (Portal로 document.body에 직접 렌더링해 overflow-hidden·transform 잘림 완전 방지) */}
      {activeTerm &&
        anchorRect &&
        createPortal(
          <div
            ref={popupRef}
            style={{ top: anchorRect.top, left: anchorRect.left }}
            className="fixed z-[9999] w-[min(350px,calc(100vw-24px))] rounded-2xl bg-[#0b192c] text-white border border-amber-400/50 shadow-2xl p-4 space-y-3 animate-rise text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex flex-wrap items-center gap-1.5 mb-1">
                  <span className="text-[10px] font-mono-tech font-bold px-2 py-0.5 rounded bg-amber-500 text-slate-950">
                    노베이스 용어 위키
                  </span>
                  <span className="text-[10px] font-mono-tech px-2 py-0.5 rounded bg-white/10 text-teal-300">
                    {activeTerm.category}
                  </span>
                </div>
                <div className="font-display font-bold text-base text-white flex flex-wrap items-center gap-2">
                  <span>{activeTerm.term}</span>
                  {activeTerm.symbolAndUnit && (
                    <span className="font-mono-tech text-xs text-amber-300 font-semibold">
                      {activeTerm.symbolAndUnit}
                    </span>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveTerm(null)}
                className="p-1 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 cursor-pointer"
                aria-label="닫기"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-slate-100 leading-relaxed font-medium">
              {activeTerm.oneLineEasy}
            </p>

            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-amber-200 flex items-start gap-1.5 leading-relaxed">
              <Lightbulb className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-400" />
              <span>{activeTerm.analogy}</span>
            </div>

            <div className="text-[11px] text-teal-200 flex items-start gap-1.5 leading-relaxed">
              <Sparkles className="w-3.5 h-3.5 shrink-0 mt-0.5 text-teal-400" />
              <span>시험 팁: {activeTerm.examTip}</span>
            </div>

            <div className="pt-2 border-t border-white/10 flex items-center justify-between">
              <span className="text-[10px] text-slate-400 flex items-center gap-1">
                <BookOpen className="w-3 h-3" /> 점선 밑줄 용어를 누르면 바로 설명이 열립니다
              </span>
              <Link
                to={`/glossary?term=${activeTerm.id}`}
                onClick={() => setActiveTerm(null)}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-300 hover:underline shrink-0"
              >
                <span>전체 사전</span>
                <ExternalLink className="w-3 h-3" />
              </Link>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};
