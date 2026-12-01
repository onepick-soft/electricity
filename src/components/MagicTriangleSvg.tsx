import React, { useState } from 'react';
import { Hand } from 'lucide-react';

export interface MagicTriangleData {
  top: { symbol: string; label: string; unit: string };
  bottomLeft: { symbol: string; label: string; unit: string };
  bottomRight: { symbol: string; label: string; unit: string };
}

interface MagicTriangleSvgProps {
  triangle: MagicTriangleData;
  title?: string;
}

// 다운로드.svg의 기하학적 황금 삼각형 도형을 인터랙티브하게 구현한 컴포넌트
export const MagicTriangleSvg: React.FC<MagicTriangleSvgProps> = ({
  triangle,
  title = '손가락으로 가리는 마법의 삼각형 (구할 글자를 직접 클릭해 보세요!)',
}) => {
  const [covered, setCovered] = useState<'top' | 'left' | 'right'>('left');

  const getDerived = () => {
    if (covered === 'top') {
      return {
        target: `${triangle.top.label}(${triangle.top.symbol})`,
        expr: `${triangle.top.symbol} = ${triangle.bottomLeft.symbol} × ${triangle.bottomRight.symbol}`,
        visualHint: `남은 두 글자(${triangle.bottomLeft.symbol}, ${triangle.bottomRight.symbol})가 아래에 나란히 있으므로 곱하기(×)!`,
        operator: '×' as const,
      };
    }
    if (covered === 'left') {
      return {
        target: `${triangle.bottomLeft.label}(${triangle.bottomLeft.symbol})`,
        expr: `${triangle.bottomLeft.symbol} = ${triangle.top.symbol} ÷ ${triangle.bottomRight.symbol}`,
        visualHint: `${triangle.top.symbol}가 위층, ${triangle.bottomRight.symbol}가 아래층에 있으므로 나누기(÷)!`,
        operator: '÷' as const,
      };
    }
    return {
      target: `${triangle.bottomRight.label}(${triangle.bottomRight.symbol})`,
      expr: `${triangle.bottomRight.symbol} = ${triangle.top.symbol} ÷ ${triangle.bottomLeft.symbol}`,
      visualHint: `${triangle.top.symbol}가 위층, ${triangle.bottomLeft.symbol}가 아래층에 있으므로 나누기(÷)!`,
      operator: '÷' as const,
    };
  };

  const derived = getDerived();

  return (
    <div className="rounded-2xl bg-[#0b192c] text-white p-5 sm:p-6 border border-slate-700 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-mono-tech font-bold text-amber-300 flex items-center gap-1.5">
          <Hand className="w-4 h-4" />
          {title}
        </span>
        <span className="text-[11px] font-mono-tech text-slate-400">
          가로선 = 나누기(÷) · 세로선 = 곱하기(×)
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        {/* 기하학적 인터랙티브 SVG 삼각형 도형 */}
        <div className="md:col-span-5 flex flex-col items-center">
          <svg
            viewBox="0 0 320 225"
            className="w-full max-w-[300px] h-auto select-none drop-shadow-md"
            role="img"
            aria-label={`${triangle.top.symbol} = ${triangle.bottomLeft.symbol} × ${triangle.bottomRight.symbol} 공식 삼각형`}
          >
            {/* 1. 위층 삼각형 영역 (클릭 가능) */}
            <g
              onClick={() => setCovered('top')}
              className="cursor-pointer transition-opacity hover:opacity-95"
            >
              <polygon
                points="160,15 95.4,108 224.6,108"
                fill={covered === 'top' ? '#EAB308' : '#EAB308'}
                fillOpacity={covered === 'top' ? '0.92' : '0.12'}
                stroke="#D69E22"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <text
                x="160"
                y={covered === 'top' ? '74' : '79'}
                fontSize="34"
                fontWeight="800"
                fill={covered === 'top' ? '#0b192c' : '#FBBF24'}
                textAnchor="middle"
              >
                {triangle.top.symbol}
              </text>
              <text
                x="160"
                y="97"
                fontSize="11"
                fontWeight="700"
                fill={covered === 'top' ? '#0f172a' : '#CBD5E1'}
                textAnchor="middle"
              >
                {covered === 'top' ? '🖐️ 가림' : `${triangle.top.label}`}
              </text>
            </g>

            {/* 2. 아래 왼쪽 영역 (클릭 가능) */}
            <g
              onClick={() => setCovered('left')}
              className="cursor-pointer transition-opacity hover:opacity-95"
            >
              <polygon
                points="95.4,108 160,108 160,195 35,195"
                fill="#EAB308"
                fillOpacity={covered === 'left' ? '0.92' : '0.10'}
                stroke="#D69E22"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <text
                x="110"
                y="156"
                fontSize="34"
                fontWeight="800"
                fill={covered === 'left' ? '#0b192c' : '#F8FAFC'}
                textAnchor="middle"
              >
                {triangle.bottomLeft.symbol}
              </text>
              <text
                x="110"
                y="179"
                fontSize="11"
                fontWeight="700"
                fill={covered === 'left' ? '#0f172a' : '#CBD5E1'}
                textAnchor="middle"
              >
                {covered === 'left' ? '🖐️ 가림' : triangle.bottomLeft.label}
              </text>
            </g>

            {/* 3. 아래 오른쪽 영역 (클릭 가능) */}
            <g
              onClick={() => setCovered('right')}
              className="cursor-pointer transition-opacity hover:opacity-95"
            >
              <polygon
                points="160,108 224.6,108 285,195 160,195"
                fill="#EAB308"
                fillOpacity={covered === 'right' ? '0.92' : '0.10'}
                stroke="#D69E22"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <text
                x="210"
                y="156"
                fontSize="34"
                fontWeight="800"
                fill={covered === 'right' ? '#0b192c' : '#F8FAFC'}
                textAnchor="middle"
              >
                {triangle.bottomRight.symbol}
              </text>
              <text
                x="210"
                y="179"
                fontSize="11"
                fontWeight="700"
                fill={covered === 'right' ? '#0f172a' : '#CBD5E1'}
                textAnchor="middle"
              >
                {covered === 'right' ? '🖐️ 가림' : triangle.bottomRight.label}
              </text>
            </g>

            {/* 외곽 황금 삼각형 테두리 강조 */}
            <path
              d="M160 15 L35 195 L285 195 Z"
              fill="none"
              stroke="#EAB308"
              strokeWidth="3.2"
              strokeLinejoin="round"
              pointerEvents="none"
            />

            {/* 가로 나누기(÷) 배지 */}
            <circle
              cx="160"
              cy="108"
              r="12"
              fill={derived.operator === '÷' ? '#14b8a6' : '#1e293b'}
              stroke="#D69E22"
              strokeWidth="2"
              pointerEvents="none"
            />
            <text
              x="160"
              y="113"
              fontSize="15"
              fontWeight="800"
              fill={derived.operator === '÷' ? '#042f2e' : '#FBBF24'}
              textAnchor="middle"
              pointerEvents="none"
            >
              ÷
            </text>

            {/* 세로 곱하기(×) 배지 */}
            <circle
              cx="160"
              cy="154"
              r="12"
              fill={derived.operator === '×' ? '#14b8a6' : '#1e293b'}
              stroke="#D69E22"
              strokeWidth="2"
              pointerEvents="none"
            />
            <text
              x="160"
              y="159"
              fontSize="15"
              fontWeight="800"
              fill={derived.operator === '×' ? '#042f2e' : '#FBBF24'}
              textAnchor="middle"
              pointerEvents="none"
            >
              ×
            </text>

            <text
              x="160"
              y="216"
              fontSize="11"
              fill="#94A3B8"
              textAnchor="middle"
              pointerEvents="none"
            >
              구하려는 칸을 눌러 손가락으로 가려보세요
            </text>
          </svg>
        </div>

        {/* 우측: 도출된 공식 + 3가지 빠른 전환 버튼 */}
        <div className="md:col-span-7 space-y-3">
          <div className="p-4 sm:p-5 rounded-xl bg-white/5 border border-white/15 space-y-2">
            <div className="text-xs text-teal-300 font-bold">
              🖐️ 가린 값 (구하려는 값): {derived.target}
            </div>
            <div className="font-mono-tech text-2xl sm:text-3xl font-bold text-amber-300">
              {derived.expr}
            </div>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {derived.visualHint}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 text-xs">
            <button
              type="button"
              onClick={() => setCovered('top')}
              className={`py-2 px-2.5 rounded-xl font-bold border transition cursor-pointer ${
                covered === 'top'
                  ? 'bg-amber-500 text-slate-950 border-amber-300'
                  : 'bg-white/5 text-slate-300 border-white/15 hover:bg-white/10'
              }`}
            >
              {triangle.top.symbol} 구하기
            </button>
            <button
              type="button"
              onClick={() => setCovered('left')}
              className={`py-2 px-2.5 rounded-xl font-bold border transition cursor-pointer ${
                covered === 'left'
                  ? 'bg-amber-500 text-slate-950 border-amber-300'
                  : 'bg-white/5 text-slate-300 border-white/15 hover:bg-white/10'
              }`}
            >
              {triangle.bottomLeft.symbol} 구하기
            </button>
            <button
              type="button"
              onClick={() => setCovered('right')}
              className={`py-2 px-2.5 rounded-xl font-bold border transition cursor-pointer ${
                covered === 'right'
                  ? 'bg-amber-500 text-slate-950 border-amber-300'
                  : 'bg-white/5 text-slate-300 border-white/15 hover:bg-white/10'
              }`}
            >
              {triangle.bottomRight.symbol} 구하기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
