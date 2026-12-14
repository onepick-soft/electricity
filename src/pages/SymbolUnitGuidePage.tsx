import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Flame,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Tag,
  XCircle,
} from 'lucide-react';
import { MathFormula } from '../components/MathFormula';

interface CoreElementRow {
  name: string;
  symbol: string;
  symbolOrigin: string;
  unit: string;
  unitRead: string;
  unitOrigin: string;
  exampleSentence: string;
  analogy: string;
  accentBg: string;
  accentText: string;
}

const CORE_SIX_ELEMENTS: CoreElementRow[] = [
  {
    name: '전하',
    symbol: 'Q',
    symbolOrigin: 'Quantity of charge (전기 알갱이 양)',
    unit: 'C',
    unitRead: '쿨롱',
    unitOrigin: '전기력 법칙 과학자 쿨롱(Coulomb)',
    exampleSentence: 'Q = 10C (전하량은 10쿨롱)',
    analogy: '물 자체의 양 (전기 알갱이의 총량)',
    accentBg: 'bg-indigo-100',
    accentText: 'text-indigo-900',
  },
  {
    name: '전류',
    symbol: 'I',
    symbolOrigin: 'Intensity (1초당 이동하는 전하의 양)',
    unit: 'A',
    unitRead: '암페어',
    unitOrigin: '전자기학 과학자 암페어(Ampere)',
    exampleSentence: 'I = 5A (전류는 5암페어)',
    analogy: '1초당 호스를 흐르는 물의 양',
    accentBg: 'bg-sky-100',
    accentText: 'text-sky-900',
  },
  {
    name: '전압',
    symbol: 'V (또는 E)',
    symbolOrigin: 'Voltage (1C 이동 시 하는 일의 양)',
    unit: 'V',
    unitRead: '볼트',
    unitOrigin: '전지를 만든 과학자 볼타(Volta)',
    exampleSentence: 'V = 220V (전압은 220볼트)',
    analogy: '전기를 앞으로 미는 수압 (물탱크 높이)',
    accentBg: 'bg-amber-100',
    accentText: 'text-amber-900',
  },
  {
    name: '저항',
    symbol: 'R',
    symbolOrigin: 'Resistance (전류 흐름을 방해하는 성질)',
    unit: 'Ω',
    unitRead: '옴',
    unitOrigin: '옴의 법칙 과학자 옴(Ohm)',
    exampleSentence: 'R = 10Ω (저항은 10옴)',
    analogy: '좁아진 파이프 (물 흐름 방해 구간)',
    accentBg: 'bg-rose-100',
    accentText: 'text-rose-900',
  },
  {
    name: '전력',
    symbol: 'P',
    symbolOrigin: 'Power (1초 동안 사용하는 전기 에너지)',
    unit: 'W',
    unitRead: '와트',
    unitOrigin: '증기기관 과학자 와트(Watt)',
    exampleSentence: 'P = 1,500W (전력은 1,500와트)',
    analogy: '순간 출력·속도 (물레방아 파워)',
    accentBg: 'bg-teal-100',
    accentText: 'text-teal-900',
  },
  {
    name: '전력량',
    symbol: 'W',
    symbolOrigin: 'Work (일정 시간 사용한 전기의 총량)',
    unit: 'J, Wh, kWh',
    unitRead: '줄·와트시',
    unitOrigin: '전력(W) × 시간(h) 누적 에너지',
    exampleSentence: 'W = 1kWh (전기요금 기준)',
    analogy: '누적 에너지 (한 달 쓴 물의 총량)',
    accentBg: 'bg-violet-100',
    accentText: 'text-violet-900',
  },
];

const OVERLAP_TRAPS = [
  {
    letter: 'W',
    asSymbol: '전력량 (일·에너지)',
    symbolFormula: 'W = P × t',
    asUnit: '와트 (전력의 단위)',
    unitExample: '100 W',
  },
  {
    letter: 'C',
    asSymbol: '정전용량 (콘덴서)',
    symbolFormula: 'Q = C × V',
    asUnit: '쿨롱 (전하량의 단위)',
    unitExample: '10 C',
  },
  {
    letter: 'H',
    asSymbol: '자계의 세기 (또는 열량)',
    symbolFormula: 'H = NI / l',
    asUnit: '헨리 (인덕턴스의 단위)',
    unitExample: '5 H',
  },
];

