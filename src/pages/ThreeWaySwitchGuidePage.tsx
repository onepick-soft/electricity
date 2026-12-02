import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  RotateCcw,
  Sparkles,
  ToggleLeft,
  ToggleRight,
} from 'lucide-react';

export const ThreeWaySwitchGuidePage: React.FC = () => {
  const [lampOn, setLampOn] = useState(false);
  const [lowerUp, setLowerUp] = useState(true);
  const [upperUp, setUpperUp] = useState(false);
  const [lastAction, setLastAction] = useState<string>(
    '아래층이나 위층 스위치 중 어느 하나를 누르면 전등 상태가 반대로 바뀝니다.'
  );

  const toggleLower = () => {
    const nextOn = !lampOn;
    setLowerUp((v) => !v);
    setLampOn(nextOn);
    setLastAction(
      `아래층 스위치를 눌렀습니다. 전등이 ${nextOn ? '켜졌습니다!' : '꺼졌습니다.'} 이제 위층 스위치를 눌러도 상태가 반대로 바뀝니다.`
    );
  };

  const toggleUpper = () => {
    const nextOn = !lampOn;
    setUpperUp((v) => !v);
    setLampOn(nextOn);
    setLastAction(
      `위층 스위치를 눌렀습니다. 전등이 ${nextOn ? '켜졌습니다!' : '꺼졌습니다.'} 이제 아래층 스위치를 눌러도 상태가 반대로 바뀝니다.`
    );
  };

  const resetAll = () => {
    setLampOn(false);
    setLowerUp(true);
    setUpperUp(false);
    setLastAction('처음 상태(꺼짐)로 되돌렸습니다. 아무 층 스위치나 눌러보세요!');
  };

  return (
    <div className="space-y-8 pb-8">
      {/* 히어로 배너 */}
      <section className="rounded-3xl blueprint-grid text-white p-6 sm:p-8 border border-slate-800 space-y-3">
        <div className="inline-flex items-center gap-1.5 text-xs font-mono-tech font-bold px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 border border-amber-400/35">
          <Lightbulb className="w-3.5 h-3.5" />
          전기기능사 필기 · 완전 기초 시각 설명
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold leading-snug">
          3로 스위치란 무엇일까?
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl">
          계단 아래층과 위층, <strong>두 장소에서 복도 전등 하나를 켜고 끄는 상황</strong>으로 그림과 버튼을
          눌러보며 쉽게 이해해 봅시다.
        </p>
      </section>

      {/* 1. 문제를 쉬운 상황으로 바꾸기 */}
      <section className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-xl bg-[#0b192c] text-amber-400 font-mono-tech font-bold text-sm flex items-center justify-center">
            1
          </span>
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
            문제를 쉬운 상황으로 바꾸기
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          계단을 올라가기 전에 아래층에서 불을 켭니다. 위층으로 올라간 뒤에는 위층 스위치로 그 불을 끄고
          싶습니다. 반대로 위층에서 켰다가 아래층에서 끌 수도 있어야 합니다.
        </p>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-[#fbfdff] p-3">
          <svg
            viewBox="0 0 760 310"
            className="w-full min-w-[480px] h-auto select-none"
            role="img"
            aria-label="아래층과 위층에 3로 스위치가 하나씩 있고 복도 전등 하나를 함께 제어하는 그림"
          >
            <rect x="12" y="12" width="736" height="286" rx="16" fill="#f4f8fc" />
            <path d="M55 215 H705" stroke="#c6d3df" strokeWidth="5" />
            <path
              d="M315 215 L355 175 L395 135 L435 95 L475 55"
              stroke="#9eafc0"
              strokeWidth="5"
              fill="none"
            />
            <g stroke="#9eafc0" strokeWidth="3">
              <path d="M315 215h42M355 175h42M395 135h42M435 95h42" />
            </g>
            <text x="70" y="55" fontSize="22" fontWeight="700" fill="#18324b">
              아래층
            </text>
            <text x="590" y="55" fontSize="22" fontWeight="700" fill="#18324b">
              위층
            </text>

            <rect x="65" y="125" width="150" height="64" rx="12" fill="#dcecff" stroke="#2878b9" strokeWidth="2" />
            <text x="140" y="151" textAnchor="middle" fontSize="17" fontWeight="700" fill="#18324b">
              3로 스위치 A
            </text>
            <text x="140" y="174" textAnchor="middle" fontSize="13" fill="#526579">
              아래층에서 조작
            </text>

            <rect x="545" y="125" width="150" height="64" rx="12" fill="#dcecff" stroke="#2878b9" strokeWidth="2" />
            <text x="620" y="151" textAnchor="middle" fontSize="17" fontWeight="700" fill="#18324b">
              3로 스위치 B
            </text>
            <text x="620" y="174" textAnchor="middle" fontSize="13" fill="#526579">
              위층에서 조작
            </text>

            <path
              d="M215 157 H280 Q300 157 315 177 L350 215"
              stroke="#2878b9"
              strokeWidth="4"
              fill="none"
              strokeDasharray="8 6"
            />
            <path
              d="M475 55 L505 85 Q520 100 545 157"
              stroke="#2878b9"
              strokeWidth="4"
              fill="none"
              strokeDasharray="8 6"
            />

            <g transform="translate(380 235)">
              <circle r="23" fill="#fff1c7" stroke="#c18a16" strokeWidth="3" />
              <path d="M-10 26h20M-7 32h14" stroke="#c18a16" strokeWidth="3" strokeLinecap="round" />
              <path d="M-12 -8q12 -15 24 0" fill="none" stroke="#e3ad36" strokeWidth="2" />
            </g>
            <text x="380" y="285" textAnchor="middle" fontSize="17" fontWeight="700" fill="#18324b">
              복도 전등 1개
            </text>
            <text x="380" y="34" textAnchor="middle" fontSize="14" fontWeight="700" fill="#2878b9">
              두 장소에서 같은 전등을 조작
            </text>
          </svg>
        </div>

        <div className="rounded-xl bg-sky-50 border-l-4 border-sky-500 px-4 py-3 text-xs sm:text-sm text-slate-800 leading-relaxed">
          <strong className="text-sky-900">문제에서 가장 중요한 말은 &ldquo;두 곳에서&rdquo;입니다.</strong>
          <br />
          전등이 하나이고, 스위치를 조작하는 장소가 두 군데라는 뜻입니다.
        </div>
      </section>

      {/* 2. 문제에 나온 단어부터 이해하기 */}
      <section className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-xl bg-[#0b192c] text-amber-400 font-mono-tech font-bold text-sm flex items-center justify-center">
            2
          </span>
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
            문제에 나온 단어부터 이해하기
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-200 overflow-hidden">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-100 text-slate-800">
                <th className="py-3 px-4 font-bold w-32 sm:w-44">단어</th>
                <th className="py-3 px-4 font-bold">쉬운 뜻</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700">
              <tr>
                <td className="py-3 px-4 font-bold text-slate-900">점멸</td>
                <td className="py-3 px-4">불을 켜거나 끄는 것</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold text-slate-900">2개소</td>
                <td className="py-3 px-4">조작하는 장소가 두 군데라는 뜻</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold text-slate-900">단로 스위치</td>
                <td className="py-3 px-4">일반적인 스위치. 한 장소에서 전등을 켜고 끄는 데 사용</td>
              </tr>
              <tr className="bg-amber-50/50">
                <td className="py-3 px-4 font-bold text-amber-900">3로 스위치</td>
                <td className="py-3 px-4 font-semibold text-slate-900">
                  두 장소에서 같은 전등을 켜고 끌 수 있도록 사용하는 스위치
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. 일반 스위치와 3로 스위치 비교 */}
      <section className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-xl bg-[#0b192c] text-amber-400 font-mono-tech font-bold text-sm flex items-center justify-center">
            3
          </span>
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
            일반(단로) 스위치와 3로 스위치 비교
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-2">
            <div className="font-display font-bold text-sm text-slate-900">단로 스위치 (일반 1개소)</div>
            <svg viewBox="0 0 280 115" className="w-full h-auto bg-white rounded-xl border border-slate-200 p-2">
              <rect x="10" y="22" width="95" height="58" rx="9" fill="#eef3f7" stroke="#94a3b8" strokeWidth="1.5" />
              <text x="57" y="47" textAnchor="middle" fontSize="13" fontWeight="700" fill="#18324b">
                스위치
              </text>
              <text x="57" y="66" textAnchor="middle" fontSize="11" fill="#526579">
                한 곳
              </text>
              <path d="M105 51H205" stroke="#64748b" strokeWidth="3" />
              <circle cx="230" cy="51" r="17" fill="#fff1c7" stroke="#c18a16" strokeWidth="2.5" />
              <text x="230" y="89" textAnchor="middle" fontSize="12" fontWeight="700" fill="#18324b">
                전등
              </text>
            </svg>
            <p className="text-xs text-slate-600">방 문 앞처럼 한 장소에서만 켜고 끄는 기본 방식입니다.</p>
          </div>

          <div className="rounded-2xl border border-sky-200 bg-sky-50/50 p-4 space-y-2">
            <div className="font-display font-bold text-sm text-sky-900">3로 스위치 (계단·복도 2개소)</div>
            <svg viewBox="0 0 280 115" className="w-full h-auto bg-white rounded-xl border border-sky-200 p-2">
              <rect x="4" y="22" width="80" height="58" rx="9" fill="#dcecff" stroke="#2878b9" strokeWidth="1.5" />
              <text x="44" y="47" textAnchor="middle" fontSize="12" fontWeight="700" fill="#18324b">
                스위치 A
              </text>
              <text x="44" y="66" textAnchor="middle" fontSize="10" fill="#526579">
                아래층
              </text>
              <rect x="196" y="22" width="80" height="58" rx="9" fill="#dcecff" stroke="#2878b9" strokeWidth="1.5" />
              <text x="236" y="47" textAnchor="middle" fontSize="12" fontWeight="700" fill="#18324b">
                스위치 B
              </text>
              <text x="236" y="66" textAnchor="middle" fontSize="10" fill="#526579">
                위층
              </text>
              <path d="M84 51H196" stroke="#2878b9" strokeWidth="3" strokeDasharray="6 4" />
              <path d="M140 51V90" stroke="#64748b" strokeWidth="2" />
              <circle cx="140" cy="96" r="10" fill="#fff1c7" stroke="#c18a16" strokeWidth="2" />
            </svg>
            <p className="text-xs text-slate-700">두 장소 중 어느 쪽에서든 같은 전등을 자유롭게 켜고 끌 수 있습니다.</p>
          </div>
        </div>
      </section>

      {/* 4. 직접 눌러서 작동 개념 이해하기 */}
      <section className="rounded-3xl bg-[#0b192c] text-white border border-slate-800 p-5 sm:p-6 shadow-lg space-y-5">
        <div className="space-y-1">
          <div className="text-xs font-mono-tech font-bold text-amber-300 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4" />
            STEP 04 · 직접 눌러서 작동 원리 체험하기
          </div>
          <h2 className="font-display text-lg sm:text-xl font-bold">
            아래층 · 위층 스위치를 번갈아 눌러보세요!
          </h2>
          <p className="text-xs text-slate-300">
            실제 배선도가 아니라, 스위치를 누를 때 전등 상태가 어떻게 반대로 바뀌는지 보여주는 학습용 모형입니다.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={toggleLower}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm transition cursor-pointer"
          >
            {lowerUp ? <ToggleRight className="w-4 h-4" /> : <ToggleLeft className="w-4 h-4" />}
            <span>아래층 스위치 누르기</span>
          </button>
          <button
            type="button"
            onClick={toggleUpper}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs sm:text-sm transition cursor-pointer"
          >
            {upperUp ? <ToggleRight className="w-4 h-4" /> : <ToggleLeft className="w-4 h-4" />}
            <span>위층 스위치 누르기</span>
          </button>
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 font-bold text-xs sm:text-sm transition cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>처음 상태로</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          <div className="rounded-2xl bg-[#071120] border border-slate-700 p-5 flex flex-col items-center">
            <svg viewBox="0 0 220 150" className="w-48 h-auto select-none" aria-label="전등 상태 표시">
              <circle
                cx="110"
                cy="65"
                r="35"
                fill={lampOn ? '#ffd76a' : '#334155'}
                stroke={lampOn ? '#f59e0b' : '#64748b'}
                strokeWidth="4"
              />
              <path d="M92 105h36M98 113h24" stroke="#94a3b8" strokeWidth="5" strokeLinecap="round" />
              {lampOn && (
                <g stroke="#fbbf24" strokeWidth="4" strokeLinecap="round">
                  <path d="M110 12V2M110 128v10M57 65H45M175 65h-12M72 27l-8 -8M148 103l8 8M148 27l8 -8M72 103l-8 8" />
                </g>
              )}
            </svg>
            <div
              className={`font-display font-bold text-lg mt-1 ${
                lampOn ? 'text-amber-300' : 'text-slate-400'
              }`}
            >
              {lampOn ? '💡 전등 켜짐 (ON)' : '전등 꺼짐 (OFF)'}
            </div>
          </div>

          <div className="rounded-2xl bg-white/5 border border-white/10 p-5 space-y-2.5">
            <div className="text-xs font-mono-tech font-bold text-teal-300">지금 기억할 점</div>
            <p className="text-sm text-white font-semibold leading-relaxed">{lastAction}</p>
            <div className="text-xs font-mono-tech text-amber-300 bg-black/25 rounded-lg px-3 py-2 border border-white/10">
              어느 쪽을 눌러도: 꺼짐 → 켜짐 / 켜짐 → 꺼짐
            </div>
          </div>
        </div>
      </section>

      {/* 5. 시험 문제를 푸는 순서 */}
      <section className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-xl bg-[#0b192c] text-amber-400 font-mono-tech font-bold text-sm flex items-center justify-center">
            5
          </span>
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
            시험 문제를 푸는 4단계 순서
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { num: 1, title: '조작 장소 수 세기', desc: '아래층과 위층이므로 총 2곳입니다.' },
            { num: 2, title: '전등 수 확인하기', desc: '복도 전등 1개를 함께 제어합니다.' },
            {
              num: 3,
              title: '어떤 방식인지 찾기',
              desc: '두 장소에서 하나의 전등을 조작하므로 3로 점멸 방식입니다.',
            },
            {
              num: 4,
              title: '스위치 개수 정하기',
              desc: '양쪽 장소에 3로 스위치를 하나씩 둡니다. 총 2개입니다.',
            },
          ].map((s) => (
            <div
              key={s.num}
              className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 flex items-start gap-3"
            >
              <span className="w-7 h-7 rounded-full bg-sky-100 text-sky-800 font-mono-tech font-extrabold text-xs flex items-center justify-center shrink-0">
                {s.num}
              </span>
              <div>
                <div className="font-bold text-sm text-slate-900">{s.title}</div>
                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. 비슷한 문제와 비교 + 최종 암기 문장 */}
      <section className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-6 shadow-xs space-y-5">
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-xl bg-[#0b192c] text-amber-400 font-mono-tech font-bold text-sm flex items-center justify-center">
            6
          </span>
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
            비슷한 문제와 한눈에 비교 (1개소 · 2개소 · 3개소)
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-200 overflow-hidden">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#0b192c] text-white">
                <th className="py-3 px-4 font-bold">상황</th>
                <th className="py-3 px-4 font-bold">필요한 스위치 구성</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700">
              <tr>
                <td className="py-3 px-4 font-semibold">한 장소(1개소)에서 전등 제어</td>
                <td className="py-3 px-4">단로 스위치 1개</td>
              </tr>
              <tr className="bg-teal-50/70">
                <td className="py-3 px-4 font-bold text-teal-900">두 장소(2개소)에서 전등 제어</td>
                <td className="py-3 px-4 font-extrabold text-teal-800">3로 스위치 2개</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold">세 장소(3개소)에서 전등 제어</td>
                <td className="py-3 px-4 font-bold text-slate-900">
                  양 끝에 3로 스위치 2개 + 중간에 4로 스위치 1개
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="rounded-2xl bg-teal-50 border border-teal-300 p-5 text-center space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-800">
            <CheckCircle2 className="w-4 h-4" />
            시험 핵심 암기 문장
          </div>
          <div className="font-display text-xl sm:text-2xl font-extrabold text-teal-900">
            3로 스위치 2개
          </div>
          <p className="text-xs sm:text-sm text-teal-900 font-semibold">
            &ldquo;두 곳에서 하나의 전등을 조작하면, 양 끝에 3로 스위치 2개!&rdquo;
          </p>
        </div>

        <p className="text-[11px] text-slate-500">
          ※ 이 페이지는 전기기능사 시험 개념 학습용입니다. 실제 배선은 감전 위험이 있으므로 전원을 차단하고,
          자격을 갖춘 사람의 지도 없이 직접 결선하지 마세요.
        </p>
      </section>

      {/* 다음 단계 연결 */}
      <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#0b192c] text-white p-5 border border-slate-800">
        <div>
          <div className="text-xs font-mono-tech text-amber-300 font-bold">NEXT STEP</div>
          <div className="font-display font-bold text-base sm:text-lg mt-0.5">
            3로 스위치 원리가 잡혔다면, 전기설비 배선재료 단원으로 돌아가 문제를 풀어볼까요?
          </div>
        </div>
        <Link
          to="/study/facilities?lesson=fac-1"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs sm:text-sm font-bold transition"
        >
          <span>전기설비 1단원으로 이동</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
};
