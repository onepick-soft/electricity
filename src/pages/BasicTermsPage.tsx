import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Droplets,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  Sparkles,
  XCircle,
  Zap,
} from 'lucide-react';

interface WaterTermCard {
  num: string;
  term: string;
  english: string;
  symbolUnit?: string;
  easyMeaning: string;
  waterAnalogy: string;
  realExample: string;
}

interface PriorityStage {
  id: string;
  rankLabel: string;
  title: string;
  subtitle: string;
  terms: WaterTermCard[];
}

const PRIORITY_STAGES: PriorityStage[] = [
  {
    id: 'rank-1',
    rankLabel: '1순위 · 가장 먼저!',
    title: '전기의 5대 주인공 (전자·전하·전압·전류·저항)',
    subtitle: '공식보다 먼저 "무엇이 움직이고, 무엇이 밀어주고, 무엇이 방해하는지" 수도관으로 이해하세요.',
    terms: [
      {
        num: '①',
        term: '전자',
        english: 'Electron',
        symbolUnit: 'e⁻',
        easyMeaning: '음(-)전기를 띠고 전선 속을 실제로 움직이며 전기를 운반하는 아주 작은 알갱이입니다.',
        waterAnalogy: '수도관 속을 꽉 채우고 굴러가는 작은 "물방울 알갱이"와 같습니다.',
        realExample: '구리 전선 속 자유전자가 일제히 이동하면서 전류가 흐릅니다.',
      },
      {
        num: '②',
        term: '전하',
        english: 'Electric Charge',
        symbolUnit: 'Q [C, 쿨롱]',
        easyMeaning: '전기가 가지고 있는 성질(+/-) 또는 전기 알갱이가 모인 총량입니다.',
        waterAnalogy: '물통에 담긴 "물의 총량(몇 L인지)"과 같습니다.',
        realExample: '양전하(+)와 음전하(-) 두 종류가 있으며, 전자는 음전하(-)를 띱니다.',
      },
      {
        num: '③',
        term: '전압',
        english: 'Voltage',
        symbolUnit: 'V [V, 볼트]',
        easyMeaning: '전기를 앞으로 흐르게 밀어주는 원인(전기적 높이 차이 = 전위차)입니다.',
        waterAnalogy: '높은 물탱크가 물을 아래로 밀어내는 "수압(높이 차이)"입니다.',
        realExample: '건전지 1.5V, 우리 집 콘센트 220V! 단, 길이(회로)가 연결돼야 전류가 흐릅니다.',
      },
      {
        num: '④',
        term: '전류',
        english: 'Current',
        symbolUnit: 'I [A, 암페어]',
        easyMeaning: '1초 동안 전선을 통과해 이동하는 전하의 흐름(양)입니다.',
        waterAnalogy: '수도꼭지를 틀었을 때 1초마다 쏟아져 나오는 "물줄기의 굵기(유량)"입니다.',
        realExample: '1A는 1초 동안 1쿨롱(C)의 전하가 지나가는 전류 세기입니다.',
      },
      {
        num: '⑤',
        term: '저항',
        english: 'Resistance',
        symbolUnit: 'R [Ω, 옴]',
        easyMeaning: '전류의 흐름을 방해하는 정도입니다.',
        waterAnalogy: '물 호스를 발로 살짝 밟았거나 돌멩이가 끼어 "좁아진 파이프 구간"입니다.',
        realExample: '저항이 클수록 전류가 적게 흐르고, 전기난로는 이 저항을 이용해 열을 냅니다.',
      },
    ],
  },
  {
    id: 'rank-2',
    rankLabel: '2순위 · 재질과 종류',
    title: '전기가 통하는 재료 & 직류(DC)·교류(AC)',
    subtitle: '전선이 왜 구리+고무로 만들어졌는지, 건전지와 집 콘센트가 뭐가 다른지 구분합니다.',
    terms: [
      {
        num: '⑥',
        term: '도체',
        english: 'Conductor',
        easyMeaning: '전기가 아주 잘 통하는 물질입니다.',
        waterAnalogy: '물이 막힘없이 콸콸 흐르는 "넓고 매끈한 수도관 안쪽"입니다.',
        realExample: '구리, 알루미늄, 은 — 전선 속 심선으로 구리를 가장 많이 씁니다.',
      },
      {
        num: '⑦',
        term: '절연체',
        english: 'Insulator',
        easyMeaning: '전기가 거의 통하지 않게 막아주는 물질입니다.',
        waterAnalogy: '물이 바깥으로 새지 않게 감싸는 "고무 호스 겉껍질"입니다.',
        realExample: '고무, 플라스틱, 유리, 도자기 — 전선 피복으로 감전과 합선을 막습니다.',
      },
      {
        num: '⑧',
        term: '반도체',
        english: 'Semiconductor',
        easyMeaning: '조건에 따라 도체처럼 통하기도, 절연체처럼 막기도 하는 중간 성질 물질입니다.',
        waterAnalogy: '필요할 때만 열었다 닫았다 조절하는 "자동 조절 밸브"입니다.',
        realExample: '실리콘, 게르마늄 — 스마트폰, 컴퓨터 CPU, 다이오드 핵심 재료입니다.',
      },
      {
        num: '⑨',
        term: '직류 (DC)',
        english: 'Direct Current',
        symbolUnit: 'DC',
        easyMeaning: '방향이 바뀌지 않고 한쪽으로만 똑바로 흐르는 전기입니다.',
        waterAnalogy: '계곡물이 위에서 아래로 "한 방향으로만 꾸준히 흐르는 강물"입니다.',
        realExample: '건전지, 보조배터리, 스마트폰 배터리는 모두 직류입니다.',
      },
      {
        num: '⑩',
        term: '교류 (AC)',
        english: 'Alternating Current',
        symbolUnit: 'AC',
        easyMeaning: '방향(+/-)과 세기가 시간에 따라 주기적으로 앞뒤로 바뀌는 전기입니다.',
        waterAnalogy: '바닷물이 밀려왔다 빠져나갔다 반복하는 "파도"와 같습니다.',
        realExample: '한국 가정용 콘센트(220V, 60Hz)와 건물 전원이 모두 교류입니다.',
      },
    ],
  },
  {
    id: 'rank-3',
    rankLabel: '3순위 · 회로와 안전',
    title: '전기의 길(회로), 직렬·병렬, 단락·접지',
    subtitle: '스위치를 켜고 끄는 원리와 집 안 멀티탭·합선·접지 안전 개념을 익힙니다.',
    terms: [
      {
        num: '⑪',
        term: '전원 & 부하',
        english: 'Source & Load',
        easyMeaning: '전기를 공급하는 장치가 "전원", 전기를 받아 일하는 가전제품이 "부하"입니다.',
        waterAnalogy: '물을 퍼 올리는 펌프가 "전원", 물줄기로 돌아가는 물레방아가 "부하"입니다.',
        realExample: '전원: 건전지·발전기 / 부하: 전구·선풍기·전기히터',
      },
      {
        num: '⑫',
        term: '개방회로 & 폐회로',
        english: 'Open & Closed Circuit',
        easyMeaning: '길이 끊어져 전기가 못 흐르면 "개방(OFF)", 둥글게 이어져 흐르면 "폐회로(ON)"입니다.',
        waterAnalogy: '수도꼭지를 잠가 물길이 막히면 개방(OFF), 열어 연결되면 폐회로(ON)입니다.',
        realExample: '전등 스위치를 끄면 회로가 열려(개방) 전류가 멈춥니다.',
      },
      {
        num: '⑬',
        term: '직렬연결',
        english: 'Series',
        symbolUnit: '전류(I) 일정',
        easyMeaning: '부품을 기차 칸처럼 한 줄(외길)로 이어 붙이는 연결 방식입니다.',
        waterAnalogy: '외길 파이프에 물레방아 2개를 나란히 줄 세운 것! 물줄기(전류)는 어디나 같습니다.',
        realExample: '저항은 그대로 더해지고(R1+R2), 중간에 하나가 끊기면 전체가 멈춥니다.',
      },
      {
        num: '⑭',
        term: '병렬연결',
        english: 'Parallel',
        symbolUnit: '전압(V) 일정',
        easyMeaning: '부품을 여러 갈래 길로 나누어 나란히 연결하는 방식입니다.',
        waterAnalogy: '큰 수도관에서 주방·욕실로 갈래를 나눈 것! 모든 곳에 같은 수압(220V)이 걸립니다.',
        realExample: '우리 집 콘센트·전등은 모두 병렬이라 하나를 꺼도 나머지가 켜집니다.',
      },
      {
        num: '⑮',
        term: '단락 (합선)',
        english: 'Short Circuit',
        easyMeaning: '전기가 부하를 거치지 않고 (+)선과 (-)선이 바로 닿아 엄청난 전류가 흐르는 사고입니다.',
        waterAnalogy: '댐 벽이 무너져 물이 통제 없이 한꺼번에 쏟아져 나오는 위험한 상태입니다.',
        realExample: '피복이 벗겨져 두 선이 닿으면 불꽃·화재 위험이 커서 차단기가 즉시 끊어줍니다.',
      },
      {
        num: '⑯',
        term: '접지',
        english: 'Ground (PE)',
        symbolUnit: '녹색-노란색',
        easyMeaning: '가전제품 금속 껍데기를 땅과 연결해 누전 시 전기를 땅으로 안전하게 빼주는 장치입니다.',
        waterAnalogy: '집에 물이 넘칠 때 사람에게 안 튀고 땅속 하수구로 바로 빼주는 "비상 배수관"입니다.',
        realExample: '세탁기·냉장고 콘센트의 양옆 금속 클립이 바로 접지 연결부입니다.',
      },
    ],
  },
  {
    id: 'rank-4',
    rankLabel: '4순위 · 에너지와 파형',
    title: '전력 · 전력량 · 주파수 · 주기 · 극성',
    subtitle: '전기요금(kWh)의 원리와 60Hz 교류 파형의 기본 용어를 구분합니다.',
    terms: [
      {
        num: '⑰',
        term: '전력',
        english: 'Power',
        symbolUnit: 'P = V×I [W]',
        easyMeaning: '전기가 1초마다 얼마나 빠르게 일을 하는지(순간 힘) 나타내는 양입니다.',
        waterAnalogy: '폭포수가 물레방아를 "지금 이 순간 얼마나 세게 돌리는가(순간 파워)"입니다.',
        realExample: '10W 전구보다 100W 전구가 같은 시간 동안 10배 더 많은 전력을 씁니다.',
      },
      {
        num: '⑱',
        term: '전력량',
        english: 'Electric Energy',
        symbolUnit: 'W = P×t [Wh, kWh]',
        easyMeaning: '전력(W)을 몇 시간(h) 동안 사용했는지 곱한 총 누적 전기 사용량입니다.',
        waterAnalogy: '한 달 동안 쓴 "총 수도 사용량(수도요금 고지서 숫자)"과 같습니다.',
        realExample: '100W 전구를 10시간 켜면 1,000Wh = 1kWh (전기요금 계산 단위!).',
      },
      {
        num: '⑲',
        term: '주파수 & 주기',
        english: 'Frequency & Period',
        symbolUnit: 'f [Hz] / T = 1/f [s]',
        easyMeaning: '1초에 파도가 몇 번 치는지가 "주파수(f)", 파도 1번 치는 데 걸리는 시간이 "주기(T)"입니다.',
        waterAnalogy: '1초에 심장이 60번 뛰면 주파수 60Hz, 1번 뛰는 시간은 1/60초(약 0.0167초)가 주기입니다.',
        realExample: '대한민국 상용 전원은 1초에 60번 반복하는 60Hz입니다.',
      },
      {
        num: '⑳',
        term: '극성',
        english: 'Polarity',
        symbolUnit: '(+)극 / (-)극',
        easyMeaning: '전기의 플러스(+) 쪽과 마이너스(-) 쪽을 구분하는 성질입니다.',
        waterAnalogy: '물이 밀려 나오는 출구(+)와 들어가는 입구(-) 방향 표시와 같습니다.',
        realExample: '건전지 넣을 때 (+)·(-) 방향을 맞춰 끼워야 작동합니다.',
      },
    ],
  },
  {
    id: 'rank-5',
    rankLabel: '5순위 · 자기와 전자기',
    title: '자석의 힘(자기장·자속)과 발전기 원리(전자기 유도)',
    subtitle: '전기와 자석은 단짝입니다! 자석으로 전기를 만드는 발전기 원리를 이해합니다.',
    terms: [
      {
        num: '㉑',
        term: '자기장 & 자속',
        english: 'Magnetic Field & Flux',
        symbolUnit: 'Φ [Wb, 웨버]',
        easyMeaning: '자석 주변에 힘이 미치는 공간이 "자기장", 그 공간을 통과하는 자기력선 다발이 "자속"입니다.',
        waterAnalogy: '보이지 않는 바람이 부는 공간이 자기장, 그 바람의 줄기 다발이 자속(Φ)입니다.',
        realExample: '자석 N극과 S극은 끌어당기고, 같은 극끼리는 밀어냅니다.',
      },
      {
        num: '㉒',
        term: '전자기 유도 & 기전력',
        english: 'EM Induction & EMF',
        symbolUnit: 'E [V]',
        easyMeaning: '코일 근처에서 자석을 움직여 자기장을 변화시키면 저절로 전압(기전력 E)이 생기는 현상입니다.',
        waterAnalogy: '자석을 흔들어주면 보이지 않는 물펌프(기전력)가 켜져 전기를 만들어냅니다!',
        realExample: '발전소에서 터빈을 돌려 전기를 만드는 핵심 원리입니다.',
      },
      {
        num: '㉓',
        term: '정전기 & 전기장',
        english: 'Static Electricity',
        easyMeaning: '전하가 흐르지 않고 한곳에 쌓여 있는 현상이 "정전기", 전하 주변 힘의 공간이 "전기장"입니다.',
        waterAnalogy: '호스에 흐르지 않고 물풍선 안에 잔뜩 고여 있는 물과 같습니다.',
        realExample: '겨울철 스웨터를 벗거나 문고리를 잡을 때 찌릿하는 현상입니다.',
      },
    ],
  },
  {
    id: 'rank-6',
    rankLabel: '6순위 · 교류 & 핵심 장치',
    title: '교류 심화(리액턴스·임피던스·역률) & 필수 장치 7종',
    subtitle: '전기기능사 필기 단골 개념과 현장에서 매일 보는 7가지 전기 장치를 한눈에 정리합니다.',
    terms: [
      {
        num: '㉔',
        term: '리액턴스(X) & 임피던스(Z)',
        english: 'Reactance & Impedance',
        symbolUnit: 'X, Z [Ω]',
        easyMeaning: '교류에서 코일·콘덴서가 방해하는 게 "리액턴스(X)", 일반 저항(R)과 합친 총 방해가 "임피던스(Z)"입니다.',
        waterAnalogy: '일반 좁은 관(R)에 교류 전용 물결 장애물(X)까지 합친 총합 장애물이 임피던스(Z)입니다.',
        realExample: '직각삼각형 공식 Z = √(R² + X²) 으로 계산합니다.',
      },
      {
        num: '㉕',
        term: '역률 · 유효/무효/피상전력',
        english: 'Power Factor',
        symbolUnit: 'cosθ (0~1)',
        easyMeaning: '전체 공급 전기(피상 VA) 중 실제로 일하는 알짜(유효 W) 비율이 "역률(cosθ)", 헛도는 게 "무효(var)"입니다.',
        waterAnalogy: '맥주잔 전체 = 피상전력, 진짜 마시는 맥주 = 유효전력, 위쪽 거품 = 무효전력!',
        realExample: '3:4:5 삼각형에서 역률 cosθ = 4/5 = 0.8 (80%)로 연결됩니다.',
      },
      {
        num: '㉖',
        term: '변압기 · 전동기 · 발전기',
        english: 'Transformer · Motor · Generator',
        easyMeaning: '전압을 바꾸면 "변압기", 전기로 회전력을 내면 "전동기(모터)", 회전으로 전기를 만들면 "발전기"입니다.',
        waterAnalogy: '수압 조절기=변압기, 물로 도는 물레방아=전동기, 손으로 돌려 물 퍼올리는 펌프=발전기!',
        realExample: '전봇대 회색 통(변압기), 선풍기 모터(전동기), 수력·화력 발전기',
      },
      {
        num: '㉗',
        term: '퓨즈 · 차단기 · 다이오드 · 릴레이',
        english: 'Fuse · Breaker · Diode · Relay',
        easyMeaning: '과전류 시 녹아 끊는 "퓨즈", 자동 차단 "차단기", 한 방향만 통과 "다이오드", 전자석 스위치 "릴레이"입니다.',
        waterAnalogy: '일회용 안전마개=퓨즈, 재사용 밸브=차단기, 역류방지 밸브=다이오드, 원격 자동밸브=릴레이!',
        realExample: '집 두꺼비집(차단기), 충전기 정류회로(다이오드), 자동제어반(릴레이)',
      },
    ],
  },
];

