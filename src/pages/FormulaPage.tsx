import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  Calculator,
  CheckCircle2,
  ExternalLink,
  FileSpreadsheet,
  Layers,
  RotateCw,
  Search,
  Sparkles,
} from 'lucide-react';
import { SUBJECTS } from '../data';
import { useStudy } from '../context/StudyContext';
import { MathFormula } from '../components/MathFormula';
import { StepSolverCard } from '../components/StepSolverCard';
import { FormulaCheatSheet } from '../components/FormulaCheatSheet';
import { useScrollHide } from '../hooks/useScrollDirection';

// 선행 기초 수학·전기 기초 등 모든 단원 ID와 관련 공식 ID 1:1 매핑
const LESSON_FORMULA_FALLBACK: Record<string, string[]> = {
  'math-1': ['f-ohm', 'f-parallel-r'],
  'math-2': ['f-parallel-r'],
  'math-3': ['f-wire-r', 'f-transformer'],
  'math-4': ['f-ohm', 'f-power-dc'],
  'math-5': ['f-ac-impedance', 'f-three-phase'],
  'math-6': ['f-ohm', 'f-power-dc'],
  'math-7': ['f-ac-impedance'],
  'math-8': ['f-power-dc'],
  'elec-1': ['f-ohm'],
  'elec-2': ['f-ohm', 'f-capacitor'],
  'elec-3': ['f-ohm', 'f-power-dc'],
  'elec-4': ['f-wire-r'],
  'elec-5': ['f-parallel-r'],
  'elec-6': ['f-power-dc'],
  'elec-7': ['f-ohm'],
  'elec-8': ['f-ohm'],
  'theory-3': ['f-fleming-induce'],
  'theory-7': ['f-ac-impedance'],
  'mach-2': ['f-sync-slip'],
  'fac-1': ['f-kec-summary'],
  'fac-2': ['f-kec-summary'],
  'fac-5': ['f-kec-summary'],
};

