import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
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
  const [activeState, setActiveState] = useState<{ term: GlossaryTerm; seq: number } | null>(null);
  const activeTerm = activeState?.term ?? null;
  const [popupPos, setPopupPos] = useState<{
    top: number;
    left: number;
    placement: 'below' | 'above';
    ready: boolean;
  } | null>(null);
  const popupRef = useRef<HTMLDivElement | null>(null);
  const triggerElRef = useRef<HTMLButtonElement | null>(null);
  const placementRef = useRef<'below' | 'above'>('below');

  const closeTooltip = useCallback(() => {
    setActiveState(null);
    setPopupPos(null);
    triggerElRef.current = null;
  }, []);

  const segments = useMemo(() => {
    if (!text) return [];
    const parts = text.split(termRegex);
    return parts.map((part, idx) => ({
      key: `${idx}-${part}`,
      text: part,
      entry: termLookup.get(part) ?? null,
    }));
  }, [text]);

  // 트리거 버튼의 문서 기준 절대 좌표를 계산해 부모 위치와 동일하게 열리도록 배치
  // (하단에 스크롤 여유가 없거나 화면 하단에서 잘리면 자동으로 위쪽으로 전환)
  const computePosition = useCallback((redecidePlacement: boolean) => {
    const trigger = triggerElRef.current;
    const popup = popupRef.current;
    if (!trigger) return;

    const rect = trigger.getBoundingClientRect();
    const scrollX = window.scrollX;
    const scrollY = window.scrollY;
    const viewportW = window.innerWidth;
    const viewportH = window.innerHeight;
    const docHeight = Math.max(
      document.documentElement.scrollHeight,
      document.body.scrollHeight
    );

    const popupW = popup?.offsetWidth || Math.min(350, viewportW - 24);
    const popupH = popup?.offsetHeight || 240;

    const docTop = rect.top + scrollY;
    const docBottom = rect.bottom + scrollY;
    const docLeft = rect.left + scrollX;

    const desiredLeft = Math.min(
      Math.max(scrollX + 12, docLeft + rect.width / 2 - popupW / 2),
      scrollX + viewportW - popupW - 12
    );

    let placement: 'below' | 'above' = placementRef.current;
    if (redecidePlacement) {
      const clipsDocBottom = docBottom + 8 + popupH > docHeight - 12;
      const clipsViewportBottom = rect.bottom + 8 + popupH > viewportH - 12;
      const canFitAbove = docTop - 8 - popupH >= 12;
      placement = (clipsDocBottom || clipsViewportBottom) && canFitAbove ? 'above' : 'below';
      placementRef.current = placement;
    }

    let desiredTop = placement === 'above' ? docTop - popupH - 8 : docBottom + 8;
    // 위·아래 모두 여유가 부족해 문서 하단/상단을 벗어나는 경우에만 안전하게 클램핑
    if (desiredTop + popupH > docHeight - 12) {
      desiredTop = Math.max(12, docHeight - popupH - 12);
    }
    if (desiredTop < 12) {
      desiredTop = 12;
    }

    setPopupPos((prev) => {
      if (
        prev &&
        prev.ready &&
        prev.placement === placement &&
        Math.abs(prev.top - desiredTop) < 0.5 &&
        Math.abs(prev.left - desiredLeft) < 0.5
      ) {
        return prev;
      }
      return { top: desiredTop, left: desiredLeft, placement, ready: true };
    });
  }, []);

  // 팝업이 마운트되거나 다른 단어 위치로 바뀐 직후 실제 높이를 측정해 정확한 문서 좌표에 배치
  useLayoutEffect(() => {
    if (!activeState) return;
    computePosition(true);
  }, [activeState, computePosition]);

  useEffect(() => {
    if (!activeState) return;
    const handleOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        popupRef.current &&
        !popupRef.current.contains(target) &&
        (!triggerElRef.current || !triggerElRef.current.contains(target))
      ) {
        closeTooltip();
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeTooltip();
    };
    const handleResize = () => computePosition(true);
    // 내부 스크롤 컨테이너가 스크롤될 때도 부모(클릭한 용어) 위치를 그대로 따라감
    const handleScroll = (e: Event) => {
      if (e.target !== document && e.target !== window) {
        computePosition(false);
      }
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll, true);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll, true);
    };
  }, [activeState, computePosition, closeTooltip]);

  const handleOpenTerm = (e: React.MouseEvent<HTMLButtonElement>, entry: GlossaryTerm) => {
    e.stopPropagation();
    const clickedBtn = e.currentTarget;
    if (activeState && triggerElRef.current === clickedBtn) {
      closeTooltip();
      return;
    }

    triggerElRef.current = clickedBtn;
    const rect = clickedBtn.getBoundingClientRect();
    // 1프레임 깜빡임 없이 마운트 후 useLayoutEffect에서 실제 크기 기준으로 최종 보정
    setPopupPos({
      top: rect.bottom + window.scrollY + 8,
      left: rect.left + window.scrollX,
      placement: 'below',
      ready: false,
    });
    setActiveState((prev) => ({ term: entry, seq: (prev?.seq ?? 0) + 1 }));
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

      {/* 위키 스타일 플로팅 툴팁 (문서 절대 좌표 absolute + document.body 포털: 페이지 스크롤과 자연스럽게 함께 이동, 하단 잘림 자동 보정) */}
      {activeTerm &&
        popupPos &&
        createPortal(
          <div
            ref={popupRef}
            style={{
              top: popupPos.top,
              left: popupPos.left,
              visibility: popupPos.ready ? 'visible' : 'hidden',
            }}
            className="absolute z-[9999] w-[min(350px,calc(100vw-24px))] rounded-2xl bg-[#0b192c] text-white border border-amber-400/50 shadow-2xl p-4 space-y-3 animate-rise text-left"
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
                onClick={closeTooltip}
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
                onClick={closeTooltip}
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
