import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight, CheckCircle2, ShieldCheck, Wrench, Zap } from 'lucide-react';

// 1. KEC 배선 도체 색상 식별 (실물 CSS 전선 막대 + 구리 심선) + 필수 공구 4종 (fac-1)
export const KecWireColorsVisualizer: React.FC = () => {
  const wires = [
    {
      code: 'L1 (1상)',
      colorName: '갈색',
      role: '교류 3상 첫 번째 선 (단상 활선)',
      cssStyle: { background: 'linear-gradient(180deg, #a15c2f 0%, #7c3f18 55%, #5c2d10 100%)' },
      badge: 'bg-amber-900/80 text-amber-100 border-amber-700',
    },
    {
      code: 'L2 (2상)',
      colorName: '흑색',
      role: '교류 3상 두 번째 선',
      cssStyle: { background: 'linear-gradient(180deg, #3f3f46 0%, #18181b 55%, #09090b 100%)' },
      badge: 'bg-zinc-900 text-zinc-100 border-zinc-600',
    },
    {
      code: 'L3 (3상)',
      colorName: '회색',
      role: '교류 3상 세 번째 선',
      cssStyle: { background: 'linear-gradient(180deg, #a1a1aa 0%, #71717a 55%, #52525b 100%)' },
      badge: 'bg-zinc-600 text-white border-zinc-400',
    },
    {
      code: 'N (중성선)',
      colorName: '청색',
      role: '전기가 돌아나가는 중성선 (퓨즈 금지!)',
      cssStyle: { background: 'linear-gradient(180deg, #3b82f6 0%, #1d4ed8 55%, #1e3a8a 100%)' },
      badge: 'bg-blue-600 text-white border-blue-400',
    },
    {
      code: 'PE (보호도체)',
      colorName: '녹-황 교차',
      role: '누전 시 땅으로 빼주는 안전 접지선',
      cssStyle: {
        background:
          'linear-gradient(180deg, #16a34a 0%, #15803d 30%, #facc15 34%, #fde047 50%, #eab308 66%, #15803d 70%, #14532d 100%)',
      },
      badge: 'bg-emerald-700 text-yellow-200 border-yellow-400',
    },
  ];

  const tools = [
    { name: '파이프 커터', role: '금속관 절단', icon: '✂️', hint: '자르기' },
    { name: '리머 (Reamer)', role: '절단면 안쪽 거스러미 다듬기', icon: '🔩', hint: '안쪽 다듬기' },
    { name: '오스터 (Oster)', role: '금속관 끝에 나사 내기', icon: '⚙️', hint: '나사 내기' },
    { name: '히키 (벤더)', role: '금속관 예쁘게 구부리기', icon: '↪️', hint: '굽힘 작업' },
  ];

  return (
    <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0b192c] text-white shadow-lg">
      <div className="px-5 py-3.5 border-b border-white/10 flex flex-wrap items-center justify-between gap-2 bg-black/25">
        <span className="font-display font-bold text-sm text-amber-300 flex items-center gap-2">
          <Zap className="w-4 h-4" />
          KEC 실물 전선 색상 가이드 (갈 · 흑 · 회 · 청 · 녹황)
        </span>
        <span className="text-[11px] font-mono-tech text-rose-300 line-through">
          구 규정: 적·백·청·흑 (폐지!)
        </span>
      </div>

      <div className="p-5 space-y-5">
        {/* 실물 전선 CSS 바 5종 */}
        <div className="space-y-3">
          {wires.map((w) => (
            <div
              key={w.code}
              className="rounded-xl bg-white/5 border border-white/10 p-3 flex flex-col sm:flex-row sm:items-center gap-3"
            >
              <div className="flex items-center gap-2 sm:w-44 shrink-0">
                <span className={`px-2 py-0.5 rounded-md text-xs font-mono-tech font-bold border ${w.badge}`}>
                  {w.code}
                </span>
                <span className="font-display font-bold text-sm text-white">{w.colorName}</span>
              </div>

              {/* 실물 전선 피복 + 구리 심선 */}
              <div className="flex-1 flex items-center min-w-[140px]">
                <div
                  style={w.cssStyle}
                  className="h-5 flex-1 rounded-l-full shadow-inner border border-white/20"
                />
                {/* 벗겨진 구리 심선 끝단 */}
                <div
                  style={{
                    background: 'linear-gradient(180deg, #fdba74 0%, #c2410c 55%, #7c2d12 100%)',
                  }}
                  className="h-2.5 w-8 rounded-r-full border-y border-r border-amber-300/60 shrink-0"
                  title="구리 심선"
                />
              </div>

              <div className="text-xs text-slate-300 sm:w-56 shrink-0">{w.role}</div>
            </div>
          ))}
        </div>

        {/* 노베이스 보충: 교류 3상이란? (단상 220V vs 3상 380V) */}
        <div className="rounded-xl bg-amber-500/10 border border-amber-400/35 p-4 space-y-2.5">
          <div className="text-xs sm:text-sm font-display font-bold text-amber-300">
            💡 잠깐! &lsquo;교류 3상&rsquo;이 뭔가요? (단상 220V vs 3상 380V)
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs leading-relaxed">
            <div className="rounded-lg bg-black/25 border border-white/10 p-3 space-y-1">
              <div className="font-bold text-sky-300">🏠 단상 (우리 집 콘센트 · 220V)</div>
              <p className="text-slate-200">
                전선 1쌍으로 보내는 방식. 혼자 페달을 밟는 것과 같아 힘이 0을 지날 때 살짝씩 끊깁니다.
              </p>
            </div>
            <div className="rounded-lg bg-black/25 border border-white/10 p-3 space-y-1">
              <div className="font-bold text-amber-300">🏭 3상 (공장 · 빌딩 메인 · 380V)</div>
              <p className="text-slate-200">
                <strong>L1(갈)·L2(흑)·L3(회)</strong> 3명이 <strong>120° 간격으로 번갈아</strong> 밀어주어 힘이 끊기지 않고 대형 모터가 강하게 돕니다!
              </p>
            </div>
          </div>
          <div className="text-xs text-teal-200 bg-black/20 rounded-lg px-3 py-2 border border-teal-400/25">
            ⚡ <strong>380V와 220V를 동시에 뽑아 쓰는 비밀:</strong> L1·L2·L3 중 <strong>2가닥 사이 = 380V</strong> / 아무 <strong>1가닥 + 중성선 N(청색) = 220V</strong> (220V × √3 ≈ 380V!)
          </div>
        </div>

        {/* 배관 공구 4종 시각 배지 */}
        <div className="pt-3 border-t border-white/10 space-y-2.5">
          <div className="text-xs font-mono-tech font-bold text-teal-300 flex items-center gap-1.5">
            <Wrench className="w-3.5 h-3.5" />
            시험 단골 배관 공구 4종 한눈에 비교
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {tools.map((t) => (
              <div
                key={t.name}
                className="rounded-xl bg-white/5 border border-white/10 p-3 space-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="text-lg">{t.icon}</span>
                  <span className="text-[10px] font-mono-tech px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold">
                    {t.hint}
                  </span>
                </div>
                <div className="font-display font-bold text-xs sm:text-sm text-white">{t.name}</div>
                <div className="text-[11px] text-slate-300 leading-snug">{t.role}</div>
              </div>
            ))}
          </div>
        </div>

        {/* 3로 스위치 시각 설명 바로가기 배너 */}
        <Link
          to="/start/three-way-switch"
          className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/40 px-4 py-3 transition"
        >
          <div className="text-xs sm:text-sm font-bold text-sky-200">
            💡 계단 위·아래에서 전등 1개 켜고 끄는 <strong className="text-amber-300">&lsquo;3로 스위치&rsquo;</strong>가 헷갈리나요?
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-300 shrink-0">
            <span>눌러보는 시각 설명 보기</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </Link>
      </div>
    </div>
  );
};

