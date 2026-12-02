import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  ExternalLink,
  Eye,
  Layers,
  Lightbulb,
  RotateCcw,
  Sparkles,
  ToggleLeft,
  ToggleRight,
} from 'lucide-react';
import { StepCalculation } from '../types';
import { TermText } from './TermText';

// 3로 스위치 예제 바로 안에 첨부되는 인터랙티브 시각 설명 패널
const ThreeWaySwitchInlineAid: React.FC = () => {
  const [open, setOpen] = useState(true);
  const [lampOn, setLampOn] = useState(false);
  const [lowerUp, setLowerUp] = useState(true);
  const [upperUp, setUpperUp] = useState(false);
  const [note, setNote] = useState('아래층이나 위층 스위치를 눌러 전등이 어떻게 바뀌는지 바로 체험해 보세요!');

  const toggle = (where: '아래층' | '위층') => {
    const next = !lampOn;
    if (where === '아래층') setLowerUp((v) => !v);
    else setUpperUp((v) => !v);
    setLampOn(next);
    setNote(`${where} 스위치를 눌렀습니다 → 전등 ${next ? '켜짐(ON)!' : '꺼짐(OFF)'} (반대쪽을 눌러도 다시 바뀝니다)`);
  };

  return (
    <div className="rounded-2xl border border-sky-200 bg-sky-50/70 overflow-hidden">
      <div className="px-4 py-2.5 bg-sky-100/90 border-b border-sky-200 flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-display font-bold text-sky-950 cursor-pointer"
        >
          <Lightbulb className="w-4 h-4 text-amber-600" />
          <span>문제 이해 돕기 · 3로 스위치 그림 & 눌러보기 체험</span>
          {open ? <ChevronUp className="w-4 h-4 text-sky-700" /> : <ChevronDown className="w-4 h-4 text-sky-700" />}
        </button>
        <Link
          to="/start/three-way-switch"
          className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-800 hover:underline"
        >
          <span>전체 큰 화면 보기</span>
          <ExternalLink className="w-3 h-3" />
        </Link>
      </div>

      {open && (
        <div className="p-4 space-y-4 bg-white">
          {/* 1. 계단 상황 그림 */}
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-[#fbfdff] p-2">
            <svg
              viewBox="0 0 760 285"
              className="w-full min-w-[440px] h-auto select-none"
              role="img"
              aria-label="아래층과 위층 두 곳에서 복도 전등 1개를 제어하는 3로 스위치 그림"
            >
              <rect x="10" y="10" width="740" height="265" rx="14" fill="#f4f8fc" />
              <path d="M55 200 H705" stroke="#c6d3df" strokeWidth="5" />
              <path d="M315 200 L355 162 L395 124 L435 86 L475 48" stroke="#9eafc0" strokeWidth="5" fill="none" />
              <g stroke="#9eafc0" strokeWidth="3">
                <path d="M315 200h42M355 162h42M395 124h42M435 86h42" />
              </g>
              <text x="72" y="48" fontSize="20" fontWeight="700" fill="#18324b">아래층</text>
              <text x="592" y="48" fontSize="20" fontWeight="700" fill="#18324b">위층</text>

              <rect x="65" y="112" width="150" height="62" rx="12" fill="#dcecff" stroke="#2878b9" strokeWidth="2" />
              <text x="140" y="138" textAnchor="middle" fontSize="16" fontWeight="700" fill="#18324b">3로 스위치 A</text>
              <text x="140" y="160" textAnchor="middle" fontSize="12" fill="#526579">아래층에서 조작</text>

              <rect x="545" y="112" width="150" height="62" rx="12" fill="#dcecff" stroke="#2878b9" strokeWidth="2" />
              <text x="620" y="138" textAnchor="middle" fontSize="16" fontWeight="700" fill="#18324b">3로 스위치 B</text>
              <text x="620" y="160" textAnchor="middle" fontSize="12" fill="#526579">위층에서 조작</text>

              <path d="M215 143 H280 Q300 143 315 164 L350 200" stroke="#2878b9" strokeWidth="4" fill="none" strokeDasharray="8 6" />
              <path d="M475 48 L505 78 Q520 94 545 143" stroke="#2878b9" strokeWidth="4" fill="none" strokeDasharray="8 6" />

              <g transform="translate(380 220)">
                <circle r="21" fill={lampOn ? '#ffd76a' : '#e2e8f0'} stroke={lampOn ? '#d97706' : '#64748b'} strokeWidth="3" />
                <path d="M-9 24h18M-6 30h12" stroke={lampOn ? '#d97706' : '#64748b'} strokeWidth="3" strokeLinecap="round" />
              </g>
              <text x="380" y="266" textAnchor="middle" fontSize="15" fontWeight="700" fill="#18324b">
                복도 전등 1개 ({lampOn ? '켜짐 ON' : '꺼짐 OFF'})
              </text>
              <text x="380" y="30" textAnchor="middle" fontSize="14" fontWeight="700" fill="#2878b9">
                핵심: &ldquo;두 곳(2개소)&rdquo;에서 전등 1개를 함께 조작!
              </text>
            </svg>
          </div>

          {/* 2. 직접 눌러보기 체험 + 단어 풀이 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="rounded-xl bg-[#0b192c] text-white p-3.5 space-y-2.5">
              <div className="text-[11px] font-mono-tech font-bold text-amber-300">
                직접 눌러서 켜고 끄기 체험
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => toggle('아래층')}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs cursor-pointer"
                >
                  {lowerUp ? <ToggleRight className="w-3.5 h-3.5" /> : <ToggleLeft className="w-3.5 h-3.5" />}
                  <span>아래층 스위치</span>
                </button>
                <button
                  type="button"
                  onClick={() => toggle('위층')}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs cursor-pointer"
                >
                  {upperUp ? <ToggleRight className="w-3.5 h-3.5" /> : <ToggleLeft className="w-3.5 h-3.5" />}
                  <span>위층 스위치</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLampOn(false);
                    setNote('처음 상태(꺼짐)로 되돌렸습니다.');
                  }}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 cursor-pointer"
                  title="초기화"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-xs text-slate-200 leading-relaxed">{note}</p>
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-xs space-y-1.5 text-slate-700">
              <div className="font-bold text-slate-900">장소 수별 스위치 공식 (시험 단골!)</div>
              <div>• <strong>1곳(1개소)</strong>: 단로(일반) 스위치 <strong>1개</strong></div>
              <div className="text-teal-800 font-bold">• 2곳(2개소): 3로 스위치 2개 (양 끝에 1개씩!)</div>
              <div>• <strong>3곳(3개소)</strong>: 양 끝 <strong>3로 2개</strong> + 중간 <strong>4로 1개</strong></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

interface StepSolverCardProps {
  data: StepCalculation;
  badgeLabel?: string;
}

// 기획서 7장 핵심 차별화: 정답만 보여주지 않고 [문제 이해 → 공식 선택 → 문자 정리 → 숫자 대입 → 계산 → 단위 확인] 6단계로 분해 안내
export const StepSolverCard: React.FC<StepSolverCardProps> = ({
  data,
  badgeLabel = '노베이스 6단계 계산 가이드',
}) => {
  const [stepMode, setStepMode] = useState<'all' | 'interactive'>('interactive');
  const [visibleCount, setVisibleCount] = useState<number>(0);

  // 다른 단원이나 다른 예제로 이동할 때 이전 풀이 펼침 상태가 남아있지 않도록 초기화
  useEffect(() => {
    setStepMode('interactive');
    setVisibleCount(0);
  }, [data.problemTitle]);

  const shownSteps = stepMode === 'all' ? data.steps : data.steps.slice(0, visibleCount);
  const isAllRevealed = stepMode === 'all' || visibleCount >= data.steps.length;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
      <div className="bg-[#0b192c] text-white px-5 py-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-mono-tech uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30 mb-1.5">
            <Layers className="w-3.5 h-3.5" />
            {badgeLabel}
          </span>
          <h4 className="text-base sm:text-lg font-bold leading-snug text-slate-50">
            예제: <TermText text={data.problemTitle} />
          </h4>
        </div>

        <div className="flex items-center gap-1.5 bg-slate-800/90 p-1 rounded-lg border border-slate-700 text-xs">
          <button
            type="button"
            onClick={() => {
              setStepMode('interactive');
              setVisibleCount(0);
            }}
            className={`px-3 py-1.5 rounded-md font-semibold transition cursor-pointer ${
              stepMode === 'interactive'
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            한 단계씩 따라하기
          </button>
          <button
            type="button"
            onClick={() => setStepMode('all')}
            className={`px-3 py-1.5 rounded-md font-semibold transition flex items-center gap-1 cursor-pointer ${
              stepMode === 'all'
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            전체 한눈에 보기
          </button>
        </div>
      </div>

      <div className="p-5 space-y-3 paper-grid">
        {data.visualAid === 'three-way-switch' && <ThreeWaySwitchInlineAid />}

        {shownSteps.map((st) => (
          <div
            key={st.stepNum}
            className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white border border-slate-200/90 shadow-2xs animate-rise"
          >
            <div className="shrink-0 flex flex-col items-center">
              <span className="w-7 h-7 rounded-lg bg-[#0b192c] text-amber-400 font-mono-tech text-xs font-bold flex items-center justify-center">
                0{st.stepNum}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-0.5">
                <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                  {st.stepLabel}
                </span>
                {st.highlight && (
                  <span className="text-xs font-mono-tech font-bold px-2 py-0.5 rounded bg-teal-50 text-teal-800 border border-teal-200">
                    {st.highlight}
                  </span>
                )}
              </div>
              <p className="text-sm sm:text-base text-slate-800 font-medium leading-relaxed">
                <TermText text={st.content} />
              </p>
            </div>
          </div>
        ))}

        {!isAllRevealed ? (
          <button
            type="button"
            onClick={() => setVisibleCount((c) => Math.min(data.steps.length, c + 1))}
            className="w-full py-3 px-4 rounded-xl bg-amber-50 hover:bg-amber-100 border-2 border-dashed border-amber-400 text-amber-950 font-bold text-sm flex items-center justify-center gap-2 transition cursor-pointer"
          >
            <span>
              {visibleCount === 0
                ? `1단계 풀이 열어보기 (0/${data.steps.length} · 첫 단계: ${data.steps[0]?.stepLabel})`
                : `다음 단계 확인하기 (${visibleCount}/${data.steps.length} 단계 진행 중 · 다음: ${data.steps[visibleCount]?.stepLabel})`}
            </span>
            <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <div className="mt-3 p-4 rounded-xl bg-teal-50 border border-teal-300 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-6 h-6 text-teal-700 shrink-0" />
              <div>
                <div className="text-xs font-bold text-teal-800 uppercase tracking-wide">
                  최종 계산 결과 & 단위 검산 완료
                </div>
                <div className="text-lg font-display font-bold text-slate-900">
                  정답: <span className="text-teal-800 underline decoration-2">{data.finalAnswer}</span>
                </div>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-900 bg-white px-3 py-1.5 rounded-lg border border-teal-200">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              공식 선택 → 문자 정리 → 대입 → 단위 확인 완료
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
