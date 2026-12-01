import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Hand,
  HelpCircle,
  Lightbulb,
  Sparkles,
  Star,
  Volume2,
  XCircle,
  Zap,
} from 'lucide-react';
import { BASIC_FORMULA_GUIDES, BasicFormulaGuide } from '../data/basicFormulas';
import { useStudy } from '../context/StudyContext';
import { MathFormula } from '../components/MathFormula';
import { useScrollHide } from '../hooks/useScrollDirection';

// 인터랙티브 '손가락으로 가리는 마법의 삼각형' 컴포넌트
const MagicTriangle: React.FC<{
  triangle: NonNullable<BasicFormulaGuide['triangle']>;
}> = ({ triangle }) => {
  const [covered, setCovered] = useState<'top' | 'left' | 'right'>('left');

  const getDerived = () => {
    if (covered === 'top') {
      return {
        target: `${triangle.top.label}(${triangle.top.symbol})`,
        expr: `${triangle.top.symbol} = ${triangle.bottomLeft.symbol} × ${triangle.bottomRight.symbol}`,
        desc: `위층 ${triangle.top.symbol}를 가리면 아래층 둘이 나란히 있으므로 곱합니다(×)!`,
      };
    }
    if (covered === 'left') {
      return {
        target: `${triangle.bottomLeft.label}(${triangle.bottomLeft.symbol})`,
        expr: `${triangle.bottomLeft.symbol} = ${triangle.top.symbol} ÷ ${triangle.bottomRight.symbol}`,
        desc: `아래 왼쪽 ${triangle.bottomLeft.symbol}를 가리면 ${triangle.top.symbol}가 위, ${triangle.bottomRight.symbol}가 아래에 있으므로 나눕니다(÷)!`,
      };
    }
    return {
      target: `${triangle.bottomRight.label}(${triangle.bottomRight.symbol})`,
      expr: `${triangle.bottomRight.symbol} = ${triangle.top.symbol} ÷ ${triangle.bottomLeft.symbol}`,
      desc: `아래 오른쪽 ${triangle.bottomRight.symbol}를 가리면 ${triangle.top.symbol}가 위, ${triangle.bottomLeft.symbol}가 아래에 있으므로 나눕니다(÷)!`,
    };
  };

  const derived = getDerived();

  return (
    <div className="rounded-2xl bg-[#0b192c] text-white p-5 border border-slate-700 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-mono-tech font-bold text-amber-300 flex items-center gap-1.5">
          <Hand className="w-4 h-4" />
          손가락으로 가리는 마법의 삼각형 (구할 글자를 눌러 가려보세요!)
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* 클릭 가능한 삼각형 */}
        <div className="md:col-span-5 flex flex-col items-center">
          <div className="w-56 space-y-1.5">
            {/* 꼭대기 */}
            <button
              type="button"
              onClick={() => setCovered('top')}
              className={`w-full py-3 rounded-t-3xl rounded-b-lg border-2 font-display transition flex flex-col items-center justify-center cursor-pointer ${
                covered === 'top'
                  ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-md scale-[1.02]'
                  : 'bg-white/10 hover:bg-white/15 text-white border-white/20'
              }`}
            >
              <span className="text-xl font-bold flex items-center gap-1">
                {covered === 'top' && <span className="text-base">🖐️</span>}
                {triangle.top.symbol}
              </span>
              <span className="text-[11px] opacity-85">
                {triangle.top.label} [{triangle.top.unit}]
              </span>
            </button>

            <div className="text-center text-[10px] font-mono-tech text-slate-400 tracking-widest">
              ──── 나누기 (÷) 선 ────
            </div>

            {/* 아래층 좌/우 */}
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => setCovered('left')}
                className={`py-3 rounded-bl-2xl rounded-lg border-2 font-display transition flex flex-col items-center justify-center cursor-pointer ${
                  covered === 'left'
                    ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-md scale-[1.02]'
                    : 'bg-white/10 hover:bg-white/15 text-white border-white/20'
                }`}
              >
                <span className="text-xl font-bold flex items-center gap-1">
                  {covered === 'left' && <span className="text-base">🖐️</span>}
                  {triangle.bottomLeft.symbol}
                </span>
                <span className="text-[11px] opacity-85">{triangle.bottomLeft.label}</span>
              </button>

              <button
                type="button"
                onClick={() => setCovered('right')}
                className={`py-3 rounded-br-2xl rounded-lg border-2 font-display transition flex flex-col items-center justify-center cursor-pointer ${
                  covered === 'right'
                    ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-md scale-[1.02]'
                    : 'bg-white/10 hover:bg-white/15 text-white border-white/20'
                }`}
              >
                <span className="text-xl font-bold flex items-center gap-1">
                  {covered === 'right' && <span className="text-base">🖐️</span>}
                  {triangle.bottomRight.symbol}
                </span>
                <span className="text-[11px] opacity-85">{triangle.bottomRight.label}</span>
              </button>
            </div>
            <div className="text-center text-[10px] font-mono-tech text-slate-400">
              ▲ 옆끼리는 곱하기 (×) ▲
            </div>
          </div>
        </div>

        {/* 도출된 공식 설명 */}
        <div className="md:col-span-7 p-4 rounded-xl bg-white/5 border border-white/15 space-y-2">
          <div className="text-xs text-teal-300 font-bold">
            구하려는 값: {derived.target}
          </div>
          <div className="font-mono-tech text-2xl sm:text-3xl font-bold text-amber-300">
            {derived.expr}
          </div>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{derived.desc}</p>
        </div>
      </div>
    </div>
  );
};