// 2. KEC 전압 구분 3단계 + 전선관 점유율(32%·48%) & 지지점 거리 (fac-2)
export const KecVoltageConduitVisualizer: React.FC = () => {
  return (
    <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0b192c] text-white shadow-lg p-5 space-y-5">
      {/* KEC 전압 3단계 컬러 눈금 바 */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-display font-bold text-sm text-amber-300">
            ⚡ 최신 KEC 전압 구분 3단계 (개정 핵심!)
          </span>
          <span className="text-[11px] font-mono-tech text-slate-400">
            구 규정(600V/750V) 폐지됨
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div className="rounded-xl bg-emerald-500/15 border border-emerald-400/40 p-3.5 space-y-1">
            <div className="text-xs font-mono-tech font-bold text-emerald-300">1단계 · 저압</div>
            <div className="font-display font-bold text-base text-white">
              교류 1,000V 이하
              <br />
              직류 1,500V 이하
            </div>
            <div className="text-[11px] text-emerald-200">가정용 220V · 공장 380V 포함</div>
          </div>
          <div className="rounded-xl bg-amber-500/15 border border-amber-400/40 p-3.5 space-y-1">
            <div className="text-xs font-mono-tech font-bold text-amber-300">2단계 · 고압</div>
            <div className="font-display font-bold text-base text-white">
              저압 초과 ~
              <br />
              7,000V 이하
            </div>
            <div className="text-[11px] text-amber-200">교류 1kV 초과 · 직류 1.5kV 초과</div>
          </div>
          <div className="rounded-xl bg-rose-500/15 border border-rose-400/40 p-3.5 space-y-1">
            <div className="text-xs font-mono-tech font-bold text-rose-300">3단계 · 특고압</div>
            <div className="font-display font-bold text-base text-white">
              7,000V 초과
              <br />
              (교류·직류 공통)
            </div>
            <div className="text-[11px] text-rose-200">전봇대 22.9kV · 송전선 154kV</div>
          </div>
        </div>
      </div>

      {/* 전선관 단면적 점유율 CSS 단면도 + 지지점 거리 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-white/10">
        <div className="rounded-xl bg-white/5 border border-white/10 p-4 space-y-3">
          <div className="text-xs font-mono-tech font-bold text-sky-300">
            파이프 안 전선 채우기 한계 (관내 접속 절대 금지!)
          </div>
          <div className="flex items-center justify-around gap-3">
            {/* 32% 원형 단면 */}
            <div className="flex flex-col items-center gap-1.5">
              <div className="w-20 h-20 rounded-full border-4 border-slate-400 bg-slate-900 relative flex items-center justify-center">
                <div className="grid grid-cols-2 gap-1">
                  <span className="w-4 h-4 rounded-full bg-amber-600 border border-amber-300" />
                  <span className="w-4 h-4 rounded-full bg-blue-500 border border-blue-200" />
                  <span className="w-4 h-4 rounded-full bg-emerald-500 border border-yellow-300" />
                </div>
              </div>
              <span className="font-mono-tech text-xs font-bold text-amber-300">일반 32% 이하</span>
              <span className="text-[10px] text-slate-400">열 방출 · 교체 여유</span>
            </div>

            {/* 48% 원형 단면 */}
            <div className="flex flex-col items-center gap-1.5">
              <div className="w-20 h-20 rounded-full border-4 border-teal-400 bg-slate-900 relative flex items-center justify-center">
                <div className="grid grid-cols-2 gap-1">
                  <span className="w-5 h-5 rounded-full bg-amber-500 border border-amber-200" />
                  <span className="w-5 h-5 rounded-full bg-amber-500 border border-amber-200" />
                  <span className="w-5 h-5 rounded-full bg-amber-500 border border-amber-200" />
                  <span className="w-5 h-5 rounded-full bg-amber-500 border border-amber-200" />
                </div>
              </div>
              <span className="font-mono-tech text-xs font-bold text-teal-300">동일굵기 48% 이하</span>
              <span className="text-[10px] text-slate-400">짧고 곧은 구간 예외</span>
            </div>
          </div>
        </div>

        {/* 배관 지지점 거리 눈금 비교 */}
        <div className="rounded-xl bg-white/5 border border-white/10 p-4 space-y-3">
          <div className="text-xs font-mono-tech font-bold text-teal-300">
            배관 고정(지지점) 최대 간격 비교
          </div>
          <div className="space-y-3 pt-1">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-bold text-white">합성수지관 (플라스틱, 휘어짐)</span>
                <span className="font-mono-tech font-bold text-amber-300">1.5m 이하</span>
              </div>
              <div className="h-3 rounded-full bg-slate-800 overflow-hidden">
                <div className="h-full w-3/4 bg-amber-400 rounded-full" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-bold text-white">금속관 · 케이블 (단단함)</span>
                <span className="font-mono-tech font-bold text-teal-300">2.0m 이하</span>
              </div>
              <div className="h-3 rounded-full bg-slate-800 overflow-hidden">
                <div className="h-full w-full bg-teal-400 rounded-full" />
              </div>
            </div>
          </div>
          <p className="text-[11px] text-slate-300">
            💡 플라스틱(합성수지관)은 더 잘 처지므로 <strong>1.5m</strong>마다 촘촘하게 고정!
          </p>
        </div>
      </div>
    </div>
  );
};