const BONUS_ELEMENTS = [
  {
    name: '정전용량 (콘덴서)',
    symbol: 'C',
    unit: 'F (패럿)',
    meaning: '전기를 저장하는 그릇의 크기 (Q = C × V)',
  },
  {
    name: '인덕턴스 (코일)',
    symbol: 'L',
    unit: 'H (헨리)',
    meaning: '전류 변화를 방해하는 코일의 성질',
  },
  {
    name: '주파수',
    symbol: 'f',
    unit: 'Hz (헤르츠)',
    meaning: '교류 전기가 1초에 몇 번 흔들리는지 (한국 60Hz)',
  },
  {
    name: '주기',
    symbol: 'T',
    unit: 's (초)',
    meaning: '교류 전기가 한 바퀴 도는 데 걸리는 시간 (T = 1 ÷ f)',
  },
];

interface SpeedQuizItem {
  id: string;
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

const SPEED_QUIZZES: SpeedQuizItem[] = [
  {
    id: 'su-q1',
    question: '공식 V = I × R 에서 "I"는 무엇의 기호인가요?',
    options: ['전압', '전류', '저항', '전력'],
    answerIndex: 1,
    explanation: 'I는 전류의 세기(Intensity)에서 따온 "전류"의 기호이고, 단위는 A(암페어)입니다.',
  },
  {
    id: 'su-q2',
    question: '"10Ω" 처럼 숫자 뒤에 붙는 Ω(옴)은 무엇의 단위인가요?',
    options: ['전압의 단위', '전류의 단위', '저항의 단위', '전력의 단위'],
    answerIndex: 2,
    explanation: 'Ω(옴)은 전류의 흐름을 방해하는 정도인 "저항(기호 R)"의 단위입니다.',
  },
  {
    id: 'su-q3',
    question: '다음 중 "전력"의 기호와 단위가 올바르게 짝지어진 것은?',
    options: ['기호 W / 단위 P', '기호 P / 단위 W', '기호 I / 단위 W', '기호 R / 단위 A'],
    answerIndex: 1,
    explanation: '전력(Power)은 공식에서 기호 P로 쓰고, 숫자 뒤에는 단위 W(와트)를 붙입니다. 예: P = 100W',
  },
  {
    id: 'su-q4',
    question: '문제에 "전류 I [A]를 구하시오"라고 적혀 있을 때, 괄호 [A]의 뜻은?',
    options: [
      'A라는 공식에 대입하라는 뜻',
      '정답 숫자 뒤에 붙일 단위가 암페어(A)라는 뜻',
      '전압이 220V라는 뜻',
      '저항을 곱하라는 뜻',
    ],
    answerIndex: 1,
    explanation: '시험 문제에서 대괄호 [ ] 안에 적힌 알파벳은 항상 "단위"를 알려주는 표시입니다!',
  },
  {
    id: 'su-q5',
    question: '전압은 공식 기호와 숫자 뒤 단위가 똑같이 어떤 알파벳을 쓰나요?',
    options: ['A', 'R', 'V', 'W'],
    answerIndex: 2,
    explanation: '전압은 기호도 V(Voltage), 단위도 V(볼트)라서 "V = 220V"처럼 표기합니다.',
  },
  {
    id: 'su-q6',
    question: '"헤어드라이기 1,500W"에서 1,500 뒤에 붙은 W는 기호일까요, 단위일까요?',
    options: ['공식 기호 (일·에너지)', '숫자 뒤 단위 (와트)', '저항 기호', '전류 단위'],
    answerIndex: 1,
    explanation: '숫자 바로 뒤에 붙어 있으면 "단위(꼬리표)"입니다! 1,500W는 1,500와트(전력)를 뜻합니다.',
  },
];

export const SymbolUnitGuidePage: React.FC = () => {
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const solvedCount = Object.keys(answers).length;
  const correctCount = SPEED_QUIZZES.filter((q) => answers[q.id] === q.answerIndex).length;

  return (
    <div className="space-y-8 pb-8">
      {/* 상단 히어로 배너 */}
      <section className="rounded-3xl blueprint-grid text-white p-6 sm:p-8 border border-slate-800 space-y-4">
        <div className="inline-flex items-center gap-1.5 text-xs font-mono-tech font-bold px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 border border-amber-400/35">
          <Tag className="w-3.5 h-3.5" />
          QUICK CHEAT SHEET · 자주 열어보는 필수 암기표
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold leading-snug">
          전기 핵심 6대 물리량: <span className="text-amber-300">기호 vs 단위 · 열량 환산</span> 총정리
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl">
          공식을 볼 때 <strong>&ldquo;왜 전류는 I라고 쓰고 답에는 A를 붙이지?&rdquo;</strong>가 헷갈리는 이유는
          <strong> 기호(공식 이름표)</strong>와 <strong>단위(숫자 뒤 꼬리표)</strong>를 섞어서 보기 때문입니다.
          이 페이지에서 1분 만에 딱 구분하고, 헷갈릴 때마다 자주 열어보세요!
        </p>

        {/* 기호 vs 단위 핵심 2카드 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <div className="rounded-2xl bg-white/10 border border-white/15 p-4 space-y-1">
            <div className="text-xs font-mono-tech font-bold text-amber-300">
              1. 기호 (Symbol) = 공식 속 이름표
            </div>
            <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
              계산식을 짧게 쓰기 위해 붙인 알파벳 별명입니다.
              <br />
              예: <code className="font-mono-tech font-bold text-amber-300">V = I × R</code>,{' '}
              <code className="font-mono-tech font-bold text-amber-300">P = V × I</code>
            </p>
          </div>
          <div className="rounded-2xl bg-white/10 border border-white/15 p-4 space-y-1">
            <div className="text-xs font-mono-tech font-bold text-teal-300">
              2. 단위 (Unit) = 숫자 뒤 꼬리표
            </div>
            <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
              실제 크기(숫자) 바로 뒤에 붙여서 읽는 말입니다. (키 175<strong>cm</strong>, 몸무게 70<strong>kg</strong>처럼!)
              <br />
              예: <code className="font-mono-tech font-bold text-teal-300">220V</code>,{' '}
              <code className="font-mono-tech font-bold text-teal-300">5A</code>,{' '}
              <code className="font-mono-tech font-bold text-teal-300">10Ω</code>,{' '}
              <code className="font-mono-tech font-bold text-teal-300">1,500W</code>
            </p>
          </div>
        </div>
      </section>

      {/* 1. 전기 기초 4대 요소: 기호 vs 단위 핵심 암기표 */}
      <section className="space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-xl bg-[#0b192c] text-amber-400 font-mono-tech font-bold text-sm flex items-center justify-center">
              1
            </span>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              전기 핵심 6대 물리량 한눈에 비교표 (필수 암기)
            </h2>
          </div>
          <span className="text-xs font-mono-tech text-slate-500">
            시험 표기법: 기호 [단위] → 예: I [A]
          </span>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 shadow-xs overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-170">
            <thead>
              <tr className="bg-[#0b192c] text-white text-xs sm:text-sm">
                <th className="py-3.5 px-4 font-bold">물리량</th>
                <th className="py-3.5 px-4 font-bold text-amber-300">공식 기호 (이름표)</th>
                <th className="py-3.5 px-4 font-bold text-teal-300">숫자 뒤 단위 (꼬리표)</th>
                <th className="py-3.5 px-4 font-bold">실제 표기 예시</th>
                <th className="py-3.5 px-4 font-bold">물 비유</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-xs sm:text-sm text-slate-700">
              {CORE_SIX_ELEMENTS.map((row) => (
                <tr key={row.name} className="hover:bg-slate-50/80">
                  <td className="py-4 px-4">
                    <span
                      className={`inline-block px-2.5 py-1 rounded-lg font-display font-bold text-sm ${row.accentBg} ${row.accentText}`}
                    >
                      {row.name}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="font-mono-tech text-base font-extrabold text-slate-900">
                      {row.symbol}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">{row.symbolOrigin}</div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="font-mono-tech text-base font-extrabold text-teal-700">
                      {row.unit} <span className="text-xs font-sans font-bold text-slate-700">({row.unitRead})</span>
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">{row.unitOrigin}</div>
                  </td>
                  <td className="py-4 px-4">
                    <code className="px-2 py-1 rounded-lg bg-slate-100 text-slate-900 font-mono-tech text-xs font-bold">
                      {row.exampleSentence}
                    </code>
                  </td>
                  <td className="py-4 px-4 text-slate-700">{row.analogy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 2. 전력량 · 열량 필수 공식과 단위 환산 고리 */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-xl bg-[#0b192c] text-amber-400 font-mono-tech font-bold text-sm flex items-center justify-center">
            2
          </span>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
            전력량 · 열량 필수 공식과 단위 환산 고리
          </h2>
        </div>

        <div className="rounded-3xl bg-[#0b192c] text-white border border-slate-800 p-5 sm:p-6 space-y-5 shadow-lg">
          {/* 단위 환산 고리 */}
          <div className="rounded-2xl bg-white/5 border border-amber-400/35 p-4 sm:p-5 space-y-2.5 text-center">
            <div className="text-xs font-mono-tech font-bold text-amber-300">
              🔥 시험 초특급 빈출 · 전력량 ↔ 열량 단위 환산 고리
            </div>
            <div className="text-base sm:text-xl font-bold text-white overflow-x-auto py-1">
              <MathFormula
                latex="1\text{ kWh} = 1,000\text{ Wh} = 3,600,000\text{ J} = 860\text{ kcal}"
                displayMode
              />
            </div>
            <p className="text-xs text-slate-300">
              ※ 기본 관계: <strong className="text-teal-300">1 W = 1 J/s</strong> ·{' '}
              <strong className="text-teal-300">1 cal ≈ 4.186 J</strong> (반대로 1 J ≈ 0.24 cal) · 전력량 기본식:{' '}
              <strong className="text-amber-300">W = P × t</strong>
            </p>
          </div>

          {/* 열량(H) 계산 공식 2가지 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-white/5 border border-white/15 p-4 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
                <Flame className="w-4 h-4" />
                <span>① kW · 시간(h) 기준 열량 [kcal]</span>
              </div>
              <div className="bg-black/30 rounded-xl px-3 py-2.5 text-center">
                <MathFormula latex="H = 860 \times P\text{[kW]} \times t\text{[h]} \text{ [kcal]}" />
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                전력이 <strong>kW</strong>이고 시간이 <strong>시간(h)</strong>으로 주어지면 무조건 <strong>860</strong>을 곱해 <strong>kcal</strong>로 구합니다!
              </p>
            </div>

            <div className="rounded-2xl bg-white/5 border border-white/15 p-4 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-teal-300">
                <Flame className="w-4 h-4" />
                <span>② W · 초(s) 기준 열량 [cal]</span>
              </div>
              <div className="bg-black/30 rounded-xl px-3 py-2.5 text-center">
                <MathFormula latex="H = 0.24 \times P\text{[W]} \times t\text{[s]} \text{ [cal]}" />
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                전력이 <strong>W</strong>이고 시간이 <strong>초(s)</strong>로 주어지면 <strong>0.24</strong>를 곱해 <strong>cal</strong>로 구합니다! (줄의 법칙)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 알파벳 겹침 3대 함정 구분 (W, C, H) */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-xl bg-[#0b192c] text-amber-400 font-mono-tech font-bold text-sm flex items-center justify-center">
            3
          </span>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
            알파벳 겹침 3대 함정 구분 (W · C · H)
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-600">
          같은 알파벳이라도 <strong>공식 자리에 있으면 물리량 기호</strong>, <strong>숫자 뒤에 붙으면 단위</strong>입니다!
        </p>

        <div className="rounded-2xl bg-white border border-slate-200 shadow-xs overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[540px]">
            <thead>
              <tr className="bg-[#0b192c] text-white text-xs sm:text-sm">
                <th className="py-3 px-4 font-bold w-24 text-center">알파벳</th>
                <th className="py-3 px-4 font-bold text-amber-300">공식 자리 (물리량 기호)</th>
                <th className="py-3 px-4 font-bold text-teal-300">숫자 뒤 (단위)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
              {OVERLAP_TRAPS.map((item) => (
                <tr key={item.letter} className="hover:bg-amber-50/40">
                  <td className="py-3.5 px-4 text-center">
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#0b192c] text-amber-300 font-mono-tech text-lg font-extrabold">
                      {item.letter}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <strong className="text-slate-900">{item.asSymbol}</strong>{' '}
                    <code className="ml-1.5 px-2 py-0.5 rounded bg-amber-50 border border-amber-200 font-mono-tech text-xs font-bold text-amber-900">
                      {item.symbolFormula}
                    </code>
                  </td>
                  <td className="py-3.5 px-4">
                    <strong className="text-teal-800">{item.asUnit}</strong>{' '}
                    <code className="ml-1.5 px-2 py-0.5 rounded bg-teal-50 border border-teal-200 font-mono-tech text-xs font-bold text-teal-900">
                      {item.unitExample}
                    </code>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. 초보자가 가장 자주 헷갈리는 4가지 함정 */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-xl bg-[#0b192c] text-amber-400 font-mono-tech font-bold text-sm flex items-center justify-center">
            4
          </span>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
            초보자가 100% 헷갈리는 4가지 함정
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-white border border-amber-200 p-5 space-y-2 shadow-xs">
            <div className="flex items-center gap-2 text-amber-800 font-bold text-sm">
              <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
              <span>함정 ① 전압은 기호도 V, 단위도 V!</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              공식 앞의 <strong className="font-mono-tech">V</strong>는 &ldquo;전압&rdquo;이라는 이름이고, 숫자 뒤의{' '}
              <strong className="font-mono-tech">220V</strong>는 &ldquo;220볼트&rdquo;라는 단위입니다. 그래서{' '}
              <code className="px-1.5 py-0.5 rounded bg-amber-50 font-mono-tech font-bold text-amber-900">
                V = 220V
              </code>
              라고 써도 틀린 게 아니라 아주 정상적인 표기입니다!
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-sky-200 p-5 space-y-2 shadow-xs">
            <div className="flex items-center gap-2 text-sky-900 font-bold text-sm">
              <Lightbulb className="w-4 h-4 text-sky-500 shrink-0" />
              <span>함정 ② 전류는 왜 C가 아니라 기호 I, 단위 A일까?</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              전류(Current)의 첫 글자 <strong>C</strong>는 이미 쿨롱(전하량 단위)이 먼저 쓰고 있어서, 전류의 세기(
              <strong>I</strong>ntensity)에서 <strong>I</strong>를 가져왔습니다. 단위는 전류를 연구한 과학자 이름
              암페어(<strong>A</strong>)를 씁니다.
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-rose-200 p-5 space-y-2 shadow-xs">
            <div className="flex items-center gap-2 text-rose-900 font-bold text-sm">
              <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0" />
              <span>함정 ③ 전력 단위 [W] vs 전력량 기호 W 구별!</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              숫자 뒤에 붙은 <strong>100W</strong>는 <strong>전력(P)의 단위 와트</strong>입니다. 반대로 공식 맨 앞에
              등장하는 <strong>W = P × t</strong>의 W는 <strong>일·전력량(Work)의 기호</strong>이며 단위는{' '}
              <strong>J(줄)</strong>이나 <strong>Wh(와트시)</strong>를 씁니다.
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-teal-200 p-5 space-y-2 shadow-xs">
            <div className="flex items-center gap-2 text-teal-900 font-bold text-sm">
              <BookOpen className="w-4 h-4 text-teal-600 shrink-0" />
              <span>함정 ④ 시험지 대괄호 [ ] 읽는 법</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              전기기능사 문제에 <code className="px-1.5 py-0.5 rounded bg-teal-50 font-mono-tech font-bold">저항 R [Ω]</code>,{' '}
              <code className="px-1.5 py-0.5 rounded bg-teal-50 font-mono-tech font-bold">전력 P [W]</code>처럼 적혀
              있다면, <strong>앞의 알파벳 = 공식 기호</strong>, <strong>[ ] 대괄호 안 = 단위</strong>라는 뜻입니다.
            </p>
          </div>
        </div>
      </section>

      {/* 3. 보너스: 함께 자주 나오는 확장 4개 */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-xl bg-slate-800 text-teal-300 font-mono-tech font-bold text-sm flex items-center justify-center">
            +
          </span>
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
            보너스 · 4대 요소 다음에 바로 나오는 추가 4개
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {BONUS_ELEMENTS.map((item) => (
            <div
              key={item.name}
              className="rounded-2xl bg-white border border-slate-200 p-4 space-y-2 shadow-xs"
            >
              <div className="font-display font-bold text-sm text-slate-900">{item.name}</div>
              <div className="flex items-center gap-2 text-xs font-mono-tech">
                <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-bold">
                  기호 {item.symbol}
                </span>
                <span className="px-2 py-0.5 rounded bg-teal-100 text-teal-900 font-bold">
                  단위 {item.unit}
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{item.meaning}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. 3초 기호 vs 단위 스피드 체크 */}
      <section className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-6 shadow-xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs font-mono-tech font-bold text-amber-600 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              3초 자가 점검 퀴즈 (들어올 때마다 가볍게 눌러보세요!)
            </div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 mt-0.5">
              기호 vs 단위 헷갈림 완전 탈출 체크 ({correctCount}/{SPEED_QUIZZES.length})
            </h2>
          </div>

          {solvedCount > 0 && (
            <button
              type="button"
              onClick={() => setAnswers({})}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>다시 풀기</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SPEED_QUIZZES.map((q, idx) => {
            const chosen = answers[q.id];
            const isSolved = chosen !== undefined;
            const isCorrect = chosen === q.answerIndex;

            return (
              <div
                key={q.id}
                className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-3"
              >
                <div className="text-xs sm:text-sm font-bold text-slate-900 flex items-start gap-2">
                  <HelpCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <span>
                    Q{idx + 1}. {q.question}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {q.options.map((opt, optIdx) => {
                    const picked = chosen === optIdx;
                    const rightOpt = optIdx === q.answerIndex;
                    let btnClass =
                      'bg-white hover:bg-amber-50 text-slate-800 border-slate-200';
                    if (isSolved) {
                      if (rightOpt) {
                        btnClass = 'bg-teal-600 text-white border-teal-600';
                      } else if (picked) {
                        btnClass = 'bg-rose-500 text-white border-rose-500';
                      } else {
                        btnClass = 'bg-white text-slate-400 border-slate-200';
                      }
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                        className={`px-3 py-2 rounded-xl border text-xs font-bold text-left transition cursor-pointer ${btnClass}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {isSolved && (
                  <div
                    className={`rounded-xl px-3 py-2 text-xs leading-relaxed flex items-start gap-1.5 ${
                      isCorrect
                        ? 'bg-teal-50 text-teal-900 border border-teal-200'
                        : 'bg-rose-50 text-rose-900 border border-rose-200'
                    }`}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    )}
                    <span>{q.explanation}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 다음 단계 연결 */}
      <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#0b192c] text-white p-5 border border-slate-800">
        <div>
          <div className="text-xs font-mono-tech text-amber-300 font-bold">NEXT STEP</div>
          <div className="font-display font-bold text-base sm:text-lg mt-0.5">
            기호와 단위가 구분됐다면, 이제 마법의 삼각형 공식에 바로 넣어볼까요?
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            to="/start/waterwheel"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-bold transition"
          >
            <span>물탱크 · 물레방아 복습</span>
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
