import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  BookA,
  Lightbulb,
  Search,
  Sparkles,
} from 'lucide-react';
import { CHOSEONG_ORDER, ChoseongGroup, GLOSSARY_TERMS } from '../data/glossary';

// 노베이스 전용 전기 전문용어 한눈에 보기 사전 (/glossary) — ㄱ ㄴ ㄷ 초성 스크롤 지원
export const GlossaryPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const highlightTermId = searchParams.get('term');

  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'전체' | '기초' | '전기이론' | '전기기기' | '전기설비'>('전체');
  const [activeChoseong, setActiveChoseong] = useState<ChoseongGroup>('ㄱ');

  const filteredTerms = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((item) => {
      if (categoryFilter !== '전체' && item.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        item.term.toLowerCase().includes(q) ||
        item.oneLineEasy.toLowerCase().includes(q) ||
        item.analogy.toLowerCase().includes(q) ||
        (item.symbolAndUnit?.toLowerCase().includes(q) ?? false) ||
        (item.aliases?.some((a) => a.toLowerCase().includes(q)) ?? false)
      );
    }).sort((a, b) => a.term.localeCompare(b.term, 'ko'));
  }, [searchQuery, categoryFilter]);

  const groupedByChoseong = useMemo(() => {
    const map = new Map<ChoseongGroup, typeof filteredTerms>();
    CHOSEONG_ORDER.forEach((ch) => {
      const list = filteredTerms.filter((item) => item.choseong === ch);
      if (list.length > 0) map.set(ch, list);
    });
    return map;
  }, [filteredTerms]);

  // 툴팁에서 특정 용어 클릭해 넘어온 경우 해당 카드로 자동 부드러운 스크롤
  useEffect(() => {
    if (!highlightTermId) return;
    const el = document.getElementById(highlightTermId);
    if (el) {
      setTimeout(() => {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 150);
    }
  }, [highlightTermId]);

  const scrollToChoseong = (ch: ChoseongGroup) => {
    setActiveChoseong(ch);
    const el = document.getElementById(`choseong-${ch}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="space-y-6">
      {/* 상단 고정 이전 페이지 돌아가기 버튼 */}
      <div className="sticky top-[72px] z-30 flex items-center">
        <button
          type="button"
          onClick={() => (window.history.length > 1 ? navigate(-1) : navigate('/dashboard'))}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0b192c]/95 hover:bg-slate-800 backdrop-blur-md border border-amber-400/50 text-amber-300 font-bold text-xs sm:text-sm shadow-lg transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-amber-400" />
          <span>이전 페이지로 돌아가기</span>
        </button>
      </div>

      {/* 헤더 배너 */}
      <section className="rounded-3xl blueprint-grid text-white p-6 sm:p-8 border border-slate-800 space-y-3">
        <span className="inline-flex items-center gap-1.5 text-xs font-mono-tech font-bold px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 border border-amber-400/35">
          <BookA className="w-4 h-4" />
          NO-BASE GLOSSARY · ㄱ~ㅎ 전기 전문용어 위키 사전
        </span>
        <h1 className="font-display text-2xl sm:text-3xl font-bold">
          노베이스 전용 전기 전문용어 한눈에 보기 ({GLOSSARY_TERMS.length}개 핵심 용어)
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl">
          교류 회로·저항·리액턴스·임피던스처럼 처음 보면 낯선 전기 전공 용어를 일상 비유로 쉽게 풀어 정리했습니다.
          강의나 문제 본문에서도 <span className="border-b-2 border-dotted border-amber-400 text-amber-200 font-bold">점선 밑줄이 쳐진 용어</span>를 누르면 언제든 바로 위키 툴팁이 열립니다!
        </p>
      </section>

      {/* 검색창 + 과목 필터 + ㄱ ㄴ ㄷ 초성 스크롤 인덱스 바 (Sticky) */}
      <div className="sticky top-[124px] z-20 bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200 shadow-sm p-4 space-y-3">
        <div className="flex flex-col md:flex-row gap-2.5 items-stretch md:items-center justify-between">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="궁금한 용어를 입력하세요 (예: 임피던스, 리액턴스, 역률, 슬립, 누전차단기...)"
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-slate-500"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(['전체', '기초', '전기이론', '전기기기', '전기설비'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                  categoryFilter === cat
                    ? 'bg-[#0b192c] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* ㄱ ㄴ ㄷ 초성 점프 버튼 바 */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 pt-1 border-t border-slate-100">
          <span className="text-[11px] font-bold text-slate-400 shrink-0 mr-1">초성 이동:</span>
          {CHOSEONG_ORDER.map((ch) => {
            const hasItems = groupedByChoseong.has(ch);
            const isActive = activeChoseong === ch && hasItems;
            return (
              <button
                key={ch}
                type="button"
                disabled={!hasItems}
                onClick={() => scrollToChoseong(ch)}
                className={`w-8 h-8 rounded-lg font-display font-bold text-sm shrink-0 transition ${
                  !hasItems
                    ? 'bg-slate-50 text-slate-300 cursor-not-allowed'
                    : isActive
                      ? 'bg-amber-500 text-slate-950 shadow-xs cursor-pointer'
                      : 'bg-slate-100 hover:bg-[#0b192c] hover:text-amber-300 text-slate-800 cursor-pointer'
                }`}
              >
                {ch}
              </button>
            );
          })}
        </div>
      </div>

      {/* ㄱ ㄴ ㄷ 섹션별 용어 카드 리스트 */}
      {groupedByChoseong.size === 0 ? (
        <div className="p-10 rounded-3xl bg-white border border-slate-200 text-center text-sm text-slate-500">
          검색어와 일치하는 용어가 없습니다. 다른 키워드로 검색해 보세요!
        </div>
      ) : (
        <div className="space-y-8">
          {Array.from(groupedByChoseong.entries()).map(([ch, list]) => (
            <section
              key={ch}
              id={`choseong-${ch}`}
              className="scroll-mt-60 space-y-3"
            >
              {/* 초성 헤더 */}
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-[#0b192c] text-amber-400 font-display text-2xl font-bold flex items-center justify-center shadow-xs">
                  {ch}
                </div>
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900">
                    ‘{ch}’으로 시작하는 전기 전문용어 ({list.length}개)
                  </h2>
                </div>
                <div className="flex-1 h-px bg-slate-200" />
              </div>

              {/* 용어 카드들 (1열 와이드로 가독성 극대화) */}
              <div className="grid grid-cols-1 gap-3.5">
                {list.map((item) => {
                  const isHighlighted = highlightTermId === item.id;
                  return (
                    <div
                      key={item.id}
                      id={item.id}
                      className={`scroll-mt-64 p-5 sm:p-6 rounded-2xl bg-white border-2 transition space-y-3 ${
                        isHighlighted
                          ? 'border-amber-500 ring-2 ring-amber-300/60 bg-amber-50/30'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="font-display text-xl font-bold text-slate-900">
                            {item.term}
                          </h3>
                          {item.symbolAndUnit && (
                            <span className="font-mono-tech text-xs font-bold px-2.5 py-0.5 rounded-lg bg-[#0b192c] text-amber-300">
                              {item.symbolAndUnit}
                            </span>
                          )}
                        </div>
                        <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                          {item.category}
                        </span>
                      </div>

                      <p className="text-sm sm:text-base font-bold text-slate-800 leading-relaxed">
                        {item.oneLineEasy}
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs sm:text-sm">
                        <div className="p-3.5 rounded-xl bg-amber-50/80 border border-amber-200/80 text-slate-800 flex items-start gap-2">
                          <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                          <span>
                            <strong className="text-amber-950">일상 비유:</strong> {item.analogy}
                          </span>
                        </div>
                        <div className="p-3.5 rounded-xl bg-teal-50/70 border border-teal-200/80 text-slate-800 flex items-start gap-2">
                          <Sparkles className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                          <span>
                            <strong className="text-teal-950">시험 포인트:</strong> {item.examTip}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
};
