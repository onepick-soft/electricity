import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Droplets,
  Flame,
  Gauge,
  Plug,
  Smartphone,
  Sparkles,
  Wind,
  Zap,
} from 'lucide-react';

interface AppliancePreset {
  id: string;
  name: string;
  watts: number;
  desc: string;
  icon: 'phone' | 'fan' | 'dryer' | 'heater';
}

const APPLIANCE_PRESETS: AppliancePreset[] = [
  {
    id: 'charger',
    name: '스마트폰 충전기',
    watts: 20,
    desc: '힘이 조금만 필요해 물(전류)을 아주 찔끔만 가져다 씁니다.',
    icon: 'phone',
  },
  {
    id: 'fan',
    name: '선풍기',
    watts: 50,
    desc: '가벼운 바람을 만드는 정도로 물이 잔잔하게 흐릅니다.',
    icon: 'fan',
  },
  {
    id: 'dryer',
    name: '헤어드라이기',
    watts: 1500,
    desc: '짧은 시간에 뜨거운 바람을 내야 해서 엄청난 물(전류)을 빨아들입니다.',
    icon: 'dryer',
  },
  {
    id: 'heater',
    name: '전기히터',
    watts: 2000,
    desc: '강한 열을 계속 만들어내므로 전선에 매우 큰 전류가 흐릅니다.',
    icon: 'heater',
  },
];

interface PowerStripItem {
  id: string;
  name: string;
  watts: number;
  emoji: string;
}

const POWER_STRIP_ITEMS: PowerStripItem[] = [
  { id: 'ps-phone', name: '스마트폰 충전기', watts: 20, emoji: '📱' },
  { id: 'ps-tv', name: '거실 TV', watts: 120, emoji: '📺' },
  { id: 'ps-pc', name: '데스크톱 PC', watts: 350, emoji: '🖥️' },
  { id: 'ps-airfryer', name: '에어프라이어', watts: 1400, emoji: '🍟' },
  { id: 'ps-dryer', name: '헤어드라이기', watts: 1500, emoji: '💨' },
  { id: 'ps-heater', name: '전기히터', watts: 1800, emoji: '🔥' },
];

const HOUSEHOLD_VOLTAGE = 220;
const POWER_STRIP_LIMIT_W = 3500;
const POWER_STRIP_WARN_W = 2800;