export const BasicFormulasPage: React.FC = () => {
  const navigate = useNavigate();
  const hideOnScroll = useScrollHide(80);
  const {
    masteredFormulaIds,
    toggleFormulaMastered,
    toggleBookmark,
    isBookmarked,
  } = useStudy();

  const [activeGuideId, setActiveGuideId] = useState<string>(BASIC_FORMULA_GUIDES[0].id);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const activeGuide =
    BASIC_FORMULA_GUIDES.find((g) => g.id === activeGuideId) ?? BASIC_FORMULA_GUIDES[0];

  const isMastered = masteredFormulaIds.includes(activeGuide.linkedFormulaId);
  const isStarred = isBookmarked('formula', activeGuide.linkedFormulaId);
  const chosenQuiz = quizAnswers[activeGuide.id];
  const quizSolved = chosenQuiz !== undefined;

  return (
    <div className="space-y-6">
      <div
        className={`sticky top-[72px] z-30 flex items-center transition-all duration-300 ${
          hideOnScroll ? '-translate-y-24 opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
        }`}
      >
        <button
          type="button"
          onClick={() => (window.history.length > 1 ? navigate(-1) : navigate('/dashboard'))}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0b192c]/95 hover:bg-slate-800 backdrop-blur-md border border-amber-400/50 text-amber-300 font-bold text-xs sm:text-sm shadow-lg transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-amber-400" />
          <span>이전 페이지로 돌아가기</span>
        </button>
      </div>

      {/* 상단 히어로 배너 */}
      <section className="rounded-3xl blueprint-grid text-white p-6 sm:p-8 border border-slate-800 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono-tech font-bold px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 border border-amber-400/35">
              <Zap className="w-3.5 h-3.5" />
              NO-BASE BASIC FORMULAS · 기초 공식 집중 암기실
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-bold leading-snug">
              V = I × R 부터 전력·전하량·합성저항까지
              <br />
              초보자 필수 기초 공식 6대 천왕 완전 정복
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              공식을 무작정 외우지 않고 <strong>손가락 마법의 삼각형 → 읽는 법 → 기호 비유 → 함정 피하기 → 3초 암산 퀴즈</strong> 순서로 한 번에 머리에 각인시킵니다. 헷갈리는 공식은 ⭐ 즐겨찾기에 담아두세요!
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 shrink-0">
            <Link
              to="/bookmarks"
              className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 transition"
            >
              <Star className="w-4 h-4 fill-current" />
              <span>내 즐겨찾기 관리실</span>
            </Link>
            <Link
              to="/formula"
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition"
            >
              <span>전체 16개 공식 사전 →</span>
            </Link>
          </div>
        </div>

        {/* 6대 기초 공식 빠른 선택 탭 */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 pt-2">
          {BASIC_FORMULA_GUIDES.map((g) => {
            const active = g.id === activeGuide.id;
            const done = masteredFormulaIds.includes(g.linkedFormulaId);
            const star = isBookmarked('formula', g.linkedFormulaId);
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => setActiveGuideId(g.id)}
                className={`p-3 rounded-2xl border text-left transition cursor-pointer flex flex-col justify-between gap-1.5 ${
                  active
                    ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-md'
                    : 'bg-white/5 hover:bg-white/10 text-slate-200 border-white/15'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-mono-tech font-bold">
                  <span>0{g.order}</span>
                  <span className="flex items-center gap-1">
                    {star && <Star className="w-3 h-3 fill-current text-amber-300" />}
                    {done && <CheckCircle2 className="w-3 h-3 text-teal-400" />}
                  </span>
                </div>
                <div className="font-display font-bold text-xs sm:text-sm leading-tight">
                  {g.title.split('(')[0].trim()}
                </div>
                <div
                  className={`font-mono-tech text-[11px] truncate ${
                    active ? 'text-slate-900 font-bold' : 'text-amber-300'
                  }`}
                >
                  {g.plainEquation.split('|')[0].trim()}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 선택된 기초 공식 상세 암기 카드 */}
      <article className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
        {/* 카드 헤더 */}
        <div className="p-6 sm:p-8 border-b border-slate-100 flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-block text-xs font-mono-tech font-bold px-2.5 py-0.5 rounded bg-amber-100 text-amber-900">
              {activeGuide.tag}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              {activeGuide.title}
            </h2>
            <p className="text-sm text-slate-600">{activeGuide.subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => toggleBookmark('formula', activeGuide.linkedFormulaId)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition cursor-pointer ${
                isStarred
                  ? 'bg-amber-100 border-amber-400 text-amber-950'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Star className={`w-4 h-4 ${isStarred ? 'fill-amber-500 text-amber-500' : ''}`} />
              <span>{isStarred ? '즐겨찾기 저장됨' : '즐겨찾기 추가'}</span>
            </button>

            <button
              type="button"
              onClick={() => toggleFormulaMastered(activeGuide.linkedFormulaId)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition cursor-pointer ${
                isMastered
                  ? 'bg-teal-600 border-teal-600 text-white'
                  : 'bg-[#0b192c] border-[#0b192c] text-white hover:bg-slate-800'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isMastered ? '암기 완료 ✓' : '암기 완료 체크'}</span>
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          {/* 1. 큼직한 수식 + 소리 내어 읽기 */}
          <div className="p-6 rounded-2xl bg-slate-50 border-2 border-slate-200 text-center space-y-3">
            <MathFormula latex={activeGuide.mainLatex} />
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-xs sm:text-sm font-bold text-slate-800 shadow-2xs">
              <Volume2 className="w-4 h-4 text-amber-600 shrink-0" />
              <span>입으로 읽어보기: “{activeGuide.readAloud}”</span>
            </div>
          </div>

          {/* 2. 손가락으로 가리는 마법의 삼각형 (해당 공식인 경우) */}
          {activeGuide.triangle && <MagicTriangle triangle={activeGuide.triangle} />}

          {/* 3. 상황별 변형식 3종 세트 */}
          <section className="space-y-3">
            <h3 className="font-display text-lg font-bold text-slate-900">
              📐 공식 하나만 외우면 끝! 3가지 변형 꺼내 쓰기
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {activeGuide.variants.map((v) => (
                <div
                  key={v.wantLabel}
                  className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2"
                >
                  <div className="text-xs font-bold text-slate-500">{v.wantLabel}</div>
                  <div className="font-mono-tech text-lg font-bold text-[#0b192c]">
                    {v.formulaText}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{v.howToRemember}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 4. 기호·단위·일상 비유 낱개 해부 */}
          <section className="space-y-3">
            <h3 className="font-display text-lg font-bold text-slate-900">
              🔎 알파벳 기호·단위·비유 완전 해부
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {activeGuide.symbols.map((sym) => (
                <div
                  key={sym.symbol}
                  className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-2xl font-bold text-[#0b192c]">
                      {sym.symbol}
                    </span>
                    <span className="text-xs font-mono-tech font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900">
                      단위: [{sym.unit}] {sym.unitRead}
                    </span>
                  </div>
                  <div className="font-bold text-sm text-slate-900">{sym.koreanName}</div>
                  <div className="text-xs text-teal-800 bg-teal-50 px-2.5 py-1.5 rounded-lg">
                    💡 비유: {sym.analogy}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 5. 언제 쓰나요? & 함정 주의보 & 암기 구호 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-blue-50/70 border border-blue-200 space-y-2">
              <div className="font-bold text-sm text-blue-950 flex items-center gap-1.5">
                <Lightbulb className="w-4 h-4 text-blue-600" />
                시험장에서 언제 이 공식을 꺼내나요?
              </div>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                {activeGuide.whenToUse.map((tip) => (
                  <li key={tip}>• {tip}</li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-rose-50/80 border border-rose-200 space-y-2">
              <div className="font-bold text-sm text-rose-950 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-rose-600" />
                초보자 100% 낚이는 함정 주의보!
              </div>
              <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                {activeGuide.trapWarning}
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-amber-50 border-l-4 border-amber-500 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm sm:text-base font-display font-bold text-slate-900">
              <Sparkles className="w-5 h-5 text-amber-600 shrink-0" />
              <span>암기 구호: {activeGuide.memoryChant}</span>
            </div>
            <Link
              to={activeGuide.linkedLessonPath}
              className="inline-flex items-center gap-1 text-xs font-bold text-slate-900 bg-white px-3.5 py-2 rounded-xl border border-amber-300 hover:bg-amber-100"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>관련 개념 강의 복습하기</span>
            </Link>
          </div>

          {/* 6. 3초 즉석 암산 퀴즈 */}
          <section className="p-5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono-tech font-bold text-teal-800">
              <HelpCircle className="w-4 h-4" />
              방금 외운 공식 바로 써먹기 · 3초 즉석 확인 퀴즈
            </div>
            <h4 className="font-bold text-base text-slate-900">{activeGuide.miniQuiz.question}</h4>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {activeGuide.miniQuiz.choices.map((ch, idx) => {
                const isAnswer = idx === activeGuide.miniQuiz.answerIndex;
                const isPicked = chosenQuiz === idx;
                let cls = 'bg-white border-slate-200 text-slate-800 hover:border-slate-400';
                if (quizSolved) {
                  if (isAnswer) cls = 'bg-teal-50 border-teal-500 text-teal-950 font-bold';
                  else if (isPicked) cls = 'bg-rose-50 border-rose-500 text-rose-950';
                  else cls = 'bg-white/60 border-slate-200 text-slate-400';
                }
                return (
                  <button
                    key={ch}
                    type="button"
                    onClick={() =>
                      setQuizAnswers((prev) => ({ ...prev, [activeGuide.id]: idx }))
                    }
                    className={`p-3 rounded-xl border text-sm font-semibold transition cursor-pointer ${cls}`}
                  >
                    {idx + 1}. {ch}
                  </button>
                );
              })}
            </div>

            {quizSolved && (
              <div
                className={`p-4 rounded-xl border text-sm flex items-start gap-2 animate-rise ${
                  chosenQuiz === activeGuide.miniQuiz.answerIndex
                    ? 'bg-teal-50 border-teal-300 text-teal-950'
                    : 'bg-rose-50 border-rose-300 text-rose-950'
                }`}
              >
                {chosenQuiz === activeGuide.miniQuiz.answerIndex ? (
                  <CheckCircle2 className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-700 shrink-0 mt-0.5" />
                )}
                <div>
                  <strong className="block mb-0.5">
                    {chosenQuiz === activeGuide.miniQuiz.answerIndex
                      ? '[정답 ✓] 완벽하게 공식이 손에 익으셨습니다!'
                      : `[오답 ✕] 정답은 ${activeGuide.miniQuiz.answerIndex + 1}번입니다.`}
                  </strong>
                  <span>{activeGuide.miniQuiz.explanation}</span>
                </div>
              </div>
            )}
          </section>
        </div>
      </article>

      {/* 하단 필수 단위 접두어 & 루트 1장 요약 치트시트 */}
      <section className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-lg font-bold text-slate-900">
            📌 시험장 들어가기 전 10초 컷! 필수 단위 계단 & 루트 암기표
          </h3>
          <Link
            to="/formula"
            className="text-xs font-bold text-blue-700 hover:underline flex items-center gap-1"
          >
            정규 과목 공식(교류·3상·변압기·KEC)까지 모두 보기 <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 text-center font-mono-tech">
          {[
            { top: 'μ (마이크로)', val: '× 10⁻⁶', ex: '10μF = 10×10⁻⁶F' },
            { top: 'm (밀리)', val: '÷ 1,000', ex: '500mA = 0.5A' },
            { top: 'k (킬로)', val: '× 1,000', ex: '2kΩ = 2,000Ω' },
            { top: 'M (메가)', val: '× 1,000,000', ex: '1MΩ = 10⁶Ω' },
            { top: '√2 (루트 2)', val: '≈ 1.414', ex: '단상 최대값/실효값' },
            { top: '√3 (루트 3)', val: '≈ 1.732', ex: '3상 220V→380V' },
          ].map((u) => (
            <div key={u.top} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="text-xs font-bold text-slate-600">{u.top}</div>
              <div className="text-base font-bold text-[#0b192c]">{u.val}</div>
              <div className="text-[11px] text-teal-800">{u.ex}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
