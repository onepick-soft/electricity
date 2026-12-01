export interface BasicFormulaGuide {
  id: string; // FORMULAS의 id와 매핑되거나 기초 전용 id
  linkedFormulaId: string; // 즐겨찾기/암기 연동용 Formula ID
  linkedLessonPath: string;
  order: number;
  tag: string;
  title: string;
  subtitle: string;
  mainLatex: string;
  plainEquation: string;
  readAloud: string; // 한글로 소리 내어 읽는 법
  // 마법의 삼각형 (위층 1개 / 아래층 왼쪽·오른쪽 2개) — 없는 공식은 null
  triangle?: {
    top: { symbol: string; label: string; unit: string };
    bottomLeft: { symbol: string; label: string; unit: string };
    bottomRight: { symbol: string; label: string; unit: string };
  };
  // 변형식 3종 세트
  variants: {
    wantLabel: string;
    formulaText: string;
    howToRemember: string;
  }[];
  // 기호별 초보자 눈높이 설명
  symbols: {
    symbol: string;
    koreanName: string;
    unit: string;
    unitRead: string;
    analogy: string;
  }[];
  // 언제 쓰나요? (상황별 선택 가이드)
  whenToUse: string[];
  // 초보자 100% 낚이는 함정 주의보
  trapWarning: string;
  // 암기 꿀팁 구호
  memoryChant: string;
  // 바로 손으로 풀어보는 3초 즉석 암산 퀴즈
  miniQuiz: {
    question: string;
    choices: [string, string, string, string];
    answerIndex: 0 | 1 | 2 | 3;
    explanation: string;
  };
}

