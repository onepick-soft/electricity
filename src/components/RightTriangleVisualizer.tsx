import React, { useState } from 'react';
import { Compass, Sparkles } from 'lucide-react';

// 노베이스 전용 3:4:5 직각삼각형 & 코사인(C자)·사인(S자) 시각화 도형
export const RightTriangleVisualizer: React.FC = () => {
  const [mode, setMode] = useState<'pythagoras' | 'cos' | 'sin'>('cos');

  return (
    <div className="rounded-2xl bg-[#0b192c] text-white p-5 sm:p-6 border border-slate-700 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-mono-tech font-bold text-amber-300 flex items-center gap-1.5">
          <Compass className="w-4 h-4" />
          그림으로 10초 이해 · 3 : 4 : 5 직각삼각형과 C자(cos) · S자(sin) 비법
        </span>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setMode('pythagoras')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition ${
              mode === 'pythagoras'
                ? 'bg-amber-500 text-slate-950'
                : 'bg-white/10 text-slate-200 hover:bg-white/15'
            }`}
          >
            ① 3·4·5 길이 원리
          </button>
          <button
            type="button"
            onClick={() => setMode('cos')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition ${
              mode === 'cos'
                ? 'bg-teal-400 text-slate-950'
                : 'bg-white/10 text-slate-200 hover:bg-white/15'
            }`}
          >
            ② cosθ = C자 (4÷5)
          </button>
          <button
            type="button"
            onClick={() => setMode('sin')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition ${
              mode === 'sin'
                ? 'bg-rose-400 text-slate-950'
                : 'bg-white/10 text-slate-200 hover:bg-white/15'
            }`}
          >
            ③ sinθ = S자 (3÷5)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        {/* 직각삼각형 도형 SVG */}
        <div className="md:col-span-6 bg-[#07111e] rounded-2xl p-4 border border-white/10">
          <svg viewBox="0 0 340 215" className="w-full h-auto select-none">
            {/* 삼각형 바탕 */}
            <polygon
              points="45,175 265,175 265,45"
              fill="#EAB308"
              fillOpacity="0.08"
              stroke="#475569"
              strokeWidth="2"
            />

            {/* 직각(90°) 표시 */}
            <polyline
              points="247,175 247,157 265,157"
              fill="none"
              stroke="#94A3B8"
              strokeWidth="2"
            />

            {/* 각도 θ 부채꼴 표시 */}
            <path
              d="M 88 175 A 43 43 0 0 0 80 154"
              fill="none"
              stroke="#FBBF24"
              strokeWidth="2.5"
            />
            <text x="97" y="166" fill="#FDE68A" fontSize="14" fontWeight="800">
              θ
            </text>

            {/* 대각선 (빗변 5) */}
            <line
              x1="45"
              y1="175"
              x2="265"
              y2="45"
              stroke={mode === 'pythagoras' ? '#F59E0B' : mode === 'cos' ? '#2DD4BF' : '#FB7185'}
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <text x="132" y="96" fill="#FBBF24" fontSize="15" fontWeight="800" textAnchor="middle">
              대각선(빗변) = 5
            </text>
            <text x="132" y="113" fill="#94A3B8" fontSize="11" textAnchor="middle">
              (전체 크기)
            </text>

            {/* 밑변 (가로 4) */}
            <line
              x1="45"
              y1="175"
              x2="265"
              y2="175"
              stroke={mode === 'cos' ? '#2DD4BF' : mode === 'pythagoras' ? '#38BDF8' : '#64748B'}
              strokeWidth={mode === 'cos' || mode === 'pythagoras' ? '4.5' : '2.5'}
              strokeLinecap="round"
            />
            <text x="155" y="198" fill="#5EEAD4" fontSize="14" fontWeight="800" textAnchor="middle">
              가로(밑변) = 4 (실제 일하는 힘)
            </text>

            {/* 높이 (세로 3) */}
            <line
              x1="265"
              y1="45"
              x2="265"
              y2="175"
              stroke={mode === 'sin' ? '#FB7185' : mode === 'pythagoras' ? '#38BDF8' : '#64748B'}
              strokeWidth={mode === 'sin' || mode === 'pythagoras' ? '4.5' : '2.5'}
              strokeLinecap="round"
            />
            <text x="302" y="108" fill="#FDA4AF" fontSize="14" fontWeight="800" textAnchor="middle">
              세로 = 3
            </text>
            <text x="302" y="124" fill="#94A3B8" fontSize="10" textAnchor="middle">
              (높이)
            </text>

            {/* C자 화살표 (cosθ = 빗변 → 밑변) */}
            {mode === 'cos' && (
              <g>
                <path
                  d="M 155 110 C 65 132, 62 162, 160 164"
                  fill="none"
                  stroke="#2DD4BF"
                  strokeWidth="3.5"
                  strokeDasharray="6 4"
                />
                <polygon points="168,164 155,158 155,170" fill="#2DD4BF" />
                <text x="122" y="146" fill="#5EEAD4" fontSize="16" fontWeight="900">
                  C자!
                </text>
              </g>
            )}

            {/* S자 화살표 (sinθ = 빗변 → 높이) */}
            {mode === 'sin' && (
              <g>
                <path
                  d="M 95 142 C 155 105, 220 75, 252 68 L 252 145"
                  fill="none"
                  stroke="#FB7185"
                  strokeWidth="3.5"
                  strokeDasharray="6 4"
                />
                <polygon points="252,154 246,141 258,141" fill="#FB7185" />
                <text x="208" y="128" fill="#FDA4AF" fontSize="16" fontWeight="900">
                  S자!
                </text>
              </g>
            )}
          </svg>
        </div>

        {/* 우측 쉬운 말 해설 */}
        <div className="md:col-span-6 space-y-3">
          {mode === 'pythagoras' && (
            <div className="p-4 rounded-xl bg-amber-500/15 border border-amber-400/35 space-y-2">
              <div className="text-sm font-bold text-amber-300">
                ① 가로 4칸, 세로 3칸이면 대각선은 무조건 5칸!
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                가로(4×4=16) + 세로(3×3=9) = 25 → 무엇을 두 번 곱하면 25일까요? 바로 <strong>5</strong>!
                <br />
                2배로 키운 <strong>6 : 8 : 10</strong> 세트도 시험에 똑같이 나옵니다.
              </p>
            </div>
          )}

          {mode === 'cos' && (
            <div className="p-4 rounded-xl bg-teal-500/15 border border-teal-400/35 space-y-2">
              <div className="text-sm font-bold text-teal-300">
                ② cos(코사인) = 알파벳 “C”를 감싸 그리듯 대각선(5) → 가로(4)!
              </div>
              <div className="font-mono-tech text-xl font-bold text-white">
                cosθ = 4 ÷ 5 = 0.8 (80%)
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                전체 대각선 힘(5) 중에서 실제로 앞으로 나아간 가로 힘(4)의 비율이 바로 <strong>역률(cosθ)</strong>입니다!
              </p>
            </div>
          )}

          {mode === 'sin' && (
            <div className="p-4 rounded-xl bg-rose-500/15 border border-rose-400/35 space-y-2">
              <div className="text-sm font-bold text-rose-300">
                ③ sin(사인) = 필기체 “S”를 그리듯 대각선(5) → 세로(3)!
              </div>
              <div className="font-mono-tech text-xl font-bold text-white">
                sinθ = 3 ÷ 5 = 0.6 (60%)
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                대각선(5)을 분모에 두고, 각도 θ 맞은편에 서 있는 세로 높이(3)를 분자에 올리면 됩니다!
              </p>
            </div>
          )}

          <div className="p-3.5 rounded-xl bg-white/5 border border-white/15 text-xs text-slate-200 flex items-start gap-2 leading-relaxed">
            <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>
              <strong className="text-amber-300">노베이스 1초 암기 결론:</strong> 어려운 삼각함수 다 잊으셔도 됩니다!
              시험에서 <strong>cosθ = 0.8</strong>이 보이면 짝꿍 <strong>sinθ = 0.6</strong>, 반대로{' '}
              <strong>cosθ = 0.6</strong>이면 짝꿍 <strong>sinθ = 0.8</strong>만 떠올리면 90%가 풀립니다!
            </span>
          </div>
        </div>
      </div>

      {/* 시험 필수 특수각 5줄 거울 암기표 (0° ~ 90°) */}
      <div className="pt-4 border-t border-white/10 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-mono-tech font-bold text-amber-300">
            📌 각도로 나올 때! 시험장 필수 5줄 거울 암기표 (sin은 커지고 ↗, cos은 거꾸로 작아짐 ↘)
          </span>
        </div>
        <div className="grid grid-cols-5 gap-2 text-center font-mono-tech text-xs">
          {[
            { deg: '0°', sin: '0', cos: '1', note: '평행 힘=0' },
            { deg: '30°', sin: '0.5', cos: '0.866', note: 'sin30°=0.5' },
            { deg: '45°', sin: '0.707', cos: '0.707', note: '둘이 같음' },
            { deg: '60°', sin: '0.866', cos: '0.5', note: 'cos60°=0.5' },
            { deg: '90°', sin: '1', cos: '0', note: '직각 최대!' },
          ].map((row) => (
            <div
              key={row.deg}
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 space-y-1"
            >
              <div className="font-bold text-amber-300 text-sm">{row.deg}</div>
              <div className="text-rose-300">sin {row.sin}</div>
              <div className="text-teal-300">cos {row.cos}</div>
              <div className="text-[10px] text-slate-400 font-sans hidden sm:block">{row.note}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
