import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpenCheck,
  Calculator,
  CheckCircle2,
  Clock,
  Compass,
  Lightbulb,
  Play,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import { DIAGNOSTIC_QUESTIONS, ROADMAP_PLANS, SUBJECTS } from '../data';
import { useStudy } from '../context/StudyContext';
import { ElectricVisualizer } from '../components/ElectricVisualizers';
import { StepSolverCard } from '../components/StepSolverCard';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { examStandard, selectedPlanId, setSelectedPlanId, loadDemoProgressData } = useStudy();

  // 노베이스 3문항 출발점 진단 상태
  const [diagAnswers, setDiagAnswers] = useState<Record<string, number>>({});
  const [showDiagResult, setShowDiagResult] = useState(false);

  const totalDiagScore = Object.values(diagAnswers).reduce((a, b) => a + b, 0);
  const answeredAllDiag = Object.keys(diagAnswers).length === DIAGNOSTIC_QUESTIONS.length;

  const getRecommendedPlan = () => {
    if (totalDiagScore >= 5) {
      return {
        planId: '4week' as const,
        startRoute: '/start/electricity-basics',
        title: '표준 4주 완성 과정 추천! (전기 기초부터 빠르게 출발)',
        desc: '기본 연산 감각이 탄탄하십니다! [전기 기초] 시각화로 감을 잡은 뒤 바로 3과목과 CBT로 진입하세요.',
      };
    }
    if (totalDiagScore >= 3) {
      return {
        planId: '6week' as const,
        startRoute: '/start/math-basics?lesson=math-4',
        title: '여유 6주 노베이스 과정 추천! (단위 변환·이항부터 점검)',
        desc: '단위 변환(mA·kΩ)과 공식 변형만 다듬으면 점수가 급상승합니다. 6주 플랜으로 안정적인 70점+를 노리세요.',
      };
    }
    return {
      planId: '8week' as const,
      startRoute: '/start/math-basics',
      title: '든든 8주 완전 노베이스 과정 추천! (기초 수학 1강부터 차근차근)',
      desc: '걱정하지 마세요! 분수·비례식부터 쉬운 일상 비유로 하나씩 알려드립니다. 기초 수학 1단원부터 편안하게 시작하세요.',
    };
  };

  const activePlan = ROADMAP_PLANS.find((p) => p.id === selectedPlanId) ?? ROADMAP_PLANS[0];

  const ohmPreviewExample = {
    problemTitle: '전압이 10V이고 저항이 5Ω일 때 전류는 몇 A인가?',
    steps: [
      { stepNum: 1, stepLabel: '1. 문제 이해', content: '전압은 10V, 저항은 5Ω이며 미지수인 전류(I)를 구하는 문제입니다.' },
      { stepNum: 2, stepLabel: '2. 공식 선택', content: '전압·저항·전류 관계이므로 옴의 법칙 V = I × R 을 사용합니다.' },
      { stepNum: 3, stepLabel: '3. 문자 정리', content: '전류 I만 남기기 위해 I = V / R 로 바꾼다.' },
      { stepNum: 4, stepLabel: '4. 숫자 대입', content: 'I = 10 / 5' },
      { stepNum: 5, stepLabel: '5. 계산', content: 'I = 2' },
      { stepNum: 6, stepLabel: '6. 단위 확인', content: '전류의 단위는 A(암페어)이므로 최종 정답은 2A입니다.', highlight: '② 2A' },
    ],
    finalAnswer: '② 2A',
  };

  return (
    <div className="space-y-12">
      {/* HERO SECTION: 비대칭 도면 아틀리에 히어로 */}
      <section className="rounded-3xl blueprint-grid text-white p-6 sm:p-10 lg:p-12 border border-slate-800 shadow-xl relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/35 text-amber-300 text-xs font-mono-tech font-semibold">
              <Zap className="w-3.5 h-3.5" />
              완전 노베이스 · 수포자 맞춤 전기기능사 필기 플랫폼
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-[1.2] tracking-tight">
              어려운 전공 용어·공식부터
              <br />
              외우지 마세요.{' '}
              <span className="text-amber-400 underline decoration-amber-400/40 underline-offset-8">
                기초 수학·그림 비유
              </span>
              부터 합격까지 안내합니다.
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
              전기 비전공자와 수학이 낯선 성인 학습자를 위해 과목 진입 전{' '}
              <strong className="text-white">[기초 수학 8강]</strong>과{' '}
              <strong className="text-white">[전기 기초 8강]</strong>을 먼저 배치했습니다. 모든 단원은{' '}
              <span className="text-amber-300 font-semibold">
                쉬운 설명 → 그림·비유 → 핵심 개념 → 6단계 계산 풀이 → 확인 문제
              </span>{' '}
              순서로 진행됩니다.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/start/math-basics"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-display font-bold text-sm sm:text-base shadow-lg transition"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>노베이스 첫걸음 · 기초 수학 시작하기</span>
              </Link>
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm transition"
              >
                <span>내 학습 대시보드</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => {
                  loadDemoProgressData();
                  navigate('/dashboard');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-3.5 rounded-2xl bg-teal-500/20 hover:bg-teal-500/30 border border-teal-400/40 text-teal-200 text-xs font-bold transition cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>샘플 학습데이터 채워서 둘러보기</span>
              </button>
            </div>
          </div>

          {/* 우측 시험 핵심 요약 도면 카드 */}
          <div className="lg:col-span-5 bg-[#081220]/90 border border-slate-700/80 rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-mono-tech text-amber-300 font-bold uppercase">
                EXAM BLUEPRINT SPEC
              </span>
              <span className="text-[11px] px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 font-semibold">
                최신 KEC 반영
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                <div className="text-xs text-slate-400">시험 방식 · 문항</div>
                <div className="text-lg font-display font-bold text-white mt-0.5">
                  4지선다 {examStandard.questionCount}문항
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">CBT 컴퓨터 시험</div>
              </div>
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                <div className="text-xs text-slate-400">시험 시간 · 합격선</div>
                <div className="text-lg font-display font-bold text-amber-400 mt-0.5">
                  {examStandard.durationMinutes}분 / {examStandard.passingScore}점 이상
                </div>
                <div className="text-[11px] text-teal-300 mt-0.5">
                  안정권 목표: {examStandard.recommendedTargetScore}점+
                </div>
              </div>
            </div>

            <div className="space-y-2 text-xs text-slate-300 bg-white/5 p-3.5 rounded-xl border border-white/10">
              <div className="font-bold text-white flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-amber-400" />
                권장 5단계 합격 흐름
              </div>
              <div className="flex flex-wrap items-center gap-1.5 font-mono-tech text-[11px] text-slate-200 pt-1">
                <span className="px-2 py-1 rounded bg-amber-500/20 text-amber-300">① 기초수학</span>
                <span>→</span>
                <span className="px-2 py-1 rounded bg-amber-500/20 text-amber-300">② 전기기초</span>
                <span>→</span>
                <span className="px-2 py-1 rounded bg-white/10">③ 이론·기기·설비</span>
                <span>→</span>
                <span className="px-2 py-1 rounded bg-white/10">④ 문제은행</span>
                <span>→</span>
                <span className="px-2 py-1 rounded bg-teal-500/25 text-teal-200">⑤ 실전CBT</span>
              </div>
            </div>

            <p className="text-[11px] text-slate-400 leading-relaxed">
              ※ {examStandard.noticeBanner}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2: 30초 출발점 진단 테스트 */}
      <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono-tech font-bold text-amber-700 bg-amber-100 px-2.5 py-1 rounded-md">
              STEP 0 · 맞춤 출발점 진단
            </span>
            <h2 className="font-display text-2xl font-bold text-slate-900 mt-2">
              어디서부터 시작할지 막막하신가요? 3문항으로 내 출발점을 찾아보세요
            </h2>
          </div>
          <span className="text-xs text-slate-500">진단 결과에 따라 4주 / 6주 / 8주 로드맵을 자동 설정합니다</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {DIAGNOSTIC_QUESTIONS.map((dq, idx) => (
            <div key={dq.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 space-y-3">
              <div className="text-xs font-mono-tech font-bold text-slate-500">Q0{idx + 1}</div>
              <p className="text-sm font-bold text-slate-900 leading-snug">{dq.question}</p>
              <div className="space-y-2">
                {dq.options.map((opt) => {
                  const selected = diagAnswers[dq.id] === opt.score;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => {
                        setDiagAnswers((prev) => ({ ...prev, [dq.id]: opt.score }));
                        setShowDiagResult(false);
                      }}
                      className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                        selected
                          ? 'bg-[#0b192c] text-white border-[#0b192c]'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
          <button
            type="button"
            disabled={!answeredAllDiag}
            onClick={() => {
              const rec = getRecommendedPlan();
              setSelectedPlanId(rec.planId);
              setShowDiagResult(true);
            }}
            className={`px-6 py-3 rounded-xl font-bold text-sm transition cursor-pointer ${
              answeredAllDiag
                ? 'bg-[#0b192c] hover:bg-slate-800 text-white'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            {answeredAllDiag ? '내 맞춤 학습 경로 확인하기' : '3문항을 모두 선택해 주세요'}
          </button>

          {showDiagResult && (
            <div className="flex-1 p-4 rounded-2xl bg-teal-50 border border-teal-300 flex flex-wrap items-center justify-between gap-4 animate-rise">
              <div>
                <div className="text-sm font-display font-bold text-teal-950">
                  🎯 {getRecommendedPlan().title}
                </div>
                <p className="text-xs text-teal-800 mt-0.5">{getRecommendedPlan().desc}</p>
              </div>
              <Link
                to={getRecommendedPlan().startRoute}
                className="px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold shrink-0"
              >
                추천 단원으로 바로 출발 →
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 3: 전체 5단계 커리큘럼 카드 (선행 2과정 + 정규 3과목 구분 표시) */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <span className="text-xs font-mono-tech font-bold text-slate-500 uppercase">
              CURRICULUM ARCHITECTURE
            </span>
            <h2 className="font-display text-2xl font-bold text-slate-900 mt-1">
              선행 보조 과정(노베이스 필수) + 국가자격 정규 3과목
            </h2>
          </div>
          <span className="text-xs text-slate-500">
            ※ 선행 2과정은 본 시험 과목을 이해하기 위한 학습 보조 과정입니다.
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {SUBJECTS.map((sub) => {
            const isPre = sub.category === 'prerequisite';
            return (
              <Link
                key={sub.id}
                to={sub.routePath}
                className={`group rounded-2xl p-5 border transition flex flex-col justify-between hover:-translate-y-0.5 ${
                  isPre
                    ? 'bg-amber-50/70 border-amber-300/80 hover:border-amber-500'
                    : 'bg-white border-slate-200 hover:border-slate-400 shadow-2xs'
                }`}
              >
                <div className="space-y-2.5">
                  <span
                    className={`inline-block text-[11px] font-mono-tech font-bold px-2.5 py-0.5 rounded-md ${
                      isPre
                        ? 'bg-amber-500 text-slate-950'
                        : 'bg-[#0b192c] text-white'
                    }`}
                  >
                    {sub.badgeText}
                  </span>
                  <h3 className="font-display text-lg font-bold text-slate-900 group-hover:text-amber-700 transition">
                    {sub.name}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{sub.summary}</p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-200/70 flex items-center justify-between text-xs font-bold text-slate-800">
                  <span>{sub.targetAudienceNote}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* SECTION 4: 기획서 6-2 & 7장 핵심 차별화 라이브 체험 (그림으로 배우는 전기 + 6단계 계산 풀이) */}
      <section className="space-y-5">
        <div>
          <span className="text-xs font-mono-tech font-bold text-teal-700 bg-teal-100 px-2.5 py-1 rounded-md">
            LIVE PREVIEW · 차별화된 학습 방식 체험
          </span>
          <h2 className="font-display text-2xl font-bold text-slate-900 mt-2">
            그림으로 먼저 만져보고, 6단계 풀이로 끝까지 직접 계산합니다
          </h2>
        </div>

        <ElectricVisualizer
          type="water-ohm"
          caption="초보자에게 공식부터 들이밀지 않습니다. 먼저 수압(전압)과 파이프 좁기(저항)를 조절하며 전류 흐름을 눈으로 체득합니다."
        />

        <StepSolverCard
          data={ohmPreviewExample}
          badgeLabel="기획서 7장 표준 · 옴의 법칙 6단계 계산 화면"
        />
      </section>

      {/* SECTION 5: 4주 / 6주 / 8주 권장 학습 로드맵 */}
      <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 flex items-center gap-2">
              <Clock className="w-6 h-6 text-amber-500" />
              내 속도에 맞추는 4주 · 6주 · 8주 합격 로드맵
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              하루 2시간 기준 4주가 기본이지만, 완전 노베이스 학습자는 6~8주로 여유 있게 조절할 수 있습니다.
            </p>
          </div>

          <div className="flex gap-1.5 bg-slate-100 p-1 rounded-xl">
            {ROADMAP_PLANS.map((plan) => (
              <button
                key={plan.id}
                type="button"
                onClick={() => setSelectedPlanId(plan.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                  selectedPlanId === plan.id
                    ? 'bg-[#0b192c] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {plan.id === '4week' ? '4주 표준' : plan.id === '6week' ? '6주 노베이스' : '8주 여유'}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
          <div>
            <strong className="text-slate-900">{activePlan.label}</strong> · {activePlan.targetLearner}
          </div>
          <span className="font-mono-tech font-semibold text-amber-800 bg-amber-100 px-3 py-1 rounded-lg">
            {activePlan.dailyTime}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {activePlan.weeks.map((wk) => (
            <div
              key={wk.period}
              className="p-5 rounded-2xl border border-slate-200 bg-white flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <span className="inline-block font-mono-tech text-xs font-bold px-2.5 py-0.5 rounded bg-[#0b192c] text-amber-300">
                  {wk.period}
                </span>
                <h3 className="font-display font-bold text-base text-slate-900">{wk.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{wk.goal}</p>
              </div>
              <div className="pt-3 border-t border-slate-100 space-y-2">
                <div className="text-[11px] font-mono-tech text-teal-800 bg-teal-50 px-2.5 py-1.5 rounded-lg">
                  ⏱ {wk.dailySplit}
                </div>
                <Link
                  to={wk.linkedRoute}
                  className="inline-flex items-center gap-1 text-xs font-bold text-slate-800 hover:text-amber-600"
                >
                  <span>해당 과정 바로가기</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3">
            <Lightbulb className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
            <div className="text-xs text-slate-600">
              <strong className="text-slate-900 block mb-0.5">문제 ↔ 강의 원클릭 연결</strong>
              문제를 틀리면 정답만 보지 않고 해당 개념 강의와 공식 사전으로 즉시 이동합니다.
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3">
            <Calculator className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
            <div className="text-xs text-slate-600">
              <strong className="text-slate-900 block mb-0.5">공식 암기 카드 & 계산 연습기</strong>
              16개 핵심 공식의 기호·단위·예외 조건과 숫자 대입 계산기를 제공합니다.
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div className="text-xs text-slate-600">
              <strong className="text-slate-900 block mb-0.5">최신 KEC & 2단계 기술 검수</strong>
              개정 전 구 규정 함정을 표시하고 최신 한국전기설비규정 수치를 반영했습니다.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
