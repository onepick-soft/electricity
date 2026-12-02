import React, { useEffect, useState } from 'react';
import { CheckCircle2, ChevronRight, Eye, Layers, Sparkles } from 'lucide-react';
import { StepCalculation } from '../types';
import { TermText } from './TermText';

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