export const BASIC_FORMULA_GUIDES: BasicFormulaGuide[] = [
  {
    id: 'basic-ohm',
    linkedFormulaId: 'f-ohm',
    linkedLessonPath: '/start/electricity-basics?lesson=elec-8',
    order: 1,
    tag: '기초 1순위 · 필기 계산의 50%',
    title: '옴의 법칙 (V = I × R)',
    subtitle: '전압(밀어주는 힘) = 전류(흐르는 양) × 저항(방해하는 힘)',
    mainLatex: 'V = I \\times R',
    plainEquation: 'V = I × R',
    readAloud: '브이(V)는 아이(I) 곱하기 알(R)',
    triangle: {
      top: { symbol: 'V', label: '전압', unit: 'V (볼트)' },
      bottomLeft: { symbol: 'I', label: '전류', unit: 'A (암페어)' },
      bottomRight: { symbol: 'R', label: '저항', unit: 'Ω (옴)' },
    },
    variants: [
      {
        wantLabel: '전압(V)을 구할 때',
        formulaText: 'V = I × R',
        howToRemember: '위층 V를 가리면 아래층 I와 R이 나란히 → 곱하기(×)',
      },
      {
        wantLabel: '전류(I)를 구할 때',
        formulaText: 'I = V ÷ R',
        howToRemember: '아래 I를 가리면 V가 위, R이 아래 → V 나누기 R',
      },
      {
        wantLabel: '저항(R)을 구할 때',
        formulaText: 'R = V ÷ I',
        howToRemember: '아래 R을 가리면 V가 위, I가 아래 → V 나누기 I',
      },
    ],
    symbols: [
      { symbol: 'V', koreanName: '전압 (전위차)', unit: 'V', unitRead: '볼트', analogy: '물탱크 높이(수압)' },
      { symbol: 'I', koreanName: '전류', unit: 'A', unitRead: '암페어', analogy: '파이프를 흐르는 물줄기 양' },
      { symbol: 'R', koreanName: '저항', unit: 'Ω', unitRead: '옴', analogy: '파이프 안의 좁고 거친 장애물' },
    ],
    whenToUse: [
      '문제에 전압(V), 전류(A), 저항(Ω) 중 2개가 주어지고 나머지 1개를 물어볼 때 무조건 1순위로 꺼냅니다.',
      '교류회로에서도 저항 R 자리에 임피던스 Z만 넣으면 V = I × Z 로 똑같이 쓰입니다.',
    ],
    trapWarning:
      '전류가 mA(밀리암페어)면 1,000으로 나누어 A로, 저항이 kΩ(킬로옴)이면 1,000을 곱해 Ω으로 먼저 바꾼 뒤 대입하세요!',
    memoryChant: '“삼각형 꼭대기는 언제나 브이(V)! 구할 글자를 손가락으로 가려라!”',
    miniQuiz: {
      question: '전압이 24V이고 저항이 6Ω인 회로에 흐르는 전류 I는 몇 A인가?',
      choices: ['0.25A', '4A', '18A', '144A'],
      answerIndex: 1,
      explanation: '전류 I를 가리면 V ÷ R 이므로 24V ÷ 6Ω = 4A 입니다.',
    },
  },
  {
    id: 'basic-power',
    linkedFormulaId: 'f-power-dc',
    linkedLessonPath: '/start/electricity-basics?lesson=elec-6',
    order: 2,
    tag: '기초 2순위 · 매회 2문항 이상 출제',
    title: '전력 3쌍둥이 공식 (P = V × I)',
    subtitle: '가전제품이 1초마다 소비하는 전기의 힘 (와트, W)',
    mainLatex: 'P = V \\times I = I^2 R = \\frac{V^2}{R}',
    plainEquation: 'P = V × I = I² × R = V² ÷ R',
    readAloud: '피(P)는 브이아이(VI), 아이제곱알(I²R), 알분의 브이제곱(V²/R)',
    triangle: {
      top: { symbol: 'P', label: '전력', unit: 'W (와트)' },
      bottomLeft: { symbol: 'V', label: '전압', unit: 'V (볼트)' },
      bottomRight: { symbol: 'I', label: '전류', unit: 'A (암페어)' },
    },
    variants: [
      {
        wantLabel: '전압(V)과 전류(I)를 알 때',
        formulaText: 'P = V × I',
        howToRemember: '가장 기본! 220V × 5A = 1,100W',
      },
      {
        wantLabel: '전류(I)와 저항(R)을 알 때',
        formulaText: 'P = I² × R',
        howToRemember: 'P = (IR) × I = I²R (전류를 두 번 곱한 뒤 저항 곱하기)',
      },
      {
        wantLabel: '전압(V)과 저항(R)을 알 때',
        formulaText: 'P = V² ÷ R',
        howToRemember: '전열기 정격(200V-1,000W)에서 고유저항 R = V² ÷ P 구할 때 필수!',
      },
    ],
    symbols: [
      { symbol: 'P', koreanName: '소비전력', unit: 'W', unitRead: '와트', analogy: '자동차의 순간 힘·속도' },
      { symbol: 'V', koreanName: '전압', unit: 'V', unitRead: '볼트', analogy: '밀어주는 압력' },
      { symbol: 'I', koreanName: '전류', unit: 'A', unitRead: '암페어', analogy: '흐르는 물의 양' },
      { symbol: 'R', koreanName: '저항', unit: 'Ω', unitRead: '옴', analogy: '전열기 코일의 저항값' },
    ],
    whenToUse: [
      '문제에 주어진 재료(V·I / I·R / V·R)가 무엇인지 먼저 동그라미 친 뒤 3가지 중 딱 맞는 식 1개를 고릅니다.',
      '전력량[Wh]을 물으면 구한 전력 P[W]에 사용 시간[h]을 한 번 더 곱하면 끝!',
    ],
    trapWarning:
      '정격 200V용 전열기를 절반 전압(100V)에 꽂으면 P = V²/R 공식 때문에 전력은 절반(1/2)이 아니라 1/4로 줄어듭니다!',
    memoryChant: '“전력 피(P)는 브이아이! 저항(R)이 보이면 전류는 제곱(I²R), 전압도 제곱(V²/R)!”',
    miniQuiz: {
      question: '저항 5Ω인 전열기에 4A의 전류가 흐를 때 소비전력 P는 몇 W인가?',
      choices: ['20W', '40W', '80W', '100W'],
      answerIndex: 2,
      explanation: '전류(I=4A)와 저항(R=5Ω)이 주어졌으므로 P = I² × R = (4 × 4) × 5 = 16 × 5 = 80W 입니다.',
    },
  },
  {
    id: 'basic-charge',
    linkedFormulaId: 'f-ohm',
    linkedLessonPath: '/start/electricity-basics?lesson=elec-3',
    order: 3,
    tag: '기초 3순위 · 시간 단위 함정 단골',
    title: '전하량과 전류 (Q = I × t)',
    subtitle: '흘러간 총 전기 알갱이 양 = 1초당 전류 × 흘러간 시간(초)',
    mainLatex: 'Q = I \\times t \\quad \\left( I = \\frac{Q}{t} \\right)',
    plainEquation: 'Q = I × t',
    readAloud: '큐(Q)는 아이(I) 곱하기 티(t, 초)',
    triangle: {
      top: { symbol: 'Q', label: '전하량', unit: 'C (쿨롱)' },
      bottomLeft: { symbol: 'I', label: '전류', unit: 'A (암페어)' },
      bottomRight: { symbol: 't', label: '시간', unit: 's (초)' },
    },
    variants: [
      {
        wantLabel: '총 전하량(Q)을 구할 때',
        formulaText: 'Q = I × t',
        howToRemember: '위층 Q를 가리면 아래층 I × t (반드시 초 단위!)',
      },
      {
        wantLabel: '전류(I)를 구할 때',
        formulaText: 'I = Q ÷ t',
        howToRemember: '1초당 지나간 쿨롱 수 = 암페어(A)',
      },
      {
        wantLabel: '걸린 시간(t)을 구할 때',
        formulaText: 't = Q ÷ I',
        howToRemember: '총 전하량을 초당 전류로 나누면 몇 초 걸렸는지 나옴',
      },
    ],
    symbols: [
      { symbol: 'Q', koreanName: '전하량 (전기량)', unit: 'C', unitRead: '쿨롱', analogy: '톨게이트를 통과한 총 자동차 대수' },
      { symbol: 'I', koreanName: '전류', unit: 'A', unitRead: '암페어', analogy: '1초당 통과하는 자동차 대수' },
      { symbol: 't', koreanName: '시간', unit: 's', unitRead: '초', analogy: '문을 열어둔 시간 (분→초 변환 필수)' },
    ],
    whenToUse: [
      '"몇 A의 전류가 몇 분 동안 흘렀을 때 이동한 전기량[C]은?" 유형에서 바로 사용합니다.',
    ],
    trapWarning:
      '시간이 "2분", "5분"처럼 분 단위로 나오면 절대 그대로 곱하지 마세요! 1분 = 60초를 곱해 반드시 초(s)로 바꿔 넣어야 합니다.',
    memoryChant: '“큐는 아이티(Q = It)! 시간 t는 무조건 초(s)로 바꿔라!”',
    miniQuiz: {
      question: '5A의 전류가 1분 동안 흘렀을 때 이동한 총 전하량 Q는 몇 C인가?',
      choices: ['5C', '60C', '180C', '300C'],
      answerIndex: 3,
      explanation: '1분 = 60초이므로 Q = I × t = 5A × 60초 = 300C 입니다.',
    },
  },
  {
    id: 'basic-work',
    linkedFormulaId: 'f-capacitor',
    linkedLessonPath: '/start/electricity-basics?lesson=elec-2',
    order: 4,
    tag: '기초 4순위 · 전압 정의 공식',
    title: '전기가 한 일과 전압 (W = Q × V)',
    subtitle: '일·에너지(줄, J) = 옮긴 전하량(쿨롱) × 전압(높이 차이)',
    mainLatex: 'W = Q \\times V \\quad \\left( V = \\frac{W}{Q} \\right)',
    plainEquation: 'W = Q × V',
    readAloud: '더블유(W)는 큐(Q) 곱하기 브이(V)',
    triangle: {
      top: { symbol: 'W', label: '일(에너지)', unit: 'J (줄)' },
      bottomLeft: { symbol: 'Q', label: '전하량', unit: 'C (쿨롱)' },
      bottomRight: { symbol: 'V', label: '전압', unit: 'V (볼트)' },
    },
    variants: [
      {
        wantLabel: '전기가 한 일(W, 에너지)을 구할 때',
        formulaText: 'W = Q × V [J]',
        howToRemember: '위층 W를 가리면 Q × V',
      },
      {
        wantLabel: '전압(V)을 구할 때',
        formulaText: 'V = W ÷ Q [V]',
        howToRemember: '1쿨롱이 1줄의 일을 하면 그게 바로 1볼트(1V)!',
      },
      {
        wantLabel: '전하량(Q)을 구할 때',
        formulaText: 'Q = W ÷ V [C]',
        howToRemember: '전체 에너지 W를 전압 V로 나누면 전하량 Q',
      },
    ],
    symbols: [
      { symbol: 'W', koreanName: '일 · 에너지 (Work)', unit: 'J', unitRead: '줄', analogy: '물건을 들어 올리는 데 쓴 총 힘(에너지)' },
      { symbol: 'Q', koreanName: '전하량', unit: 'C', unitRead: '쿨롱', analogy: '옮긴 물건의 무게' },
      { symbol: 'V', koreanName: '전압 (전위차)', unit: 'V', unitRead: '볼트', analogy: '들어 올린 층수 높이' },
    ],
    whenToUse: [
      '문제에 "줄(J)"과 "쿨롱(C)"이 같이 보이면 100% 이 공식(W = Q × V)입니다.',
      '참고: 콘덴서에 저장되는 에너지는 평균 전압(½V)을 써서 W = ½QV = ½CV² 입니다!',
    ],
    trapWarning:
      '기호 W(일·에너지, 단위 J)와 전력의 단위 [W](와트)가 알파벳이 같아 헷갈리기 쉽습니다. 괄호 안 단위 [J]를 보고 구별하세요!',
    memoryChant: '“일(W)은 큐브이(QV)! 1볼트는 1줄 나누기 1쿨롱!”',
    miniQuiz: {
      question: '4C의 전하를 이동시키는 데 48J의 에너지가 쓰였다면 두 점 사이의 전압은 몇 V인가?',
      choices: ['6V', '12V', '52V', '192V'],
      answerIndex: 1,
      explanation: '전압 V = W ÷ Q = 48J ÷ 4C = 12V 입니다.',
    },
  },
  {
    id: 'basic-parallel',
    linkedFormulaId: 'f-parallel-r',
    linkedLessonPath: '/start/electricity-basics?lesson=elec-5',
    order: 5,
    tag: '기초 5순위 · 1초 컷 필수 암기',
    title: '직렬·병렬 합성저항 (합분의 곱)',
    subtitle: '외길(직렬)은 그냥 더하기(+), 두 갈래(병렬)는 곱하고 합으로 나누기!',
    mainLatex: 'R_{\\text{직렬}} = R_1 + R_2 \\quad / \\quad R_{\\text{병렬}} = \\frac{R_1 \\times R_2}{R_1 + R_2}',
    plainEquation: '직렬: R1 + R2  |  병렬: (R1 × R2) ÷ (R1 + R2)',
    readAloud: '직렬은 더하기, 두 개 병렬은 합분의 곱!',
    variants: [
      {
        wantLabel: '직렬 연결일 때',
        formulaText: 'R = R1 + R2 + R3 ...',
        howToRemember: '장애물이 줄줄이 늘어나므로 그대로 다 더함 (전류 동일)',
      },
      {
        wantLabel: '서로 다른 저항 2개 병렬일 때',
        formulaText: 'R = (R1 × R2) ÷ (R1 + R2)',
        howToRemember: '위에는 곱하기(×), 아래에는 더하기(+) = "합분의 곱"',
      },
      {
        wantLabel: '똑같은 저항 R이 n개 병렬일 때',
        formulaText: 'R_전체 = R ÷ n',
        howToRemember: '10Ω 2개 병렬 → 10÷2 = 5Ω / 12Ω 3개 병렬 → 12÷3 = 4Ω (1초 컷!)',
      },
    ],
    symbols: [
      { symbol: 'R₁, R₂', koreanName: '각각의 저항값', unit: 'Ω', unitRead: '옴', analogy: '각 차선의 좁은 정도' },
      { symbol: 'n', koreanName: '똑같은 저항의 병렬 개수', unit: '개', unitRead: '개', analogy: '똑같은 넓이의 차선 수' },
    ],
    whenToUse: [
      '회로 그림에서 저항이 여러 개 붙어 있을 때, 전체 전류를 구하기 전에 합성저항을 하나로 합칠 때 씁니다.',
      '단골 4대 조합은 계산도 하지 말고 외워두세요: (2∥2=1Ω), (3∥6=2Ω), (4∥4=2Ω), (6∥12=4Ω)!',
    ],
    trapWarning:
      '병렬 합성저항은 반드시 원래 저항 중 가장 작은 값보다 더 작아집니다! 만약 3Ω과 6Ω을 병렬로 풀었는데 3Ω보다 큰 숫자가 나왔다면 계산 실수입니다.',
    memoryChant: '“삼육은 이(3∥6=2Ω), 육십이는 사(6∥12=4Ω), 같은 저항 n개 병렬은 n으로 나눠라!”',
    miniQuiz: {
      question: '6Ω 저항과 12Ω 저항을 병렬로 연결했을 때 합성저항은 몇 Ω인가?',
      choices: ['2Ω', '4Ω', '9Ω', '18Ω'],
      answerIndex: 1,
      explanation: '합분의 곱 = (6 × 12) ÷ (6 + 12) = 72 ÷ 18 = 4Ω 입니다.',
    },
  },
  {
    id: 'basic-wire',
    linkedFormulaId: 'f-wire-r',
    linkedLessonPath: '/start/electricity-basics?lesson=elec-4',
    order: 6,
    tag: '기초 6순위 · 비례·반비례 단골',
    title: '전선의 저항 공식 (R = ρ × L / A)',
    subtitle: '전선이 길수록 저항은 커지고, 굵을수록(단면적 클수록) 저항은 작아진다!',
    mainLatex: 'R = \\rho \\frac{L}{A} \\quad [\\Omega]',
    plainEquation: 'R = 고유저항(ρ) × 길이(L) ÷ 단면적(A)',
    readAloud: '알(R)은 로(ρ) 곱하기 에이(A) 분의 엘(L)',
    variants: [
      {
        wantLabel: '전선 길이(L)가 2배 길어지면?',
        formulaText: '저항 R도 2배 증가 (비례)',
        howToRemember: '복도가 2배 길어지면 빠져나가기 2배 힘듦',
      },
      {
        wantLabel: '단면적(A)이 2배 넓어지면?',
        formulaText: '저항 R은 1/2로 감소 (반비례)',
        howToRemember: '통로가 2배 넓어지면 저항은 절반으로 뚝!',
      },
      {
        wantLabel: '전선을 잡아당겨 길이를 n배 늘리면?',
        formulaText: '저항 R은 n²배(제곱 배) 증가!',
        howToRemember: '고무줄처럼 당기면 길이는 n배 늘고 굵기는 1/n로 얇아져 n × n = n²배!',
      },
    ],
    symbols: [
      { symbol: 'ρ', koreanName: '고유저항 (로)', unit: 'Ω·m', unitRead: '옴 미터', analogy: '구리·알루미늄 등 재질 고유의 뻑뻑함' },
      { symbol: 'L', koreanName: '전선 길이', unit: 'm', unitRead: '미터', analogy: '복도의 길이' },
      { symbol: 'A', koreanName: '전선 단면적', unit: 'm² / mm²', unitRead: '제곱밀리미터', analogy: '복도의 출입구 넓이' },
    ],
    whenToUse: [
      '"전선의 길이를 2배, 단면적을 절반으로 하면 저항은 몇 배인가?" 같은 배율 비교 문제에 나옵니다.',
    ],
    trapWarning:
      '"단면적이 2배"면 저항은 1/2배지만, "지름(d)이 2배"면 원 넓이(πd²/4)가 4배 커지므로 저항은 1/4배가 됩니다!',
    memoryChant: '“길이는 비례(위), 굵기는 반비례(아래), 잡아당기면 제곱(n²), 지름도 제곱(1/d²)!”',
    miniQuiz: {
      question: '저항이 5Ω인 전선을 일정한 부피로 길이가 2배가 되도록 잡아당겨 늘이면 저항은 몇 Ω이 되는가?',
      choices: ['2.5Ω', '10Ω', '15Ω', '20Ω'],
      answerIndex: 3,
      explanation: '잡아당겨 길이를 2배로 늘이면 저항은 2² = 4배가 되므로 5Ω × 4 = 20Ω 입니다.',
    },
  },
];