// 3. 전봇대(전주) 매설 깊이(1/6) + 지선 + 전선 처짐(이도) 인터랙티브 SVG (fac-4)
export const PoleGuywireSagVisualizer: React.FC = () => {
  const [poleLen, setPoleLen] = useState<12 | 15>(12);
  const burialDepth = +(poleLen / 6).toFixed(1);

  return (
    <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0b192c] text-white shadow-lg p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-display font-bold text-sm text-amber-300">
          🏗️ 전주 매설 깊이(1/6) · 지선 · 전선 이도(처짐) 도해
        </span>
        <div className="flex items-center gap-1.5 text-xs">
          {[12, 15].map((len) => (
            <button
              key={len}
              type="button"
              onClick={() => setPoleLen(len as 12 | 15)}
              className={`px-3 py-1 rounded-lg font-mono-tech font-bold border transition cursor-pointer ${
                poleLen === len
                  ? 'bg-amber-500 text-slate-950 border-amber-300'
                  : 'bg-white/10 text-slate-200 border-white/15 hover:bg-white/15'
              }`}
            >
              전주 {len}m
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl bg-[#071120] border border-slate-800 p-3">
        <svg viewBox="0 0 600 220" className="w-full h-auto max-h-[225px] select-none">
          {/* 하늘 & 땅 경계 */}
          <rect x="0" y="150" width="600" height="70" fill="#422006" fillOpacity="0.45" />
          <line x1="0" y1="150" x2="600" y2="150" stroke="#A16207" strokeWidth="2.5" />
          <text x="545" y="144" fill="#FDE68A" fontSize="11" fontWeight="700">
            지표면
          </text>

          {/* 왼쪽 전주 */}
          <rect x="175" y="28" width="16" height="172" rx="3" fill="#CBD5E1" stroke="#64748B" strokeWidth="1.5" />
          {/* 오른쪽 전주 */}
          <rect x="445" y="28" width="16" height="172" rx="3" fill="#CBD5E1" stroke="#64748B" strokeWidth="1.5" />

          {/* 지선 (Guy wire) */}
          <line x1="175" y1="54" x2="72" y2="150" stroke="#38BDF8" strokeWidth="2.5" strokeDasharray="6 3" />
          <circle cx="72" cy="150" r="5" fill="#38BDF8" />
          <text x="92" y="92" fill="#7DD3FC" fontSize="11" fontWeight="700">
            지선 (안전율 2.5+)
          </text>
          <text x="72" y="108" fill="#BAE6FD" fontSize="10">
            도로횡단 5m 이상
          </text>

          {/* 전선 처짐 (이도 D) */}
          <line x1="191" y1="44" x2="445" y2="44" stroke="#64748B" strokeWidth="1.2" strokeDasharray="4 4" />
          <path d="M 191 44 Q 318 108 445 44" fill="none" stroke="#F59E0B" strokeWidth="3" />
          {/* 이도 화살표 */}
          <line x1="318" y1="44" x2="318" y2="75" stroke="#F43F5E" strokeWidth="2" />
          <text x="318" y="98" fill="#FDA4AF" fontSize="12" fontWeight="800" textAnchor="middle">
            이도(처짐) D = WS² / 8T
          </text>
          <text x="318" y="34" fill="#94A3B8" fontSize="11" fontWeight="700" textAnchor="middle">
            경간 S (전봇대 사이 거리)
          </text>

          {/* 매설 깊이 치수 표시 */}
          <line x1="205" y1="150" x2="205" y2="200" stroke="#14B8A6" strokeWidth="2.5" />
          <text x="215" y="176" fill="#5EEAD4" fontSize="12" fontWeight="800">
            땅속 매설 깊이 = {poleLen}m × 1/6 = {burialDepth}m 이상
          </text>
        </svg>
      </div>
    </div>
  );
};

// 4. 지중전선 직접매설 깊이 단면도 (차도 1.0m vs 인도 0.6m) (fac-5)
export const UndergroundDepthVisualizer: React.FC = () => {
  return (
    <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0b192c] text-white shadow-lg p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-display font-bold text-sm text-amber-300">
          🚧 KEC 지중전선로 직접매설 깊이 단면 비교
        </span>
        <span className="text-[11px] font-mono-tech text-teal-300">
          구 1.2m → 최신 KEC 1.0m 개정!
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* 차도 (1.0m 이상) */}
        <div className="rounded-2xl overflow-hidden border border-rose-400/40 bg-[#071120]">
          <div className="px-4 py-2.5 bg-slate-800/90 flex items-center justify-between text-xs font-bold">
            <span>🚚 차량 · 중량물 압력 우려 장소</span>
            <span className="font-mono-tech text-rose-300">1.0m 이상</span>
          </div>
          <div className="p-4 bg-gradient-to-b from-amber-950/70 to-stone-950 space-y-3">
            <div className="h-16 border-l-2 border-dashed border-rose-400 pl-3 flex items-center">
              <span className="text-xs font-mono-tech font-bold text-rose-200">
                깊이 1.0m (100cm) 이상 ↓
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-4 flex-1 rounded-full bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 border border-amber-200 shadow-sm" />
              <span className="text-[11px] font-bold text-amber-200 shrink-0">지중 케이블</span>
            </div>
          </div>
        </div>

        {/* 인도/기타 (0.6m 이상) */}
        <div className="rounded-2xl overflow-hidden border border-teal-400/40 bg-[#071120]">
          <div className="px-4 py-2.5 bg-slate-800/90 flex items-center justify-between text-xs font-bold">
            <span>🚶 인도 · 기타 일반 장소</span>
            <span className="font-mono-tech text-teal-300">0.6m 이상</span>
          </div>
          <div className="p-4 bg-gradient-to-b from-amber-950/70 to-stone-950 space-y-3">
            <div className="h-9 border-l-2 border-dashed border-teal-400 pl-3 flex items-center">
              <span className="text-xs font-mono-tech font-bold text-teal-200">
                깊이 0.6m (60cm) 이상 ↓
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-4 flex-1 rounded-full bg-gradient-to-r from-teal-500 via-cyan-400 to-teal-500 border border-teal-200 shadow-sm" />
              <span className="text-[11px] font-bold text-teal-200 shrink-0">지중 케이블</span>
            </div>
            <div className="h-4" />
          </div>
        </div>
      </div>

      <div className="rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-xs text-slate-200 flex items-center gap-2">
        <ShieldCheck className="w-4 h-4 text-teal-400 shrink-0" />
        <span>
          <strong>위험물(가스·분진) 장소:</strong> 불꽃이 튀면 안 되므로 튼튼한{' '}
          <strong className="text-amber-300">금속관 공사 · 케이블 공사</strong>만 허용!
        </span>
      </div>
    </div>
  );
};

// 5. 전자 이동 방향(-) vs 전류 약속 방향(+) 애니메이션 도해 (elec-1)
export const ElectronVsCurrentVisualizer: React.FC = () => {
  return (
    <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0b192c] text-white shadow-lg p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-display font-bold text-sm text-amber-300">
          🔄 시험 1번 단골 함정! 전자 이동 방향 vs 전류 방향 (서로 반대!)
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="rounded-xl bg-sky-500/15 border border-sky-400/40 p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono-tech font-bold text-sky-300">
              실제 움직이는 알갱이 · 전자 (e⁻)
            </span>
            <CheckCircle2 className="w-4 h-4 text-sky-400" />
          </div>
          <div className="flex items-center justify-between bg-slate-900/80 rounded-xl px-4 py-3 font-mono-tech font-bold text-sm">
            <span className="px-2 py-0.5 rounded bg-sky-600 text-white">(-) 극</span>
            <span className="text-sky-300 tracking-widest">━━━ e⁻ ━━━▶</span>
            <span className="px-2 py-0.5 rounded bg-rose-600 text-white">(+) 극</span>
          </div>
          <p className="text-xs text-slate-200">
            음(-)전기를 띤 전자는 같은 (-)극에서 밀려나 <strong>(+)극 쪽으로</strong> 실제로 달립니다!
          </p>
        </div>

        <div className="rounded-xl bg-amber-500/15 border border-amber-400/40 p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono-tech font-bold text-amber-300">
              전 세계 약속 · 전류의 방향 (I)
            </span>
            <AlertTriangle className="w-4 h-4 text-amber-400" />
          </div>
          <div className="flex items-center justify-between bg-slate-900/80 rounded-xl px-4 py-3 font-mono-tech font-bold text-sm">
            <span className="px-2 py-0.5 rounded bg-rose-600 text-white">(+) 극</span>
            <span className="text-amber-300 tracking-widest">━━━ I ━━━▶</span>
            <span className="px-2 py-0.5 rounded bg-sky-600 text-white">(-) 극</span>
          </div>
          <p className="text-xs text-slate-200">
            전자를 발견하기 전 옛날 약속이 굳어져, 공식·회로에서는 <strong>(+)에서 (-)로</strong> 흐른다고 약속합니다!
          </p>
        </div>
      </div>
    </div>
  );
};