export const FormulaPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const hideOnScroll = useScrollHide(80);
  const fromLabel = (location.state as { fromLabel?: string } | null)?.fromLabel;
  const lessonFilterId = searchParams.get('lesson');

  const {
    formulas,
    masteredFormulaIds,
    toggleFormulaMastered,
    toggleBookmark,
    isBookmarked,
  } = useStudy();

  const initialMode =
    searchParams.get('mode') === 'flashcard'
      ? 'flashcard'
      : searchParams.get('mode') === 'workbench'
        ? 'workbench'
        : searchParams.get('mode') === 'cheatsheet'
          ? 'cheatsheet'
          : 'dictionary';
  const [viewMode, setViewMode] = useState<'dictionary' | 'flashcard' | 'workbench' | 'cheatsheet'>(initialMode);

  useEffect(() => {
    const m = searchParams.get('mode');
    if (m === 'flashcard' || m === 'workbench' || m === 'dictionary' || m === 'cheatsheet') {
      setViewMode(m);
    }
  }, [searchParams]);
  const [searchQuery, setSearchQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [expandedExampleId, setExpandedExampleId] = useState<string | null>('f-ohm');

  // 계산 연습실(Workbench) 상태
  const [calcTarget, setCalcTarget] = useState<'ohm-I' | 'ohm-V' | 'power-P' | 'parallel-R' | 'trans-V2' | 'slip-N'>('ohm-I');
  const [inputA, setInputA] = useState<number>(100);
  const [inputB, setInputB] = useState<number>(20);
  const [inputC, setInputC] = useState<number>(4);

  const filteredFormulas = useMemo(() => {
    const fallbackIds = lessonFilterId ? LESSON_FORMULA_FALLBACK[lessonFilterId] ?? [] : [];

    return formulas.filter((f) => {
      if (lessonFilterId) {
        const matchLesson = f.lessonId === lessonFilterId || fallbackIds.includes(f.id);
        if (!matchLesson) return false;
      }
      const matchSub = subjectFilter === 'all' || f.subjectId === subjectFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchQuery =
        !q ||
        f.name.toLowerCase().includes(q) ||
        f.plainExpression.toLowerCase().includes(q) ||
        f.variables.some(
          (v) =>
            v.symbol.toLowerCase().includes(q) ||
            v.meaning.toLowerCase().includes(q) ||
            v.unitRead.toLowerCase().includes(q)
        );
      return matchSub && matchQuery;
    });
  }, [formulas, subjectFilter, searchQuery, lessonFilterId]);

  const getLessonPath = (subjectId: string, lessonId: string) => {
    if (subjectId === 'math-basics') return `/start/math-basics?lesson=${lessonId}`;
    if (subjectId === 'electricity-basics') return `/start/electricity-basics?lesson=${lessonId}`;
    return `/study/${subjectId}?lesson=${lessonId}`;
  };

  return (
    <div className="space-y-6">
      {/* 상단 고정(sticky) 이전 페이지 돌아가기 바 (아래 스크롤 시 자동 숨김) */}
      <div
        className={`sticky top-[72px] z-30 flex items-center transition-all duration-300 ${
          hideOnScroll ? '-translate-y-24 opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
        }`}
      >
        <button
          type="button"
          onClick={() => {
            if (window.history.length > 1) {
              navigate(-1);
            } else {
              navigate('/dashboard');
            }
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0b192c]/95 hover:bg-slate-800 backdrop-blur-md border border-amber-400/50 text-amber-300 font-bold text-xs sm:text-sm shadow-lg transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-amber-400" />
          <span>
            {fromLabel ? `이전 강의로 돌아가기 (${fromLabel})` : '이전 페이지로 돌아가기'}
          </span>
        </button>
      </div>

      {/* 상단 헤더 */}
      <div className="rounded-3xl blueprint-grid text-white p-6 sm:p-8 border border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs font-mono-tech font-bold px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 border border-amber-400/30">
              FORMULA DICTIONARY & FLASHCARDS
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-bold mt-2">
              전기기능사 핵심 공식 사전 · 계산 연습실
            </h1>
            <p className="text-sm text-slate-300 mt-1">
              기호·단위·적용 조건·자주 틀리는 함정을 함께 익히고, 앞뒷면 암기 카드와 자동 계산기로 체화하세요.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/formula/basics"
              className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition"
            >
              ⚡ 기초 공식 집중 암기 (V=IR 등) →
            </Link>
            <Link
              to="/bookmarks"
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-xs transition"
            >
              ⭐ 내 즐겨찾기 관리
            </Link>
            <div className="bg-white/10 border border-white/15 rounded-2xl px-4 py-2.5 text-right">
              <div className="text-[11px] text-slate-300">내 공식 암기 완료율</div>
              <div className="font-mono-tech text-lg font-bold text-amber-300">
                {masteredFormulaIds.length} / {formulas.length} 개
              </div>
            </div>
          </div>
        </div>

        {/* 모드 탭 전환 */}
        <div className="flex flex-wrap gap-2 pt-1">
          <button
            type="button"
            onClick={() => setViewMode('cheatsheet')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 transition cursor-pointer ${
              viewMode === 'cheatsheet'
                ? 'bg-amber-500 text-slate-950'
                : 'bg-white/10 text-slate-200 hover:bg-white/15'
            }`}
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>전체 공식 1장 요약표 (26개)</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('dictionary')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 transition cursor-pointer ${
              viewMode === 'dictionary'
                ? 'bg-amber-500 text-slate-950'
                : 'bg-white/10 text-slate-200 hover:bg-white/15'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>상세 공식 사전 ({filteredFormulas.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('flashcard')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 transition cursor-pointer ${
              viewMode === 'flashcard'
                ? 'bg-amber-500 text-slate-950'
                : 'bg-white/10 text-slate-200 hover:bg-white/15'
            }`}
          >
            <RotateCw className="w-4 h-4" />
            <span>앞·뒷면 뒤집기 암기 카드</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('workbench')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 transition cursor-pointer ${
              viewMode === 'workbench'
                ? 'bg-teal-400 text-slate-950'
                : 'bg-white/10 text-slate-200 hover:bg-white/15'
            }`}
          >
            <Calculator className="w-4 h-4" />
            <span>인터랙티브 숫자 대입 연습기</span>
          </button>
        </div>
      </div>

      {/* 특정 강의에서 연결되어 넘어온 경우 현재 주제 필터 안내 배너 */}
      {lessonFilterId && (
        <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-400 flex flex-wrap items-center justify-between gap-3 animate-rise">
          <div className="text-xs sm:text-sm font-bold text-slate-900">
            🎯 {fromLabel ? `[${fromLabel}]` : '선택한 강의'} 주제와 바로 연결된 공식 카드{' '}
            <span className="text-amber-700">{filteredFormulas.length}개</span>만 모아 보고 있습니다.
          </div>
          <button
            type="button"
            onClick={() => {
              const next = new URLSearchParams(searchParams);
              next.delete('lesson');
              next.delete('subject');
              setSearchParams(next);
            }}
            className="px-3.5 py-1.5 rounded-xl bg-[#0b192c] text-amber-300 text-xs font-bold cursor-pointer"
          >
            전체 {formulas.length}개 공식 모두 보기
          </button>
        </div>
      )}

      {/* 검색 & 과목 필터 바 (사전 / 암기카드 모드 시 표시) */}
      {(viewMode === 'dictionary' || viewMode === 'flashcard') && (
        <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="공식명, 기호(V, I, Z, Ns), 단위(옴, 웨버, 패럿)로 검색하세요..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-slate-500"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSubjectFilter('all')}
              className={`px-3 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                subjectFilter === 'all'
                  ? 'bg-[#0b192c] text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              전체
            </button>
            {SUBJECTS.filter((s) => s.id !== 'math-basics').map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSubjectFilter(s.id)}
                className={`px-3 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                  subjectFilter === s.id
                    ? 'bg-[#0b192c] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {s.shortName}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* [모드 0] 전체 공식 1장 요약표 (26개 한눈에 보기) */}
      {viewMode === 'cheatsheet' && <FormulaCheatSheet />}

      {/* [모드 1] 상세 공식 사전 */}
      {viewMode === 'dictionary' && (
        <div className="space-y-5">
          {filteredFormulas.map((f) => {
            const mastered = masteredFormulaIds.includes(f.id);
            const bmarked = isBookmarked('formula', f.id);
            const subObj = SUBJECTS.find((s) => s.id === f.subjectId);
            const isExpanded = expandedExampleId === f.id;

            return (
              <div
                key={f.id}
                className="bg-white rounded-3xl border border-slate-200 p-6 shadow-2xs space-y-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-xs font-mono-tech font-bold px-2.5 py-0.5 rounded bg-slate-900 text-amber-300">
                        {subObj?.shortName ?? '공통'}
                      </span>
                      <Link
                        to={getLessonPath(f.subjectId, f.lessonId)}
                        className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:underline"
                      >
                        <span>관련 개념 강의 보기</span>
                        <ExternalLink className="w-3 h-3" />
                      </Link>
                    </div>
                    <h2 className="font-display text-xl font-bold text-slate-900">{f.name}</h2>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleFormulaMastered(f.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border flex items-center gap-1 cursor-pointer ${
                        mastered
                          ? 'bg-teal-600 text-white border-teal-600'
                          : 'bg-slate-50 text-slate-700 border-slate-300 hover:bg-slate-100'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{mastered ? '암기 완료 ✓' : '암기 체크'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleBookmark('formula', f.id)}
                      className={`p-2 rounded-xl border cursor-pointer ${
                        bmarked
                          ? 'bg-amber-100 border-amber-400 text-amber-800'
                          : 'bg-slate-50 border-slate-200 text-slate-500'
                      }`}
                      title="공식 북마크"
                    >
                      <Bookmark className="w-4 h-4 fill-current" />
                    </button>
                  </div>
                </div>

                {/* 수식 크게 보기 박스 */}
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-1">
                  <MathFormula latex={f.latex} />
                  <div className="text-xs font-mono-tech text-slate-500">
                    쉬운 표기: {f.plainExpression}
                  </div>
                </div>

                {/* 기호 · 의미 · 단위 테이블 */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {f.variables.map((v) => (
                    <div
                      key={v.symbol}
                      className="p-3 rounded-xl bg-slate-50/90 border border-slate-200/90"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono-tech font-bold text-base text-slate-900">
                          {v.symbol}
                        </span>
                        <span className="text-[11px] font-mono-tech font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-900">
                          [{v.unit}] {v.unitRead}
                        </span>
                      </div>
                      <div className="text-xs text-slate-600 mt-1">{v.meaning}</div>
                    </div>
                  ))}
                </div>

                {/* 적용 조건 & 실수 주의 & 응용 팁 */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
                  <div className="p-4 rounded-2xl bg-teal-50/60 border border-teal-200 space-y-1">
                    <div className="font-bold text-teal-950 flex items-center gap-1">
                      <Sparkles className="w-4 h-4 text-teal-700" /> 적용 조건 & 실전 응용
                    </div>
                    <p className="text-slate-700">• 조건: {f.condition}</p>
                    <p className="text-slate-700">• 응용: {f.appliedTip}</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-200 space-y-1">
                    <div className="font-bold text-rose-950 flex items-center gap-1">
                      <AlertTriangle className="w-4 h-4 text-rose-600" /> 자주 하는 실수 주의
                    </div>
                    <p className="text-slate-700">{f.commonMistake}</p>
                  </div>
                </div>

                {/* 6단계 예제 토글 */}
                <div>
                  <button
                    type="button"
                    onClick={() => setExpandedExampleId(isExpanded ? null : f.id)}
                    className="text-xs font-bold text-slate-700 hover:text-slate-950 bg-slate-100 px-3.5 py-2 rounded-xl cursor-pointer"
                  >
                    {isExpanded ? '▲ 6단계 계산 예제 접기' : '▼ 숫자를 넣은 6단계 기본 예제 펼쳐보기'}
                  </button>
                  {isExpanded && (
                    <div className="mt-3">
                      <StepSolverCard data={f.basicExample} />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* [모드 2] 플래시 암기 카드 (1열 와이드 가독성 최적화) */}
      {viewMode === 'flashcard' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs sm:text-sm text-slate-600">
              카드를 클릭하면 뒷면의 정답 공식과 핵심 암기 팁이 뒤집혀 나타납니다!
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  const allOpen: Record<string, boolean> = {};
                  filteredFormulas.forEach((item) => {
                    allOpen[item.id] = true;
                  });
                  setFlippedIds(allOpen);
                }}
                className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold cursor-pointer"
              >
                전체 정답 펼치기
              </button>
              <button
                type="button"
                onClick={() => setFlippedIds({})}
                className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold cursor-pointer"
              >
                전체 질문으로 접기
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {filteredFormulas.map((f) => {
              const isFlipped = !!flippedIds[f.id];
              const mastered = masteredFormulaIds.includes(f.id);
              const subObj = SUBJECTS.find((s) => s.id === f.subjectId);

              return (
                <div
                  key={f.id}
                  onClick={() => setFlippedIds((p) => ({ ...p, [f.id]: !p[f.id] }))}
                  className={`rounded-3xl border-2 cursor-pointer transition hover:-translate-y-0.5 min-h-[180px] p-6 sm:p-7 flex flex-col justify-between shadow-xs select-none ${
                    isFlipped
                      ? 'bg-[#0b192c] text-white border-slate-800 space-y-4'
                      : 'bg-white text-slate-900 border-slate-200'
                  }`}
                >
                  {!isFlipped ? (
                    <>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div className="flex items-center gap-2">
                          <span className="font-mono-tech font-bold px-2.5 py-0.5 rounded bg-slate-900 text-amber-300">
                            FRONT · 질문
                          </span>
                          <span className="font-semibold text-slate-500">{subObj?.shortName}</span>
                          <span className="font-bold text-amber-700">{f.name}</span>
                        </div>
                        <span className="text-slate-400 font-semibold">클릭해서 정답 공식 확인 ↻</span>
                      </div>
                      <div className="py-5">
                        <p className="font-display text-lg sm:text-xl font-bold text-slate-900 leading-relaxed">
                          Q. {f.flashcardQuestion}
                        </p>
                      </div>
                      <div className="text-xs text-slate-400 flex items-center justify-between pt-2 border-t border-slate-100">
                        <span>머릿속으로 공식을 떠올린 뒤 카드를 눌러 확인하세요</span>
                        {mastered && (
                          <span className="text-teal-700 font-bold">[암기완료 ✓]</span>
                        )}
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div className="flex items-center gap-2">
                          <span className="font-mono-tech font-bold px-2.5 py-0.5 rounded bg-amber-500 text-slate-950">
                            BACK · 정답 공식
                          </span>
                          <span className="font-bold text-slate-200">{f.name}</span>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFormulaMastered(f.id);
                          }}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                            mastered
                              ? 'bg-teal-400 text-slate-950'
                              : 'bg-white/15 text-white hover:bg-white/25'
                          }`}
                        >
                          {mastered ? '✓ 암기완료됨' : '암기완료 표시하기'}
                        </button>
                      </div>

                      <div className="p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/15 space-y-2.5">
                        <div className="text-white">
                          <MathFormula latex={f.latex} />
                        </div>
                        <div className="font-mono-tech text-sm sm:text-base font-bold text-amber-300 leading-relaxed text-center">
                          {f.flashcardAnswer}
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-300 pt-2 border-t border-white/10">
                        <span className="leading-relaxed">⚠️ 주의: {f.commonMistake}</span>
                        <span className="text-[11px] text-slate-400 shrink-0">
                          다시 클릭하면 앞면으로 돌아갑니다
                        </span>
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* [모드 3] 인터랙티브 공식 계산 연습실 */}
      {viewMode === 'workbench' && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              공식 미지수 변경 · 6단계 자동 계산 연습기
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              원하는 공식을 고르고 숫자를 자유롭게 바꿔 넣으면 공식 선택부터 단위 확인까지 전 과정을 즉시 보여줍니다.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { id: 'ohm-I', label: '옴의 법칙: 전류 I 구하기 (V÷R)' },
              { id: 'ohm-V', label: '옴의 법칙: 전압 V 구하기 (I×R)' },
              { id: 'power-P', label: '전력 구하기: P = I² × R' },
              { id: 'parallel-R', label: '병렬 합성저항 (합분의 곱)' },
              { id: 'trans-V2', label: '변압기 2차 전압 (V1÷권수비)' },
              { id: 'slip-N', label: '유도전동기 실제 회전수 N' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setCalcTarget(item.id as typeof calcTarget)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                  calcTarget === item.id
                    ? 'bg-[#0b192c] text-amber-300 border-[#0b192c]'
                    : 'bg-slate-50 text-slate-700 border-slate-200'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-200">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                {calcTarget === 'ohm-I' && '전압 V [볼트]'}
                {calcTarget === 'ohm-V' && '전류 I [암페어]'}
                {calcTarget === 'power-P' && '전류 I [암페어]'}
                {calcTarget === 'parallel-R' && '첫 번째 저항 R1 [Ω]'}
                {calcTarget === 'trans-V2' && '1차 전압 V1 [V]'}
                {calcTarget === 'slip-N' && '전원 주파수 f [Hz]'}
              </label>
              <input
                type="number"
                value={inputA}
                onChange={(e) => setInputA(Number(e.target.value) || 1)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 font-mono-tech font-bold"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                {calcTarget === 'ohm-I' && '저항 R [옴, Ω]'}
                {calcTarget === 'ohm-V' && '저항 R [옴, Ω]'}
                {calcTarget === 'power-P' && '저항 R [옴, Ω]'}
                {calcTarget === 'parallel-R' && '두 번째 저항 R2 [Ω]'}
                {calcTarget === 'trans-V2' && '권수비 a (N1÷N2)'}
                {calcTarget === 'slip-N' && '극수 P [극]'}
              </label>
              <input
                type="number"
                value={inputB}
                onChange={(e) => setInputB(Number(e.target.value) || 1)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 font-mono-tech font-bold"
              />
            </div>
            {calcTarget === 'slip-N' && (
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">슬립 s [%]</label>
                <input
                  type="number"
                  value={inputC}
                  onChange={(e) => setInputC(Number(e.target.value) || 0)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 font-mono-tech font-bold"
                />
              </div>
            )}
          </div>

          {/* 실시간 계산 풀이 결과 카드 */}
          <div className="p-6 rounded-2xl bg-[#0b192c] text-white space-y-3 font-mono-tech text-sm">
            {calcTarget === 'ohm-I' && (
              <>
                <div className="text-amber-300 text-xs">선택 공식: I = V ÷ R</div>
                <div>대입 과정: I = {inputA}V ÷ {inputB}Ω</div>
                <div className="text-xl font-bold text-teal-300">
                  최종 결과: {+(inputA / inputB).toFixed(3)} A [암페어]
                </div>
              </>
            )}
            {calcTarget === 'ohm-V' && (
              <>
                <div className="text-amber-300 text-xs">선택 공식: V = I × R</div>
                <div>대입 과정: V = {inputA}A × {inputB}Ω</div>
                <div className="text-xl font-bold text-teal-300">
                  최종 결과: {+(inputA * inputB).toFixed(3)} V [볼트]
                </div>
              </>
            )}
            {calcTarget === 'power-P' && (
              <>
                <div className="text-amber-300 text-xs">선택 공식: P = I² × R</div>
                <div>대입 과정: P = ({inputA} × {inputA}) × {inputB}</div>
                <div className="text-xl font-bold text-teal-300">
                  최종 결과: {+(inputA * inputA * inputB).toFixed(2)} W [와트]
                </div>
              </>
            )}
            {calcTarget === 'parallel-R' && (
              <>
                <div className="text-amber-300 text-xs">선택 공식: R = (R1 × R2) ÷ (R1 + R2)</div>
                <div>
                  대입 과정: ({inputA} × {inputB}) ÷ ({inputA} + {inputB}) = {inputA * inputB} ÷{' '}
                  {inputA + inputB}
                </div>
                <div className="text-xl font-bold text-teal-300">
                  최종 결과: {+((inputA * inputB) / (inputA + inputB)).toFixed(3)} Ω [옴]
                </div>
              </>
            )}
            {calcTarget === 'trans-V2' && (
              <>
                <div className="text-amber-300 text-xs">선택 공식: V2 = V1 ÷ a</div>
                <div>대입 과정: V2 = {inputA}V ÷ {inputB}</div>
                <div className="text-xl font-bold text-teal-300">
                  최종 결과: {+(inputA / inputB).toFixed(2)} V [볼트]
                </div>
              </>
            )}
            {calcTarget === 'slip-N' && (
              <>
                <div className="text-amber-300 text-xs">
                  선택 공식: ① Ns = 120f ÷ P  →  ② N = Ns × (1 - s/100)
                </div>
                <div>
                  동기속도 Ns = (120 × {inputA}) ÷ {inputB} ={' '}
                  {+((120 * inputA) / inputB).toFixed(1)} rpm
                </div>
                <div className="text-xl font-bold text-teal-300">
                  최종 실제 회전수 N:{' '}
                  {+(((120 * inputA) / inputB) * (1 - inputC / 100)).toFixed(1)} rpm
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
