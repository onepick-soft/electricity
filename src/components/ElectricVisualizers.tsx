import React, { useState } from 'react';
import { Activity, AlertTriangle, CheckCircle2, RefreshCw, ShieldCheck, Sliders, Zap } from 'lucide-react';
import { VisualizerType } from '../types';
import { MagicTriangleSvg } from './MagicTriangleSvg';
import { RightTriangleVisualizer } from './RightTriangleVisualizer';
import {
  ElectronVsCurrentVisualizer,
  KecVoltageConduitVisualizer,
  KecWireColorsVisualizer,
  PoleGuywireSagVisualizer,
  UndergroundDepthVisualizer,
} from './FacilityVisualizers';

interface ElectricVisualizerProps {
  type: VisualizerType;
  caption?: string;
}

// 기획서 6-2장 '그림으로 배우는 전기' 인터랙티브 도면 시뮬레이터 모음
export const ElectricVisualizer: React.FC<ElectricVisualizerProps> = ({ type, caption }) => {
  // 1. 물 흐름 비유 & 옴의 법칙 시뮬레이터 상태
  const [voltage, setVoltage] = useState<number>(12);
  const [resistance, setResistance] = useState<number>(4);

  // 2. 직렬·병렬 회로 상태
  const [circuitMode, setCircuitMode] = useState<'series' | 'parallel'>('parallel');
  const [r1, setR1] = useState<number>(3);
  const [r2, setR2] = useState<number>(6);

  // 3. 단위 변환기 상태
  const [unitValue, setUnitValue] = useState<number>(500);
  const [unitCategory, setUnitCategory] = useState<'mA_A' | 'kOhm_Ohm' | 'uF_F' | 'kW_W'>('mA_A');

  // 4. 교류 정현파 상태
  const [peakV, setPeakV] = useState<number>(311);
  const [freq, setFreq] = useState<number>(60);

  // 5. 3상 Y/Δ 상태
  const [phaseMode, setPhaseMode] = useState<'Y' | 'Delta'>('Y');

  // 6. 변압기 권수비 상태
  const [n1, setN1] = useState<number>(600);
  const [n2, setN2] = useState<number>(20);
  const [v1Input, setV1Input] = useState<number>(6600);

  // 7. 유도전동기 슬립 상태
  const [poles, setPoles] = useState<number>(4);
  const [slipPct, setSlipPct] = useState<number>(4);

  // 8. 누전차단기 & 접지 상태
  const [leakState, setLeakState] = useState<'normal' | 'leaking'>('normal');

  if (type === 'none') {
    return caption ? (
      <div className="rounded-xl bg-[#0b192c] text-amber-300 px-4 py-3.5 text-sm font-mono-tech border border-slate-700 flex items-center gap-2.5">
        <Zap className="w-4 h-4 shrink-0 text-amber-400" />
        <span>{caption}</span>
      </div>
    ) : null;
  }

  if (type === 'magic-triangle') {
    return (
      <MagicTriangleSvg
        triangle={{
          top: { symbol: 'V', label: '전압', unit: 'V (볼트)' },
          bottomLeft: { symbol: 'I', label: '전류', unit: 'A (암페어)' },
          bottomRight: { symbol: 'R', label: '저항', unit: 'Ω (옴)' },
        }}
        title="공식 하나만 외워서 3가지로 돌려쓰는 황금 삼각형 도형 (V = I × R)"
      />
    );
  }

  if (type === 'right-triangle') {
    return <RightTriangleVisualizer />;
  }

  if (type === 'kec-wire-colors') {
    return <KecWireColorsVisualizer />;
  }

  if (type === 'kec-voltage-conduit') {
    return <KecVoltageConduitVisualizer />;
  }

  if (type === 'pole-guywire-sag') {
    return <PoleGuywireSagVisualizer />;
  }

  if (type === 'underground-depth') {
    return <UndergroundDepthVisualizer />;
  }

  if (type === 'electron-vs-current') {
    return <ElectronVsCurrentVisualizer />;
  }

  // ========== 1. 옴의 법칙 & 수압 비유 ==========
  if (type === 'water-ohm') {
    const currentI = +(voltage / resistance).toFixed(2);
    const powerW = +(voltage * currentI).toFixed(1);
    const speedClass =
      currentI >= 4 ? 'wire-flow-fast' : currentI >= 1.8 ? 'wire-flow-medium' : 'wire-flow-slow';
    const tankHeightPct = Math.min(92, Math.max(20, (voltage / 24) * 90));

    return (
      <div className="rounded-2xl overflow-hidden border border-slate-800 blueprint-grid text-white shadow-lg">
        <div className="px-5 py-3.5 border-b border-white/10 flex flex-wrap items-center justify-between gap-2 bg-black/20">
          <div className="flex items-center gap-2">
            <Sliders className="w-4 h-4 text-amber-400" />
            <span className="font-display font-bold text-sm tracking-tight">
              인터랙티브 실험실 · 물탱크 수압(전압)과 파이프 저항 시뮬레이터
            </span>
          </div>
          <span className="font-mono-tech text-xs px-2.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-400/30">
            I = V ÷ R = {voltage}V ÷ {resistance}Ω = {currentI}A
          </span>
        </div>

        <div className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7 bg-[#081220]/90 rounded-xl p-4 border border-white/10">
            <svg viewBox="0 0 460 210" className="w-full h-auto">
              {/* 물탱크 (전원 V 비유) */}
              <rect x="24" y="25" width="64" height="150" rx="6" fill="#0f233d" stroke="#47668d" strokeWidth="2" />
              <rect
                x="26"
                y={173 - (146 * tankHeightPct) / 100}
                width="60"
                height={(146 * tankHeightPct) / 100}
                rx="4"
                fill="#0284c7"
                opacity="0.75"
              />
              <text x="56" y="18" textAnchor="middle" fill="#fbbf24" fontSize="11" fontWeight="700">
                수압(전압) {voltage}V
              </text>

              {/* 상단·하단 배선 루프 */}
              <path
                d="M 88 55 L 395 55 L 395 160 L 88 160"
                fill="none"
                stroke="#1e3a5f"
                strokeWidth="8"
                strokeLinecap="round"
              />
              {/* 전류 이동 애니메이션 점선 */}
              <path
                d="M 88 55 L 395 55 L 395 160 L 88 160"
                fill="none"
                stroke="#f59e0b"
                strokeWidth="4"
                className={speedClass}
              />

              {/* 상단 저항(좁아지는 파이프 구간) */}
              <rect
                x="185"
                y={40 + Math.min(10, resistance)}
                width="90"
                height={Math.max(12, 32 - resistance * 1.6)}
                rx="4"
                fill="#1e293b"
                stroke="#f87171"
                strokeWidth="2"
              />
              <text x="230" y="32" textAnchor="middle" fill="#fca5a5" fontSize="11" fontWeight="700">
                방해꾼 저항 R = {resistance}Ω
              </text>

              {/* 우측 전구 부하 (소비전력 P = V × I) */}
              <text x="395" y="42" textAnchor="middle" fill="#fde68a" fontSize="10.5" fontWeight="700">
                💡 전구(소비전력 P)
              </text>
              <circle
                cx="395"
                cy="108"
                r="26"
                fill="#fbbf24"
                opacity={Math.min(0.95, 0.18 + currentI * 0.14)}
              />
              <circle cx="395" cy="108" r="20" fill="#fef08a" stroke="#f59e0b" strokeWidth="2.5" />
              <text x="395" y="112" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="800">
                {powerW}W
              </text>
              <text x="395" y="182" textAnchor="middle" fill="#fcd34d" fontSize="10" fontWeight="700">
                P = {voltage}V × {currentI}A
              </text>

              {/* 중앙 전류 판독기 */}
              <rect x="155" y="92" width="150" height="44" rx="8" fill="#0f2942" stroke="#14b8a6" strokeWidth="1.5" />
              <text x="230" y="110" textAnchor="middle" fill="#99f6e4" fontSize="10">
                실시간 흐르는 전류 세기
              </text>
              <text x="230" y="128" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800">
                I = {currentI} A (암페어)
              </text>
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-amber-300 font-bold">① 전압 V (밀어주는 압력)</span>
                <span className="font-mono-tech font-bold text-white">{voltage} V</span>
              </div>
              <input
                type="range"
                min={2}
                max={24}
                step={2}
                value={voltage}
                onChange={(e) => setVoltage(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
              <p className="text-xs text-slate-300 mt-1">전압을 높일수록 전류 방울이 빠르게 달립니다.</p>
            </div>

            <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-rose-300 font-bold">② 저항 R (통로 좁기·방해꾼)</span>
                <span className="font-mono-tech font-bold text-white">{resistance} Ω</span>
              </div>
              <input
                type="range"
                min={1}
                max={12}
                step={1}
                value={resistance}
                onChange={(e) => setResistance(Number(e.target.value))}
                className="w-full accent-rose-400 cursor-pointer"
              />
              <p className="text-xs text-slate-300 mt-1">저항을 키울수록 통로가 좁아져 전류가 줄어듭니다.</p>
            </div>

            <div className="p-3.5 rounded-xl bg-amber-500/15 border border-amber-400/35 space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-amber-300 font-bold">③ 💡 오른쪽 노란 원 = 전구 소비전력 (P)</span>
                <span className="font-mono-tech font-bold text-white">{powerW} W</span>
              </div>
              <div className="text-xs font-mono-tech text-teal-200">
                P = V × I = {voltage}V × {currentI}A = {powerW}W
              </div>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                전압과 전류를 곱한 값(와트 W)으로, 숫자가 클수록 전구가 더 밝게 빛납니다!
              </p>
            </div>
          </div>
        </div>
        {caption && (
          <div className="px-5 py-2.5 bg-black/30 text-xs text-slate-300 border-t border-white/10">
            💡 {caption}
          </div>
        )}
      </div>
    );
  }

  // ========== 2. 직렬 vs 병렬 회로 시뮬레이터 ==========
  if (type === 'series-parallel') {
    const supplyV = 12;
    const totalR =
      circuitMode === 'series' ? r1 + r2 : +((r1 * r2) / (r1 + r2)).toFixed(2);
    const totalI = +(supplyV / totalR).toFixed(2);
    const i1 = circuitMode === 'series' ? totalI : +(supplyV / r1).toFixed(2);
    const i2 = circuitMode === 'series' ? totalI : +(supplyV / r2).toFixed(2);

    return (
      <div className="rounded-2xl overflow-hidden border border-slate-800 blueprint-grid text-white shadow-lg">
        <div className="px-5 py-3.5 border-b border-white/10 flex flex-wrap items-center justify-between gap-2 bg-black/25">
          <span className="font-display font-bold text-sm">
            직렬(외길) vs 병렬(두 갈래길) 회로 비교 시뮬레이터 (전원 12V 고정)
          </span>
          <div className="flex gap-1.5 bg-slate-900 p-1 rounded-lg border border-slate-700">
            <button
              type="button"
              onClick={() => setCircuitMode('series')}
              className={`px-3 py-1 rounded text-xs font-bold cursor-pointer ${
                circuitMode === 'series' ? 'bg-amber-500 text-slate-950' : 'text-slate-300'
              }`}
            >
              직렬 연결 (전류 일정)
            </button>
            <button
              type="button"
              onClick={() => setCircuitMode('parallel')}
              className={`px-3 py-1 rounded text-xs font-bold cursor-pointer ${
                circuitMode === 'parallel' ? 'bg-teal-400 text-slate-950' : 'text-slate-300'
              }`}
            >
              병렬 연결 (전압 일정)
            </button>
          </div>
        </div>

        <div className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7 bg-[#081220]/90 rounded-xl p-4 border border-white/10">
            {circuitMode === 'series' ? (
              <svg viewBox="0 0 420 180" className="w-full h-auto">
                <path
                  d="M 50 140 L 50 45 L 370 45 L 370 140 Z"
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="3.5"
                  className="wire-flow-medium"
                />
                <rect x="28" y="75" width="44" height="34" rx="6" fill="#0f2942" stroke="#fbbf24" strokeWidth="2" />
                <text x="50" y="96" textAnchor="middle" fill="#fbbf24" fontSize="12" fontWeight="700">12V</text>

                <rect x="125" y="28" width="75" height="34" rx="6" fill="#1e293b" stroke="#93c5fd" strokeWidth="2" />
                <text x="162" y="49" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">R1 = {r1}Ω</text>

                <rect x="235" y="28" width="75" height="34" rx="6" fill="#1e293b" stroke="#93c5fd" strokeWidth="2" />
                <text x="272" y="49" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700">R2 = {r2}Ω</text>

                <text x="210" y="115" textAnchor="middle" fill="#fde68a" fontSize="13" fontWeight="700">
                  외길이므로 어디서나 전류 동일: I = {totalI}A
                </text>
              </svg>
            ) : (
              <svg viewBox="0 0 420 180" className="w-full h-auto">
                <path d="M 55 150 L 55 30 L 365 30 L 365 150 Z" fill="none" stroke="#14b8a6" strokeWidth="3.5" className="wire-flow-fast" />
                <path d="M 150 90 L 365 90" fill="none" stroke="#14b8a6" strokeWidth="3" className="wire-flow-medium" />
                <line x1="150" y1="30" x2="150" y2="150" stroke="#14b8a6" strokeWidth="3" />

                <rect x="30" y="73" width="50" height="34" rx="6" fill="#0f2942" stroke="#fbbf24" strokeWidth="2" />
                <text x="55" y="94" textAnchor="middle" fill="#fbbf24" fontSize="12" fontWeight="700">12V</text>

                <rect x="220" y="14" width="90" height="32" rx="6" fill="#1e293b" stroke="#5eead4" strokeWidth="2" />
                <text x="265" y="34" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">
                  R1={r1}Ω ({i1}A)
                </text>

                <rect x="220" y="74" width="90" height="32" rx="6" fill="#1e293b" stroke="#5eead4" strokeWidth="2" />
                <text x="265" y="94" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">
                  R2={r2}Ω ({i2}A)
                </text>

                <text x="255" y="138" textAnchor="middle" fill="#99f6e4" fontSize="12" fontWeight="700">
                  두 갈래 전압 동일(12V) · 전체 전류 = {i1} + {i2} = {totalI}A
                </text>
              </svg>
            )}
          </div>

          <div className="lg:col-span-5 space-y-3">
            <div className="grid grid-cols-2 gap-2.5">
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <label className="text-xs text-slate-300 block mb-1">저항 R1: {r1}Ω</label>
                <input
                  type="range"
                  min={2}
                  max={12}
                  step={1}
                  value={r1}
                  onChange={(e) => setR1(Number(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <label className="text-xs text-slate-300 block mb-1">저항 R2: {r2}Ω</label>
                <input
                  type="range"
                  min={2}
                  max={12}
                  step={1}
                  value={r2}
                  onChange={(e) => setR2(Number(e.target.value))}
                  className="w-full accent-teal-400 cursor-pointer"
                />
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-black/30 border border-white/15 space-y-1.5 text-xs font-mono-tech">
              <div className="flex justify-between">
                <span className="text-slate-300">합성저항 계산식:</span>
                <span className="text-amber-300 font-bold">
                  {circuitMode === 'series'
                    ? `${r1} + ${r2} = ${totalR} Ω`
                    : `(${r1}×${r2}) ÷ (${r1}+${r2}) = ${totalR} Ω`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">전체 전류 I:</span>
                <span className="text-teal-300 font-bold">12V ÷ {totalR}Ω = {totalI} A</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ========== 3. 단위 변환 계단 실습기 ==========
  if (type === 'unit-converter') {
    const configs = {
      mA_A: { label: '전류: mA → A (÷ 1,000)', from: 'mA', to: 'A', factor: 0.001, op: '÷ 1,000' },
      kOhm_Ohm: { label: '저항: kΩ → Ω (× 1,000)', from: 'kΩ', to: 'Ω', factor: 1000, op: '× 1,000' },
      uF_F: { label: '콘덴서: μF → F (× 10⁻⁶)', from: 'μF', to: 'F', factor: 0.000001, op: '÷ 1,000,000' },
      kW_W: { label: '전력: kW → W (× 1,000)', from: 'kW', to: 'W', factor: 1000, op: '× 1,000' },
    };
    const cur = configs[unitCategory];
    const converted =
      unitCategory === 'uF_F'
        ? `${(unitValue * cur.factor).toFixed(6)} ${cur.to} (= ${unitValue} × 10⁻⁶ F)`
        : `${+(unitValue * cur.factor).toFixed(4)} ${cur.to}`;

    return (
      <div className="rounded-2xl border border-slate-800 blueprint-grid text-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-display font-bold text-sm text-amber-300">
            노베이스 단위 변환 연습기 (공식 대입 전 기본 단위로 바꾸기)
          </span>
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(configs) as Array<keyof typeof configs>).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setUnitCategory(k)}
                className={`px-2.5 py-1 rounded text-xs font-bold cursor-pointer ${
                  unitCategory === k ? 'bg-amber-500 text-slate-950' : 'bg-white/10 text-slate-200'
                }`}
              >
                {configs[k].from} → {configs[k].to}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center bg-black/30 p-4 rounded-xl border border-white/10">
          <div>
            <label className="text-xs text-slate-300 block mb-1">문제에 적힌 숫자 입력 ({cur.from})</label>
            <input
              type="number"
              value={unitValue}
              onChange={(e) => setUnitValue(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-600 text-white font-mono-tech font-bold"
            />
          </div>
          <div className="text-center font-mono-tech text-amber-300 font-bold text-sm">
            변환 규칙: {cur.op} ➔
          </div>
          <div className="p-3 rounded-lg bg-teal-500/20 border border-teal-400/40 text-center">
            <div className="text-xs text-teal-200">공식에 넣을 기본 단위 값</div>
            <div className="text-base font-mono-tech font-bold text-white mt-0.5">{converted}</div>
          </div>
        </div>
      </div>
    );
  }

  // ========== 4. 단상 교류 정현파 오실로스코프 ==========
  if (type === 'ac-wave') {
    const rmsV = Math.round(peakV / Math.SQRT2);
    const periodMs = +(1000 / freq).toFixed(2);
    const waveCycles = freq >= 90 ? 3 : freq >= 55 ? 2 : 1;
    const points: string[] = [];
    for (let x = 0; x <= 360; x += 4) {
      const rad = (x / 360) * Math.PI * 2 * waveCycles;
      const amp = (peakV / 380) * 58;
      const y = 80 - Math.sin(rad) * amp;
      points.push(`${x + 30},${y.toFixed(1)}`);
    }

    return (
      <div className="rounded-2xl border border-slate-800 blueprint-grid text-white p-5 space-y-4">
        <div className="flex flex-wrap justify-between items-center gap-2">
          <span className="font-display font-bold text-sm flex items-center gap-2">
            <Activity className="w-4 h-4 text-teal-400" />
            정현파 교류 오실로스코프: 최대값(Vm) vs 실효값(Vm ÷ √2)
          </span>
          <span className="font-mono-tech text-xs text-amber-300">
            주기 T = 1/{freq}s ≈ {periodMs}ms
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-7 bg-[#07111e] rounded-xl p-3 border border-white/10">
            <svg viewBox="0 0 420 160" className="w-full h-auto">
              <line x1="30" y1="80" x2="395" y2="80" stroke="#475569" strokeWidth="1.5" />
              <line x1="30" y1="42" x2="395" y2="42" stroke="#14b8a6" strokeDasharray="5 4" strokeWidth="1.2" />
              <polyline fill="none" stroke="#fbbf24" strokeWidth="3" points={points.join(' ')} />
              <text x="392" y="37" textAnchor="end" fill="#5eead4" fontSize="11" fontWeight="700">
                실효값 V = {rmsV}V (최대값 ÷ √2)
              </text>
              <text x="38" y="22" fill="#fde68a" fontSize="11" fontWeight="700">
                최대값 Vm = {peakV}V
              </text>
            </svg>
          </div>
          <div className="lg:col-span-5 space-y-3">
            <div className="p-3 rounded-xl bg-white/5 border border-white/10">
              <label className="text-xs text-amber-300 font-bold flex justify-between">
                <span>최대값 Vm 조절</span>
                <span>{peakV}V (실효값 ≈ {rmsV}V)</span>
              </label>
              <input
                type="range"
                min={141}
                max={380}
                step={10}
                value={peakV}
                onChange={(e) => setPeakV(Number(e.target.value))}
                className="w-full accent-amber-400 mt-1 cursor-pointer"
              />
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10">
              <label className="text-xs text-teal-300 font-bold flex justify-between">
                <span>주파수 f 조절 (한국 상용 60Hz)</span>
                <span>{freq} Hz</span>
              </label>
              <input
                type="range"
                min={30}
                max={120}
                step={30}
                value={freq}
                onChange={(e) => setFreq(Number(e.target.value))}
                className="w-full accent-teal-400 mt-1 cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ========== 5. 3상 Y결선 vs Δ결선 비교 ==========
  if (type === 'three-phase') {
    return (
      <div className="rounded-2xl border border-slate-800 blueprint-grid text-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-display font-bold text-sm">3상 결선 비교 도해: Y(성형)결선 vs Δ(삼각)결선</span>
          <div className="flex gap-1.5 bg-slate-900 p-1 rounded-lg border border-slate-700">
            <button
              type="button"
              onClick={() => setPhaseMode('Y')}
              className={`px-3 py-1 rounded text-xs font-bold cursor-pointer ${
                phaseMode === 'Y' ? 'bg-amber-500 text-slate-950' : 'text-slate-300'
              }`}
            >
              Y (스타) 결선
            </button>
            <button
              type="button"
              onClick={() => setPhaseMode('Delta')}
              className={`px-3 py-1 rounded text-xs font-bold cursor-pointer ${
                phaseMode === 'Delta' ? 'bg-teal-400 text-slate-950' : 'text-slate-300'
              }`}
            >
              Δ (델타) 결선
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center bg-black/30 p-4 rounded-xl border border-white/10">
          <svg viewBox="0 0 260 165" className="w-full h-auto max-w-xs mx-auto">
            {phaseMode === 'Y' ? (
              <>
                <circle cx="115" cy="90" r="5" fill="#fbbf24" />
                <line x1="115" y1="90" x2="65" y2="35" stroke="#fbbf24" strokeWidth="4" />
                <line x1="115" y1="90" x2="65" y2="145" stroke="#38bdf8" strokeWidth="4" />
                <line x1="115" y1="90" x2="185" y2="90" stroke="#34d399" strokeWidth="4" />
                <line x1="65" y1="35" x2="235" y2="35" stroke="#fbbf24" strokeWidth="2.5" />
                <line x1="65" y1="145" x2="235" y2="145" stroke="#38bdf8" strokeWidth="2.5" />
                <text x="115" y="112" textAnchor="middle" fill="#cbd5e1" fontSize="10">중성점(N)</text>
                <text x="195" y="26" fill="#fde68a" fontSize="11" fontWeight="700">상전압 220V → 선간 380V</text>
              </>
            ) : (
              <>
                <polygon points="125,28 65,135 185,135" fill="none" stroke="#2dd4bf" strokeWidth="4" />
                <line x1="125" y1="28" x2="235" y2="28" stroke="#fbbf24" strokeWidth="2.5" />
                <line x1="185" y1="135" x2="235" y2="135" stroke="#38bdf8" strokeWidth="2.5" />
                <line x1="65" y1="135" x2="235" y2="85" stroke="#34d399" strokeWidth="2.5" />
                <text x="125" y="156" textAnchor="middle" fill="#99f6e4" fontSize="11" fontWeight="700">
                  선간전압 = 상전압 / 선전류 = √3 × 상전류
                </text>
              </>
            )}
          </svg>

          <div className="space-y-2 text-xs sm:text-sm">
            {phaseMode === 'Y' ? (
              <>
                <div className="p-2.5 rounded-lg bg-amber-500/15 border border-amber-400/30 font-bold text-amber-200">
                  Y결선 핵심: 선간전압 Vl = √3 × 상전압 Vp (위상 30° 앞섬)
                </div>
                <p className="text-slate-200">• 선전류(Il)와 상전류(Ip)가 외길이라 똑같습니다 (Il = Ip).</p>
                <p className="text-slate-200">• 중성점 접지가 가능해 아파트·빌딩 배전(380V/220V) 표준으로 씁니다.</p>
              </>
            ) : (
              <>
                <div className="p-2.5 rounded-lg bg-teal-500/15 border border-teal-400/30 font-bold text-teal-200">
                  Δ결선 핵심: 선전류 Il = √3 × 상전류 Ip (위상 30° 뒤짐)
                </div>
                <p className="text-slate-200">• 선간전압(Vl)과 상전압(Vp)이 나란히 걸려 똑같습니다 (Vl = Vp).</p>
                <p className="text-slate-200">• 제3고조파가 삼각형 내부를 순환하여 외부 통신선 유도장해를 줄여줍니다.</p>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ========== 6. 변압기 권수비 시뮬레이터 ==========
  if (type === 'transformer') {
    const ratioA = +(n1 / n2).toFixed(1);
    const v2Out = +(v1Input / ratioA).toFixed(1);

    return (
      <div className="rounded-2xl border border-slate-800 blueprint-grid text-white p-5 space-y-4">
        <div className="flex flex-wrap justify-between items-center gap-2">
          <span className="font-display font-bold text-sm">
            변압기 권수비(a = N1 ÷ N2) 전자유도 실험실
          </span>
          <span className="font-mono-tech text-xs px-2.5 py-1 rounded bg-amber-500/20 text-amber-300">
            권수비 a = {n1} ÷ {n2} = {ratioA}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-6 bg-[#07111e] rounded-xl p-4 border border-white/10">
            <svg viewBox="0 0 360 155" className="w-full h-auto">
              {/* 규소강판 성층 철심 */}
              <rect x="95" y="22" width="170" height="112" rx="8" fill="none" stroke="#64748b" strokeWidth="18" />
              {/* 1차 코일 */}
              <rect x="74" y="42" width="42" height="72" rx="6" fill="#d97706" />
              <text x="95" y="82" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="800">N1:{n1}</text>
              {/* 2차 코일 */}
              <rect x="244" y="50" width="42" height="56" rx="6" fill="#0d9488" />
              <text x="265" y="82" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="800">N2:{n2}</text>

              <text x="38" y="82" textAnchor="middle" fill="#fde68a" fontSize="12" fontWeight="700">{v1Input}V</text>
              <text x="322" y="82" textAnchor="middle" fill="#5eead4" fontSize="13" fontWeight="800">{v2Out}V</text>
              <text x="180" y="82" textAnchor="middle" fill="#cbd5e1" fontSize="10">교번자속 Φ</text>
            </svg>
          </div>
          <div className="lg:col-span-6 space-y-2.5 text-xs">
            <div className="p-3 rounded-xl bg-white/5 border border-white/10">
              <label className="flex justify-between font-bold text-amber-300">
                <span>1차 코일 감은 수 (N1)</span>
                <span>{n1} 회</span>
              </label>
              <input
                type="range"
                min={200}
                max={1200}
                step={100}
                value={n1}
                onChange={(e) => setN1(Number(e.target.value))}
                className="w-full accent-amber-400 mt-1 cursor-pointer"
              />
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10">
              <label className="flex justify-between font-bold text-teal-300">
                <span>2차 코일 감은 수 (N2)</span>
                <span>{n2} 회</span>
              </label>
              <input
                type="range"
                min={10}
                max={100}
                step={10}
                value={n2}
                onChange={(e) => setN2(Number(e.target.value))}
                className="w-full accent-teal-400 mt-1 cursor-pointer"
              />
            </div>
            <div className="p-2.5 rounded-lg bg-black/30 border border-white/10 font-mono-tech text-slate-200 flex justify-between">
              <span>1차 {v1Input}V 인가 시 2차 전압:</span>
              <span className="text-teal-300 font-bold">V2 = {v1Input} ÷ {ratioA} = {v2Out}V</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ========== 7. 유도전동기 슬립 시뮬레이터 ==========
  if (type === 'induction-motor') {
    const syncNs = (120 * 60) / poles;
    const rotorN = Math.round(syncNs * (1 - slipPct / 100));
    const rotorFreq = +((slipPct / 100) * 60).toFixed(1);

    return (
      <div className="rounded-2xl border border-slate-800 blueprint-grid text-white p-5 space-y-4">
        <div className="flex flex-wrap justify-between items-center gap-2">
          <span className="font-display font-bold text-sm">
            3상 유도전동기 회전자계(Ns) & 슬립(s) 속도 계산기 (60Hz 전원)
          </span>
          <div className="flex gap-1.5">
            {[2, 4, 6, 8].map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPoles(p)}
                className={`px-2.5 py-1 rounded text-xs font-bold cursor-pointer ${
                  poles === p ? 'bg-amber-500 text-slate-950' : 'bg-white/10 text-slate-200'
                }`}
              >
                {p}극
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3.5 rounded-xl bg-amber-500/15 border border-amber-400/30">
            <div className="text-xs text-amber-200">동기속도 Ns = 120×60÷{poles}</div>
            <div className="text-xl font-mono-tech font-bold text-white mt-1">{syncNs} rpm</div>
          </div>
          <div className="p-3.5 rounded-xl bg-teal-500/15 border border-teal-400/30">
            <div className="text-xs text-teal-200">실제 회전자 속도 N (슬립 {slipPct}%)</div>
            <div className="text-xl font-mono-tech font-bold text-white mt-1">{rotorN} rpm</div>
          </div>
          <div className="p-3.5 rounded-xl bg-white/10 border border-white/15">
            <div className="text-xs text-slate-300">2차 회전자 주파수 f2 = s·f1</div>
            <div className="text-xl font-mono-tech font-bold text-amber-300 mt-1">{rotorFreq} Hz</div>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-black/30 border border-white/10">
          <label className="text-xs flex justify-between text-slate-200 font-bold mb-1">
            <span>슬립(미끄러짐 비율 s) 조절</span>
            <span>{slipPct}% (소수 {slipPct / 100})</span>
          </label>
          <input
            type="range"
            min={1}
            max={10}
            step={1}
            value={slipPct}
            onChange={(e) => setSlipPct(Number(e.target.value))}
            className="w-full accent-teal-400 cursor-pointer"
          />
        </div>
      </div>
    );
  }

  // ========== 8. 누전차단기(ELB) & 보호접지(PE) 작동 시뮬레이터 ==========
  return (
    <div className="rounded-2xl border border-slate-800 blueprint-grid text-white p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-display font-bold text-sm flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-teal-400" />
          KEC 감전 보호 시뮬레이터: 누전차단기(30mA · 0.03초) & 보호도체(PE 녹-황)
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setLeakState('normal')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer ${
              leakState === 'normal' ? 'bg-teal-400 text-slate-950' : 'bg-white/10 text-slate-200'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            정상 운전 상태
          </button>
          <button
            type="button"
            onClick={() => setLeakState('leaking')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer ${
              leakState === 'leaking' ? 'bg-rose-500 text-white' : 'bg-white/10 text-slate-200'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            누전(35mA) 발생 테스트!
          </button>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-black/35 border border-white/10 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-7 font-mono-tech text-xs space-y-2">
          <div className="flex items-center justify-between p-2.5 rounded bg-white/5">
            <span>전원 나가는 전류 (L 갈색선):</span>
            <span className="font-bold text-amber-300">10.000 A</span>
          </div>
          <div className="flex items-center justify-between p-2.5 rounded bg-white/5">
            <span>전원 돌아오는 전류 (N 청색선):</span>
            <span className="font-bold text-sky-300">
              {leakState === 'normal' ? '10.000 A (차이 0mA)' : '9.965 A (차이 35mA 감지!)'}
            </span>
          </div>
          <div className="flex items-center justify-between p-2.5 rounded bg-white/5">
            <span>보호도체 (PE 녹색-노란색 접지선):</span>
            <span className="font-bold text-lime-300">
              {leakState === 'normal' ? '0 mA (대기 중)' : '35 mA 대지로 안전 방류!'}
            </span>
          </div>
        </div>

        <div className="md:col-span-5">
          {leakState === 'normal' ? (
            <div className="p-4 rounded-xl bg-teal-500/20 border border-teal-400/40 text-center space-y-1">
              <div className="text-sm font-bold text-teal-200">[정상 투입 ON]</div>
              <p className="text-xs text-slate-200">
                왕복 전류 합이 똑같아 영상변류기(ZCT) 출현 전류가 0이므로 가전제품이 안전하게 작동합니다.
              </p>
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-rose-500/25 border border-rose-400 text-center space-y-1.5 animate-rise">
              <div className="text-sm font-bold text-rose-200">⚡ [0.03초 이내 즉시 차단 TRIP!]</div>
              <p className="text-xs text-white">
                정격감도전류(30mA)를 초과한 누설전류 35mA를 감지해 전로를 즉시 차단하여 인체 감전을 완벽히 보호했습니다!
              </p>
              <button
                type="button"
                onClick={() => setLeakState('normal')}
                className="mt-1 inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded bg-white text-slate-900 cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" /> 차단기 복구하기
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