const BASIC_CHECK_QUIZ = [
  {
    id: 'bt-q1',
    question: '문제 1. 전선 속을 움직이며 전기를 운반하는 아주 작은 입자는?',
    choices: ['전류', '전자', '저항'],
    answerIndex: 1,
    explanation: '물방울 알갱이처럼 음(-)전기를 띠고 실제로 움직이며 전기를 운반하는 입자는 "전자"입니다!',
  },
  {
    id: 'bt-q2',
    question: '문제 2. 전하가 이동하는 흐름(파이프 속 물줄기 양)을 뜻하는 용어는?',
    choices: ['전압', '전류', '전력'],
    answerIndex: 1,
    explanation: '전하가 이동하는 흐름이 "전류(I, 암페어 A)"이며, 밀어주는 압력은 전압(V)입니다.',
  },
  {
    id: 'bt-q3',
    question: '문제 3. 전류의 흐름을 방해하는 정도(좁아진 수도관)는?',
    choices: ['저항', '전압', '전하'],
    answerIndex: 0,
    explanation: '전류 흐름을 방해하는 정도는 "저항(R, 옴 Ω)"입니다.',
  },
  {
    id: 'bt-q4',
    question: '문제 4. 한국 가정용 콘센트(220V, 60Hz)에서 나오는 전기는?',
    choices: ['직류', '교류', '정전기'],
    answerIndex: 1,
    explanation: '건전지·배터리는 직류(DC), 가정용 콘센트 전원은 1초에 60번 방향이 바뀌는 "교류(AC)"입니다.',
  },
  {
    id: 'bt-q5',
    question: '문제 5. 전구·선풍기처럼 전기를 공급받아 실제로 사용하는 기기는?',
    choices: ['부하', '전원', '접지'],
    answerIndex: 0,
    explanation: '전기를 공급하는 쪽은 "전원", 전기를 받아 사용하는 기기는 "부하(Load)"라고 부릅니다.',
  },
];