export const WaterwheelGuidePage: React.FC = () => {
  const [selectedPresetId, setSelectedPresetId] = useState<string>('dryer');
  const [pluggedIds, setPluggedIds] = useState<string[]>(['ps-phone', 'ps-dryer']);

  const activePreset =
    APPLIANCE_PRESETS.find((p) => p.id === selectedPresetId) ?? APPLIANCE_PRESETS[2];
  const activeCurrent = activePreset.watts / HOUSEHOLD_VOLTAGE;
  // 호스 굵기 및 물레방아 회전 속도 계산
  const hoseWidth = Math.max(6, Math.min(26, 6 + activeCurrent * 2.2));
  const spinDurationSec = Math.max(0.55, Math.min(6, 5.5 - activeCurrent * 0.55));
  const flowDurationSec = Math.max(0.35, Math.min(3.5, 3.2 - activeCurrent * 0.3));

  const togglePlug = (id: string) => {
    setPluggedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const totalStripWatts = POWER_STRIP_ITEMS.filter((item) => pluggedIds.includes(item.id)).reduce(
    (sum, item) => sum + item.watts,
    0
  );
  const totalStripAmps = totalStripWatts / HOUSEHOLD_VOLTAGE;
  const stripRatioPct = Math.min(100, Math.round((totalStripWatts / POWER_STRIP_LIMIT_W) * 100));
  const stripStatus: 'safe' | 'warn' | 'danger' =
    totalStripWatts > POWER_STRIP_LIMIT_W
      ? 'danger'
      : totalStripWatts >= POWER_STRIP_WARN_W
        ? 'warn'
        : 'safe';

  return (
    <div className="space-y-8 pb-8">
      {/* 상단 히어로 배너 */}
      <section className="rounded-3xl blueprint-grid text-white p-6 sm:p-8 border border-slate-800 space-y-4">
        <div className="inline-flex items-center gap-1.5 text-xs font-mono-tech font-bold px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 border border-amber-400/35">
          <Droplets className="w-3.5 h-3.5" />
          NO-BASE CORE · 수식 없이 끝내는 물탱크 & 물레방아 비유
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold leading-snug">
          물탱크와 물레방아 하나로 끝내는
          <br />
          <span className="text-amber-300">전압(V) · 전류(A) · 전력(W)</span> 완전 정복
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl">
          지금까지 나온 용어들을 머릿속에 그림이 딱 그려지도록 <strong>&lsquo;물탱크와 물레방아&rsquo;</strong> 비유
          하나로 정리했습니다. 어려운 수식은 모두 빼고, 높은 곳의 물탱크에서 호스를 통해 물이 떨어져 아래의
          물레방아를 돌리는 그림만 떠올려 보세요.
        </p>
      </section>

      {/* 인터랙티브 물탱크와 물레방아 시뮬레이터 */}
      <section className="rounded-3xl bg-[#0b192c] text-white border border-slate-800 p-5 sm:p-6 space-y-5 shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs font-mono-tech font-bold text-amber-300 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              실시간 체험 · 우리 집 콘센트(220V 고정)에 가전제품을 꽂아보세요!
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              가전제품을 눌러 바꾸면 물 높이(220V)는 그대로인데, 호스의 물줄기(A)와 물레방아 회전(W)이 달라집니다.
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-lg bg-white/10 border border-white/15 font-mono-tech text-xs font-bold text-teal-300">
            220V × {activeCurrent.toFixed(2)}A = {activePreset.watts.toLocaleString()}W
          </span>
        </div>

        {/* 가전제품 프리셋 버튼 4개 */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {APPLIANCE_PRESETS.map((preset) => {
            const active = preset.id === activePreset.id;
            const amps = (preset.watts / HOUSEHOLD_VOLTAGE).toFixed(2);
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => setSelectedPresetId(preset.id)}
                className={`p-3 rounded-2xl border text-left transition cursor-pointer ${
                  active
                    ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-md'
                    : 'bg-white/5 text-slate-200 border-white/10 hover:bg-white/10'
                }`}
              >
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span className="font-bold text-xs sm:text-sm truncate">{preset.name}</span>
                  {preset.icon === 'phone' && <Smartphone className="w-4 h-4 shrink-0" />}
                  {preset.icon === 'fan' && <Wind className="w-4 h-4 shrink-0" />}
                  {preset.icon === 'dryer' && <Zap className="w-4 h-4 shrink-0" />}
                  {preset.icon === 'heater' && <Flame className="w-4 h-4 shrink-0" />}
                </div>
                <div
                  className={`font-mono-tech text-[11px] font-bold ${
                    active ? 'text-slate-900' : 'text-amber-300'
                  }`}
                >
                  {preset.watts.toLocaleString()}W · 약 {amps}A
                </div>
              </button>
            );
          })}
        </div>

        {/* 물탱크 → 호스 → 물레방아 SVG */}
        <div className="rounded-2xl bg-[#071120] border border-slate-800 p-3 sm:p-4 overflow-hidden">
          <svg
            viewBox="0 0 640 255"
            className="w-full h-auto max-h-[260px] select-none"
            role="img"
            aria-label="물탱크(전압 220V), 호스(전류 A), 물레방아(전력 W) 비유 그림"
          >
            {/* 바닥 선 */}
            <line x1="24" y1="224" x2="616" y2="224" stroke="#334155" strokeWidth="2" />

            {/* 높이(수압) 안내 화살표 */}
            <line x1="48" y1="42" x2="48" y2="220" stroke="#FBBF24" strokeWidth="2" strokeDasharray="4 4" />
            <polygon points="48,34 42,46 54,46" fill="#FBBF24" />
            <polygon points="48,224 42,212 54,212" fill="#FBBF24" />
            <text x="48" y="24" fill="#FBBF24" fontSize="12" fontWeight="700" textAnchor="middle">
              수압(전압)
            </text>
            <text x="48" y="138" fill="#FDE68A" fontSize="13" fontWeight="800" textAnchor="middle">
              220V
            </text>

            {/* 높은 곳의 물탱크 받침대 */}
            <line x1="98" y1="138" x2="98" y2="224" stroke="#475569" strokeWidth="6" />
            <line x1="176" y1="138" x2="176" y2="224" stroke="#475569" strokeWidth="6" />
            <line x1="98" y1="178" x2="176" y2="178" stroke="#334155" strokeWidth="4" />

            {/* 물탱크 본체 */}
            <rect
              x="86"
              y="38"
              width="102"
              height="100"
              rx="12"
              fill="#0f2544"
              stroke="#60A5FA"
              strokeWidth="2.5"
            />
            <rect x="91" y="56" width="92" height="77" rx="8" fill="#0284c7" fillOpacity="0.85" />
            <text x="137" y="92" fill="#FFFFFF" fontSize="13" fontWeight="800" textAnchor="middle">
              물탱크
            </text>
            <text x="137" y="111" fill="#BAE6FD" fontSize="11" fontWeight="700" textAnchor="middle">
              고정 220V
            </text>

            {/* 호스 (전선) 외곽 + 흐르는 물줄기(전류 A) */}
            <path
              d="M 188 106 L 360 106 Q 400 106 400 140 L 400 158"
              fill="none"
              stroke="#1e3a5f"
              strokeWidth={hoseWidth + 8}
              strokeLinecap="round"
            />
            <path
              d="M 188 106 L 360 106 Q 400 106 400 140 L 400 158"
              fill="none"
              stroke="#38bdf8"
              strokeWidth={hoseWidth}
              strokeDasharray="12 10"
              strokeLinecap="round"
            >
              <animate
                attributeName="stroke-dashoffset"
                from="44"
                to="0"
                dur={`${flowDurationSec}s`}
                repeatCount="indefinite"
              />
            </path>

            {/* 호스 위 전류 라벨 */}
            <rect
              x="214"
              y="44"
              width="148"
              height="44"
              rx="10"
              fill="#0f2544"
              stroke="#38bdf8"
              strokeWidth="1.5"
            />
            <text x="288" y="63" fill="#7dd3fc" fontSize="11" fontWeight="700" textAnchor="middle">
              호스 물의 양 (전류 A)
            </text>
            <text x="288" y="81" fill="#FFFFFF" fontSize="14" fontWeight="800" textAnchor="middle">
              약 {activeCurrent.toFixed(2)} A
            </text>

            {/* 물레방아 (전력 W — 왼쪽에서 떨어지는 물에 밀려 반시계 방향으로 회전) */}
            <g transform="translate(445, 166)">
              <g>
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  from="0 0 0"
                  to="-360 0 0"
                  dur={`${spinDurationSec}s`}
                  repeatCount="indefinite"
                />
                <circle cx="0" cy="0" r="44" fill="none" stroke="#F59E0B" strokeWidth="5" />
                {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                  <g key={deg} transform={`rotate(${deg})`}>
                    <line x1="0" y1="0" x2="0" y2="-44" stroke="#FBBF24" strokeWidth="3.5" />
                    <rect x="-7" y="-52" width="14" height="10" rx="2" fill="#D97706" />
                  </g>
                ))}
                <circle cx="0" cy="0" r="10" fill="#FDE68A" stroke="#0b192c" strokeWidth="3" />
              </g>
            </g>

            {/* 물레방아 파워 결과 카드 */}
            <rect
              x="512"
              y="108"
              width="112"
              height="82"
              rx="12"
              fill="#172554"
              stroke="#F59E0B"
              strokeWidth="2"
            />
            <text x="568" y="130" fill="#FDE68A" fontSize="11" fontWeight="700" textAnchor="middle">
              물레방아 파워
            </text>
            <text x="568" y="156" fill="#FFFFFF" fontSize="18" fontWeight="800" textAnchor="middle">
              {activePreset.watts.toLocaleString()}W
            </text>
            <text x="568" y="176" fill="#93C5FD" fontSize="10" fontWeight="700" textAnchor="middle">
              전력 = V × A
            </text>

            <text x="445" y="242" fill="#94A3B8" fontSize="11" fontWeight="600" textAnchor="middle">
              {activePreset.name} 작동 중
            </text>
          </svg>
        </div>

        <p className="text-xs sm:text-sm text-amber-200 bg-white/5 border border-white/10 rounded-xl px-4 py-3 leading-relaxed">
          💡 <strong>{activePreset.name} ({activePreset.watts.toLocaleString()}W):</strong>{' '}
          {activePreset.desc}
        </p>
      </section>

      {/* 1. 핵심 개념 3가지 (물 비유) */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-xl bg-[#0b192c] text-amber-400 font-mono-tech font-bold text-sm flex items-center justify-center">
            1
          </span>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
            핵심 개념 3가지 (물 비유)
          </h2>
        </div>
        <p className="text-sm text-slate-600">
          높은 곳에 있는 물탱크에서 호스를 통해 물이 떨어져 아래의 물레방아를 돌린다고 상상해 보세요.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* 전압 */}
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 text-xs font-bold">
                힘 · 수압
              </span>
              <span className="font-mono-tech text-lg font-extrabold text-amber-600">V (볼트)</span>
            </div>
            <h3 className="font-display text-lg font-bold text-slate-900">
              전압 = 물의 높이 (수압)
            </h3>
            <ul className="text-xs sm:text-sm text-slate-700 space-y-2 leading-relaxed list-disc pl-4">
              <li>
                물을 아래로 밀어내려는 <strong>힘의 세기</strong>입니다.
              </li>
              <li>물탱크가 높을수록(볼트가 클수록) 물이 세차게 쏟아집니다.</li>
              <li>
                우리나라 가정집 콘센트는 이 높이가 <strong>220V</strong>로 고정되어 있습니다.
              </li>
            </ul>
          </div>

          {/* 전류 */}
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 rounded-lg bg-sky-100 text-sky-900 text-xs font-bold">
                양 · 유량
              </span>
              <span className="font-mono-tech text-lg font-extrabold text-sky-600">A (암페어)</span>
            </div>
            <h3 className="font-display text-lg font-bold text-slate-900">
              전류 = 호스를 지나가는 물의 양
            </h3>
            <ul className="text-xs sm:text-sm text-slate-700 space-y-2 leading-relaxed list-disc pl-4">
              <li>
                전선(호스) 속을 실제로 흘러가는 <strong>전기의 양</strong>입니다.
              </li>
              <li>굵은 호스로 물이 콸콸 흐르면 암페어가 큰 것이고, 졸졸 흐르면 암페어가 작은 것입니다.</li>
              <li>전류가 너무 많이 흐르면 전선이 뜨거워져 과열될 수 있습니다.</li>
            </ul>
          </div>

          {/* 전력 */}
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 rounded-lg bg-teal-100 text-teal-900 text-xs font-bold">
                결과 · 파워
              </span>
              <span className="font-mono-tech text-lg font-extrabold text-teal-600">W (와트)</span>
            </div>
            <h3 className="font-display text-lg font-bold text-slate-900">
              전력 = 물레방아가 돌아가는 힘
            </h3>
            <ul className="text-xs sm:text-sm text-slate-700 space-y-2 leading-relaxed list-disc pl-4">
              <li>
                수압(V) × 물의 양(A)이 합쳐져서 만들어내는 <strong>최종 파워(일하는 능력)</strong>입니다.
              </li>
              <li>가전제품이 1초 동안 실제로 써먹는 에너지의 크기라고 보면 됩니다.</li>
              <li>
                <span className="font-mono-tech font-bold text-slate-900">V × A = W</span> 관계로 바로 연결됩니다.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 2. 한눈에 보는 요약표 */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-xl bg-[#0b192c] text-amber-400 font-mono-tech font-bold text-sm flex items-center justify-center">
            2
          </span>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
            한눈에 보는 요약표
          </h2>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 shadow-xs overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[580px]">
            <thead>
              <tr className="bg-[#0b192c] text-white text-xs sm:text-sm">
                <th className="py-3 px-4 font-bold">구분</th>
                <th className="py-3 px-4 font-bold">전기 용어</th>
                <th className="py-3 px-4 font-bold">단위 (읽는 법)</th>
                <th className="py-3 px-4 font-bold">물 비유</th>
                <th className="py-3 px-4 font-bold">실생활에서의 의미</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-xs sm:text-sm text-slate-700">
              <tr className="hover:bg-amber-50/40">
                <td className="py-3.5 px-4 font-bold text-amber-700">힘</td>
                <td className="py-3.5 px-4 font-bold text-slate-900">전압</td>
                <td className="py-3.5 px-4 font-mono-tech font-bold text-slate-900">V (볼트)</td>
                <td className="py-3.5 px-4">수압 (물 높이)</td>
                <td className="py-3.5 px-4">콘센트가 전기를 밀어주는 기본 압력 (한국은 220V)</td>
              </tr>
              <tr className="hover:bg-sky-50/40">
                <td className="py-3.5 px-4 font-bold text-sky-700">양</td>
                <td className="py-3.5 px-4 font-bold text-slate-900">전류</td>
                <td className="py-3.5 px-4 font-mono-tech font-bold text-slate-900">A (암페어)</td>
                <td className="py-3.5 px-4">물의 양 (유량)</td>
                <td className="py-3.5 px-4">전선 속을 실제로 지나가는 전기의 양 (많으면 전선 과열)</td>
              </tr>
              <tr className="hover:bg-teal-50/40">
                <td className="py-3.5 px-4 font-bold text-teal-700">결과</td>
                <td className="py-3.5 px-4 font-bold text-slate-900">전력</td>
                <td className="py-3.5 px-4 font-mono-tech font-bold text-slate-900">W (와트)</td>
                <td className="py-3.5 px-4">물레방아 파워</td>
                <td className="py-3.5 px-4">
                  가전제품이 실제로 소모하는 힘 (<code className="font-mono-tech font-bold text-slate-900">V × A = W</code>)
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. 실생활에 바로 적용해 보기 */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-xl bg-[#0b192c] text-amber-400 font-mono-tech font-bold text-sm flex items-center justify-center">
            3
          </span>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
            실생활에 바로 적용해 보기
          </h2>
        </div>
        <p className="text-sm text-slate-600">
          가정집 콘센트는 <strong>전압(220V)이 항상 똑같다</strong>는 점만 기억하면 나머지는 아주 단순합니다.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-2.5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="font-display font-bold text-base text-slate-900">💨 헤어드라이기</span>
              <span className="font-mono-tech text-xs font-bold px-2 py-0.5 rounded bg-rose-100 text-rose-700">
                1,500W · 약 6.8A
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              짧은 시간에 뜨거운 바람을 만들어야 해서 <strong>전력(W)</strong>이 큽니다. 수압(220V)은 고정되어
              있으니, 드라이기가 혼자서 엄청난 양의 물(전류, 약 6.8A)을 빨아들여 씁니다.
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-2.5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="font-display font-bold text-base text-slate-900">📱 스마트폰 충전기</span>
              <span className="font-mono-tech text-xs font-bold px-2 py-0.5 rounded bg-teal-100 text-teal-700">
                20W · 약 0.09A
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              힘이 조금만 필요해서 <strong>전력(W)</strong>이 작습니다. 물(전류, 약 0.09A)을 아주 찔끔만 가져다
              씁니다.
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-2.5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="font-display font-bold text-base text-slate-900">🔌 멀티탭 용량</span>
              <span className="font-mono-tech text-xs font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800">
                2,800~3,500W · 16A
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              멀티탭이라는 메인 호스가 터지지 않고 버틸 수 있는 총 물의 양(전류 16A)의 한계치입니다. 그래서 꽂아둔
              가전제품들의 <strong>와트(W) 수를 다 더해서</strong> 멀티탭 한계치를 넘기지 않으면 안전합니다.
            </p>
          </div>
        </div>

        {/* 인터랙티브 멀티탭 안전 계산기 */}
        <div className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display font-bold text-base sm:text-lg text-slate-900 flex items-center gap-2">
                <Plug className="w-5 h-5 text-amber-600" />
                직접 꽂아보는 멀티탭 용량 체크 (220V · 최대 16A / 3,500W)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                가전제품을 눌러 멀티탭에 꽂거나 빼면서 총 와트(W)와 전류(A)가 한계치에 얼마나 가까워지는지 확인해 보세요.
              </p>
            </div>
            <div className="flex items-center gap-2 font-mono-tech text-sm font-bold">
              <Gauge className="w-4 h-4 text-slate-500" />
              <span
                className={
                  stripStatus === 'danger'
                    ? 'text-rose-600'
                    : stripStatus === 'warn'
                      ? 'text-amber-600'
                      : 'text-teal-700'
                }
              >
                {totalStripWatts.toLocaleString()}W / {POWER_STRIP_LIMIT_W.toLocaleString()}W (약{' '}
                {totalStripAmps.toFixed(2)}A)
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {POWER_STRIP_ITEMS.map((item) => {
              const on = pluggedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => togglePlug(item.id)}
                  className={`p-3 rounded-2xl border text-left transition cursor-pointer ${
                    on
                      ? 'bg-[#0b192c] text-white border-amber-400 shadow-xs'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <div className="text-lg mb-1">{item.emoji}</div>
                  <div className="text-xs font-bold truncate">{item.name}</div>
                  <div
                    className={`font-mono-tech text-[11px] font-bold mt-0.5 ${
                      on ? 'text-amber-300' : 'text-slate-500'
                    }`}
                  >
                    {item.watts.toLocaleString()}W
                  </div>
                </button>
              );
            })}
          </div>

          {/* 진행 게이지 바 */}
          <div className="space-y-2">
            <div className="w-full h-3.5 rounded-full bg-slate-100 overflow-hidden border border-slate-200">
              <div
                className={`h-full transition-all duration-300 ${
                  stripStatus === 'danger'
                    ? 'bg-rose-500'
                    : stripStatus === 'warn'
                      ? 'bg-amber-500'
                      : 'bg-teal-500'
                }`}
                style={{ width: `${stripRatioPct}%` }}
              />
            </div>

            <div
              className={`rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold flex items-center gap-2 ${
                stripStatus === 'danger'
                  ? 'bg-rose-50 text-rose-700 border border-rose-200'
                  : stripStatus === 'warn'
                    ? 'bg-amber-50 text-amber-800 border border-amber-200'
                    : 'bg-teal-50 text-teal-800 border border-teal-200'
              }`}
            >
              {stripStatus === 'danger' ? (
                <>
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>
                    위험! 멀티탭 허용 한계(3,500W / 16A)를 넘었습니다. 과열·화재 위험이 있으니 전열기기는 벽 콘센트에 따로 꽂아야 합니다!
                  </span>
                </>
              ) : stripStatus === 'warn' ? (
                <>
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>
                    주의! 권장 안전 구간(2,800W)을 넘었습니다. 헤어드라이기·히터 같은 큰 가전은 동시에 쓰지 마세요.
                  </span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>
                    안전 범위입니다! 총 와트({totalStripWatts.toLocaleString()}W)가 멀티탭 한계치 안에 여유 있게 들어옵니다.
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 다음 단계 연결 카드 */}
      <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#0b192c] text-white p-5 border border-slate-800">
        <div>
          <div className="text-xs font-mono-tech text-amber-300 font-bold">NEXT STEP</div>
          <div className="font-display font-bold text-base sm:text-lg mt-0.5">
            V·A·W 그림이 잡혔다면, 이제 나머지 전기 기초 용어와 공식으로 넘어가 볼까요?
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            to="/start/basic-terms"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-bold transition"
          >
            <span>물 비유 용어 전체 보기</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/formula/basics"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs sm:text-sm font-bold transition"
          >
            <span>기초 공식 집중 암기</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};