export const BasicTermsPage: React.FC = () => {
  const [activeStageId, setActiveStageId] = useState<string>('rank-1');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [graded, setGraded] = useState(false);

  const activeStage =
    PRIORITY_STAGES.find((s) => s.id === activeStageId) ?? PRIORITY_STAGES[0];

  const answeredCount = Object.keys(quizAnswers).length;
  const correctCount = BASIC_CHECK_QUIZ.filter(
    (q) => quizAnswers[q.id] === q.answerIndex
  ).length;

  return (
    <div className="space-y-8">
      {/* 히어로 배너 */}
      <section className="rounded-3xl blueprint-grid text-white p-6 sm:p-8 border border-slate-800 space-y-4">
        <div className="inline-flex items-center gap-1.5 text-xs font-mono-tech font-bold px-2.5 py-1 rounded bg-sky-500/20 text-sky-300 border border-sky-400/35">
          <Droplets className="w-4 h-4" />
          STEP 00 · 공식 외우기 전에 반드시 보는 전기 입문 가이드
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold leading-snug">
          수도관 · 물 비유로 5분 만에 이해하는
          <br />
          완전 노베이스 <span className="text-amber-400">전기 기초 용어 6단계</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
          전기기능사 필기를 시작할 때 공식부터 외우면 금방 막힙니다.{' '}
          <strong className="text-white">무엇이 움직이는지(전자·전하), 무엇이 밀어주는지(전압), 무엇이 방해하는지(저항)</strong>를
          수도관 물 비유로 먼저 감을 잡으세요!
        </p>

        {/* 수도관 물 비유 1장 핵심 도식 */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 pt-2">
          {[
            { water: '💧 물방울 알갱이', elec: '전자 · 전하 (Q)', sub: '움직이는 주인공' },
            { water: '🏔️ 물탱크 수압', elec: '전압 (V, 볼트)', sub: '밀어주는 힘' },
            { water: '🌊 물줄기 굵기', elec: '전류 (I, 암페어)', sub: '1초당 흐르는 양' },
            { water: '🚧 좁아진 파이프', elec: '저항 (R, 옴)', sub: '흐름 방해꾼' },
            { water: '⚙️ 순간 회전 힘', elec: '전력 (P, 와트)', sub: '1초당 일하는 힘' },
            { water: '🧾 월 수도요금', elec: '전력량 (Wh/kWh)', sub: '시간 곱한 총량' },
          ].map((item) => (
            <div
              key={item.elec}
              className="p-3 rounded-2xl bg-white/5 border border-white/15 space-y-1 text-center"
            >
              <div className="text-xs text-sky-300 font-bold">{item.water}</div>
              <div className="text-[10px] text-slate-400">▼</div>
              <div className="font-display text-xs sm:text-sm font-bold text-amber-300">
                {item.elec}
              </div>
              <div className="text-[11px] text-slate-300">{item.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 1순위 ~ 6순위 학습 순서 탭 */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              처음부터 다 외우지 마세요! 1순위부터 순서대로 보기
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              각 단계 탭을 눌러 물·일상 비유와 함께 천천히 읽어보세요.
            </p>
          </div>
          <Link
            to="/glossary"
            className="text-xs font-bold text-blue-700 hover:underline flex items-center gap-1"
          >
            ㄱ~ㅎ 전체 용어 사전으로 보기 <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
          {PRIORITY_STAGES.map((stage) => {
            const active = stage.id === activeStage.id;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveStageId(stage.id)}
                className={`p-3 rounded-2xl border-2 text-left transition cursor-pointer ${
                  active
                    ? 'bg-[#0b192c] text-white border-[#0b192c] shadow-sm'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                }`}
              >
                <div
                  className={`text-[11px] font-mono-tech font-bold ${
                    active ? 'text-amber-400' : 'text-amber-700'
                  }`}
                >
                  {stage.rankLabel}
                </div>
                <div className="font-display font-bold text-xs mt-1 leading-snug line-clamp-2">
                  {stage.title.split('(')[0].trim()}
                </div>
              </button>
            );
          })}
        </div>

        {/* 선택된 순위의 용어 카드들 */}
        <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-7 space-y-5 shadow-2xs">
          <div className="border-b border-slate-100 pb-4">
            <span className="inline-block text-xs font-mono-tech font-bold px-2.5 py-0.5 rounded bg-amber-100 text-amber-900">
              {activeStage.rankLabel}
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mt-1.5">
              {activeStage.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">{activeStage.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {activeStage.terms.map((t) => (
              <div
                key={t.num + t.term}
                className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-lg font-bold text-amber-700">{t.num}</span>
                    <h4 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                      {t.term}
                    </h4>
                    <span className="text-xs font-mono-tech text-slate-500">({t.english})</span>
                  </div>
                  {t.symbolUnit && (
                    <span className="font-mono-tech text-xs font-bold px-3 py-1 rounded-lg bg-[#0b192c] text-amber-300">
                      {t.symbolUnit}
                    </span>
                  )}
                </div>

                <p className="text-sm sm:text-base font-bold text-slate-800 leading-relaxed">
                  {t.easyMeaning}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs sm:text-sm">
                  <div className="p-3.5 rounded-xl bg-sky-50 border border-sky-200 text-slate-800 flex items-start gap-2">
                    <Droplets className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-sky-950">물·일상 비유:</strong> {t.waterAnalogy}
                    </span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-amber-50/80 border border-amber-200 text-slate-800 flex items-start gap-2">
                    <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-amber-950">생활 속 예시:</strong> {t.realExample}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 기초 용어 5문제 즉석 확인 퀴즈 */}
      <section className="bg-white rounded-3xl border-2 border-slate-200 p-6 sm:p-8 space-y-5 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1 text-xs font-mono-tech font-bold px-2.5 py-0.5 rounded bg-teal-100 text-teal-900">
              <HelpCircle className="w-3.5 h-3.5" />
              제대로 이해했는지 30초 확인 테스트
            </span>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mt-1.5">
              기초 용어 5문제 ({answeredCount}/5 답변)
            </h2>
          </div>

          {graded && (
            <div className="flex items-center gap-2">
              <span className="px-4 py-2 rounded-xl bg-[#0b192c] text-amber-300 font-display font-bold text-sm">
                점수: {correctCount} / 5 정답!
              </span>
              <button
                type="button"
                onClick={() => {
                  setQuizAnswers({});
                  setGraded(false);
                }}
                className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> 다시 풀기
              </button>
            </div>
          )}
        </div>

        <div className="space-y-4">
          {BASIC_CHECK_QUIZ.map((q) => {
            const picked = quizAnswers[q.id];
            const isCorrect = picked === q.answerIndex;
            return (
              <div
                key={q.id}
                className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3"
              >
                <div className="font-bold text-sm sm:text-base text-slate-900">{q.question}</div>
                <div className="grid grid-cols-3 gap-2">
                  {q.choices.map((ch, idx) => {
                    const selected = picked === idx;
                    let cls =
                      'bg-white border-slate-200 text-slate-800 hover:border-slate-400';
                    if (graded) {
                      if (idx === q.answerIndex) {
                        cls = 'bg-teal-50 border-teal-500 text-teal-950 font-bold';
                      } else if (selected) {
                        cls = 'bg-rose-50 border-rose-500 text-rose-950';
                      }
                    } else if (selected) {
                      cls = 'bg-[#0b192c] border-[#0b192c] text-amber-300 font-bold';
                    }

                    return (
                      <button
                        key={ch}
                        type="button"
                        onClick={() => {
                          if (graded) return;
                          setQuizAnswers((prev) => ({ ...prev, [q.id]: idx }));
                        }}
                        className={`py-3 px-3 rounded-xl border-2 text-xs sm:text-sm font-semibold transition cursor-pointer ${cls}`}
                      >
                        {ch}
                      </button>
                    );
                  })}
                </div>

                {graded && (
                  <div
                    className={`p-3 rounded-xl text-xs sm:text-sm flex items-start gap-2 animate-rise ${
                      isCorrect
                        ? 'bg-teal-50 text-teal-950 border border-teal-200'
                        : 'bg-rose-50 text-rose-950 border border-rose-200'
                    }`}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
                    )}
                    <span>{q.explanation}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            disabled={answeredCount < BASIC_CHECK_QUIZ.length}
            onClick={() => setGraded(true)}
            className={`px-6 py-3 rounded-xl font-display font-bold text-sm transition cursor-pointer ${
              answeredCount === BASIC_CHECK_QUIZ.length
                ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-sm'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            {answeredCount === BASIC_CHECK_QUIZ.length
              ? '5문제 채점하기 ✓'
              : `5문제를 모두 선택해 주세요 (${answeredCount}/5)`}
          </button>

          <div className="flex flex-wrap gap-2">
            <Link
              to="/formula/basics"
              className="px-4 py-3 rounded-xl bg-[#0b192c] text-amber-300 font-bold text-xs sm:text-sm flex items-center gap-1.5"
            >
              <Zap className="w-4 h-4" />
              <span>다음 단계: 기초 공식(V=IR) 암기 →</span>
            </Link>
            <Link
              to="/start/math-basics"
              className="px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs sm:text-sm flex items-center gap-1"
            >
              <Sparkles className="w-4 h-4 text-teal-600" />
              <span>기초 수학 1강 시작 →</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
