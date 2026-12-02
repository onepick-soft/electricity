import { Lesson } from '../types';

// 기획서 4-3장(전기이론 7단원) + 4-4장(전기기기 5단원) + 4-5장(전기설비 5단원, 최신 KEC 반영) = 총 17개 정규 레슨
export const REGULAR_LESSONS: Lesson[] = [
  // ==================== 4-3. 정규 1과목: 전기이론 (7단원) ====================
  {
    id: 'theory-1',
    subjectId: 'theory',
    chapterOrder: 1,
    chapterTitle: '1. 직류회로와 키르히호프 법칙',
    title: '전류·전압 분배법칙과 교차로 약속(키르히호프 제1·2법칙)',
    durationMinutes: 18,
    isPublished: true,
    lastUpdated: '2026-11-30',
    goals: [
      '키르히호프 제1법칙(전류 법칙)과 제2법칙(전압 법칙)을 비유로 이해합니다.',
      '직렬 전압분배와 병렬 전류분배("남의 저항" 공식)를 빠르게 계산합니다.',
    ],
    oneLinePlain: '교차로에 들어온 전류의 합은 나간 전류의 합과 같고(제1법칙), 한 바퀴 돌며 얻은 전압과 쓴 전압의 합도 같습니다(제2법칙).',
    analogyTitle: '교차로 차량 대수(1법칙) & 용돈 수입·지출 장부(2법칙)',
    analogyBody:
      '삼거리 교차로에 차가 5대 들어왔는데 왼쪽 길로 2대가 갔다면 오른쪽 길로는 무조건 3대가 가야 합니다(키르히호프 1법칙). 또 집에서 용돈 10,000원(기전력)을 받아 빵집에서 4,000원, 문구점에서 6,000원(전압강하)을 쓰면 합계가 딱 맞아떨어집니다(2법칙)!',
    visualizer: 'series-parallel',
    diagramCaption: '병렬 전류분배 핵심 주의: 전류는 저항이 작은 쪽으로 더 많이 흐르므로 분자에 "상대방 저항"을 올립니다!',
    referenceImages: [
      {
        src: './images/lessons/wheatstone-bridge.png',
        title: '휘트스톤 브리지 회로 (대각선 곱 평형 원리)',
        caption:
          '가운데 검류계(VG)에 전류가 0이 되어 균형을 이루면, X자 대각선으로 마주 보는 저항끼리의 곱이 같습니다! (R1 × Rx = R2 × R3)',
        source: 'Wikimedia Commons',
      },
    ],
    coreConcepts: [
      {
        term: '키르히호프 제1법칙 (KCL, 전류법칙)',
        easyHint: '들어온 전류 합 = 나간 전류 합 (교차로 법칙)',
        definition: '전선이 여러 갈래로 만나는 지점(마디)에 흘러 들어온 전류를 다 더한 값과, 밖으로 빠져나간 전류를 다 더한 값은 항상 같습니다. 전기가 중간에서 사라지거나 새로 생기지 않기 때문입니다.',
      },
      {
        term: '키르히호프 제2법칙 (KVL, 전압법칙)',
        easyHint: '받은 전압(용돈) = 각 저항에서 쓴 전압 합',
        definition: '둥글게 이어진 회로 한 바퀴에서 건전지가 공급한 전체 전압은, 길 위의 저항들이 각각 나눠 쓴 전압(전압강하 = I×R)을 모두 더한 값과 똑같습니다.',
      },
      {
        term: '기호 아래 숫자 1, 2 (V1, I1, R1, R2) 읽는 법',
        easyHint: '숫자 1 = 1번 저항 쪽 / 숫자 2 = 2번 저항 쪽 번호표',
        definition: '저항이 2개 이상 나올 때 헷갈리지 않게 붙인 번호표입니다. V1은 "전체 전압 V 중 1번 저항(R1)이 나눠 쓰는 전압", I1은 "전체 전류 I 중 1번 저항(R1) 길로 흘러가는 전류"를 뜻합니다.',
      },
      {
        term: '직렬 전압분배 vs 병렬 전류분배',
        easyHint: '전압(V1)은 내 저항(R1) / 전류(I1)는 남의 저항(R2)!',
        definition: '직렬(한 줄)에서는 방해가 큰 저항이 전압을 더 많이 나눠 가지므로 분자에 자기 저항(R1)을 올립니다. 반대로 병렬(두 갈래)에서는 전류가 방해가 적은 쪽으로 도망가므로 분자에 반대편(남의) 저항(R2)을 올립니다.',
      },
    ],
    formulaNotes: [
      {
        title: '① 직렬 전압분배 공식 (V1 = 1번 저항이 나눠 쓰는 전압)',
        latex: 'V_1 = V \\times \\frac{R_1}{R_1 + R_2}',
        plainFormula: '1번 저항 전압(V1) = 전체 전압(V) × [내 저항(R1) ÷ (R1 + R2)]',
        unitsAndSymbols:
          '• V: 건전지가 주는 전체 전압 [V]  |  • V1: 1번 저항(R1)에 걸리는 전압 [V]  |  • R1, R2: 한 줄로 이어진 1번·2번 저항 [Ω] (예: 전체 12V, R1=2Ω, R2=4Ω → V1 = 12 × 2/6 = 4V, 나머지 8V는 R2가 사용)',
        condition: '저항 2개가 한 줄(직렬)로 연결되어 전체 전압 V를 나눠 가질 때',
        commonMistake:
          '직렬에서는 저항이 클수록 전압을 더 많이 먹습니다! 그래서 V1을 구할 때 분자에 반드시 "자기 저항(R1)"을 올립니다.',
      },
      {
        title: '② 병렬 전류분배 공식 (I1 = 1번 길로 흘러가는 전류)',
        latex: 'I_1 = I \\times \\frac{R_2}{R_1 + R_2}',
        plainFormula: '1번 길 전류(I1) = 전체 전류(I) × [반대편(남의) 저항(R2) ÷ (R1 + R2)]',
        unitsAndSymbols:
          '• I: 갈라지기 전 전체 전류 [A]  |  • I1: 1번 저항(R1) 길로 흐르는 전류 [A]  |  • R1: 내가 구할 1번 길 저항 [Ω]  |  • R2: 반대편 2번 길 저항 [Ω]',
        condition: '저항 2개가 두 갈래(병렬)로 연결되어 전체 전류 I가 양쪽으로 나뉠 때',
        commonMistake:
          '가장 자주 틀리는 함정! 물(전류)은 좁은 길(큰 저항)을 피해 넓은 길로 몰립니다. 그래서 I1을 구할 때 분자에 R1이 아니라 "반대편 저항(R2)"을 올려야 합니다!',
      },
      {
        title: '③ 휘트스톤 브리지 평형 조건 (대각선 X자 곱)',
        latex: 'R_1 \\times R_4 = R_2 \\times R_3',
        plainFormula: '마주 보는 대각선 저항끼리 곱한 값이 서로 같다 (R1 × R4 = R2 × R3)',
        unitsAndSymbols:
          '• 마름모 모양으로 연결된 저항 4개 사이 가운데 계측기(검류계)의 전류가 0이 되는 균형 조건입니다.',
        condition: '문제에 "브리지 평형" 또는 "검류계에 흐르는 전류가 0"이라는 말이 나오면 바로 적용',
        commonMistake:
          '옆에 나란히 붙은 저항끼리 곱하면 오답! 반드시 X자(대각선)로 마주 보는 저항끼리 곱하세요.',
      },
    ],
    guidedExample: {
      problemTitle: '2Ω 저항(R1)과 8Ω 저항(R2)이 병렬 연결된 회로에 전체 전류 10A가 들어올 때, 2Ω 저항에 흐르는 전류 I1은 몇 A인가?',
      steps: [
        { stepNum: 1, stepLabel: '문제 이해', content: '전체 전류 10A가 2Ω과 8Ω 두 갈래로 나뉠 때 2Ω 쪽에 흐르는 전류를 구합니다.' },
        { stepNum: 2, stepLabel: '공식 선택', content: '병렬 전류분배 법칙 I1 = 전체I × [상대방 저항 R2 / (R1 + R2)] 를 사용합니다.' },
        { stepNum: 3, stepLabel: '문자 정리', content: '2Ω 쪽 전류를 구하므로 분자에는 상대방 저항인 8Ω을 놓습니다.' },
        { stepNum: 4, stepLabel: '숫자 대입', content: 'I1 = 10 × [8 ÷ (2 + 8)] = 10 × (8 ÷ 10)' },
        { stepNum: 5, stepLabel: '계산', content: '10끼리 약분되어 I1 = 8' },
        { stepNum: 6, stepLabel: '단위 확인', content: '저항이 작은 2Ω 쪽으로 더 많은 8A가 흐릅니다! 정답은 8A입니다.' },
      ],
      finalAnswer: '8A',
    },
    checkQuestionIds: ['q-theory-1', 'q-theory-2', 'q-theory-3'],
    examConnection: {
      frequency: '매회 출제',
      points: ['키르히호프 1·2법칙 정의 짝짓기, 병렬 전류분배, 휘트스톤 브리지 대각선 곱 문제는 매 회차 고정 출제됩니다!'],
    },
    nextLessonId: 'theory-2',
  },
  {
    id: 'theory-2',
    subjectId: 'theory',
    chapterOrder: 2,
    chapterTitle: '2. 정전기와 콘덴서',
    title: '쿨롱의 법칙과 전기를 담는 물통 "콘덴서(Q = C × V)"',
    durationMinutes: 18,
    isPublished: true,
    lastUpdated: '2026-11-30',
    goals: [
      '두 전하 사이에 작용하는 힘(쿨롱의 법칙)과 상수 9×10⁹을 암기합니다.',
      '콘덴서의 정전용량(Q=CV), 축적 에너지(W=½CV²), 직·병렬 합성 공식을 익힙니다.',
    ],
    oneLinePlain: '같은 극끼리는 밀어내고 다른 극끼리는 당기며(쿨롱 법칙), 두 금속판 사이에 전기를 차곡차곡 저장하는 그릇이 콘덴서입니다.',
    analogyTitle: '콘덴서는 넓을수록 많이 담기는 빗물 저장통!',
    analogyBody:
      '콘덴서의 두 금속판 넓이(A)가 넓을수록 전기를 많이 담고, 두 판 사이 간격(d)이 가까울수록 서로 세게 끌어당겨 저장 용량(C)이 커집니다. 또한 콘덴서를 나란히(병렬) 두면 그릇 넓이가 합쳐지므로 그냥 더하면(+) 됩니다!',
    visualizer: 'none',
    diagramCaption: '저항과 반대! 콘덴서 병렬연결 = C1 + C2 (그냥 더하기) / 콘덴서 직렬연결 = 합분의 곱',
    referenceImages: [
      {
        src: './images/lessons/capacitor-plates.png',
        title: '평행판 콘덴서 구조 (면적 A · 간격 d · 유전체)',
        caption:
          '위아래 금속판(Conductive plates)의 넓이 A가 클수록, 사이 거리 d가 좁을수록, 가운데 절연체(Dielectric)의 유전율이 클수록 전기 저장 용량(C)이 커집니다.',
        source: 'Wikimedia Commons',
      },
    ],
    coreConcepts: [
      {
        term: '쿨롱의 법칙 (Coulomb’s Law)',
        easyHint: '전하 곱에 비례, 거리 제곱에 반비례',
        definition: '두 점전하 사이에 작용하는 정전기력은 두 전하량의 곱(Q1·Q2)에 비례하고 거리(r)의 제곱에 반비례합니다.',
      },
      {
        term: '정전용량 (Capacitance, C)',
        easyHint: '콘덴서 그릇의 크기 · 단위 패럿[F]',
        definition: '전압 1V를 가했을 때 콘덴서에 저장되는 전하량(Q = C × V)으로, 단위는 패럿[F] (실제로는 μF 많이 사용)입니다.',
      },
      {
        term: '전기력선의 성질',
        easyHint: '(+)에서 나와 (-)로 들어가고 절대 교차 안 함!',
        definition: '전기장 모습을 선으로 그린 것으로 양전하에서 시작해 음전하에서 끝나며, 선끼리 절대 교차하지 않고 도체 내부에는 전기력선이 없습니다.',
      },
    ],
    formulaNotes: [
      {
        title: '쿨롱의 법칙 & 콘덴서 핵심 3공식',
        latex: 'F = 9 \\times 10^9 \\frac{Q_1 Q_2}{r^2} \\text{ [N]} \\quad / \\quad Q = C V \\text{ [C]} \\quad / \\quad W = \\frac{1}{2} C V^2 \\text{ [J]}',
        plainFormula: '정전기력 F = 9×10⁹ × Q1×Q2 ÷ r²  |  전하량 Q = C×V  |  저장 에너지 W = 0.5×C×V²',
        unitsAndSymbols: '평행판 콘덴서 용량 C = ε × (A ÷ d) : 면적 A에 비례, 간격 d에 반비례!',
        condition: '진공·공기 중 비유전율 εs = 1 기준',
        commonMistake: '콘덴서 합성용량은 저항과 정반대입니다! 콘덴서 병렬은 C1 + C2(더하기), 콘덴서 직렬은 (C1×C2)/(C1+C2)입니다.',
      },
    ],
    guidedExample: {
      problemTitle: '정전용량 4μF과 6μF인 두 콘덴서를 병렬로 연결했을 때 합성 정전용량은 몇 μF인가?',
      steps: [
        { stepNum: 1, stepLabel: '문제 이해', content: '저항이 아닌 "콘덴서" 두 개를 병렬 연결했을 때의 합성 용량을 묻고 있습니다.' },
        { stepNum: 2, stepLabel: '공식 선택', content: '콘덴서 병렬연결은 판 넓이가 넓어지는 효과이므로 그냥 더하는 C = C1 + C2 공식을 씁니다.' },
        { stepNum: 3, stepLabel: '문자 정리', content: '두 단위가 모두 μF으로 동일하므로 그대로 더할 수 있습니다.' },
        { stepNum: 4, stepLabel: '숫자 대입', content: 'C = 4 + 6' },
        { stepNum: 5, stepLabel: '계산', content: 'C = 10' },
        { stepNum: 6, stepLabel: '단위 확인', content: '문제에서 μF 단위로 물었으므로 정답은 10μF입니다.' },
      ],
      finalAnswer: '10μF',
    },
    checkQuestionIds: ['q-theory-4', 'q-theory-5', 'q-theory-6'],
    examConnection: {
      frequency: '매회 출제',
      points: ['전기력선의 성질(교차하지 않는다 등) 4지선다와 콘덴서 직·병렬, W = ½CV² 에너지 문제는 매 시험 단골입니다.'],
    },
    nextLessonId: 'theory-3',
  },
  {
    id: 'theory-3',
    subjectId: 'theory',
    chapterOrder: 3,
    chapterTitle: '3. 자기학과 자기회로',
    title: '전기가 흐르면 자석이 된다! 암페어 오른나사 법칙과 자기회로 짝꿍표',
    durationMinutes: 16,
    isPublished: true,
    lastUpdated: '2026-11-30',
    goals: [
      '암페어의 오른나사 법칙으로 전류 주위의 자기장 방향을 찾습니다.',
      '전기회로(V, I, R)와 자기회로(기자력 F=NI, 자속 Φ, 자기저항 Rm)를 1:1 짝지어 암기합니다.',
    ],
    oneLinePlain: '전선에 전류를 흘리면 오른손 엄지(전류)를 감싸 쥐는 네 손가락 방향으로 빙글빙글 자기장이 생깁니다!',
    analogyTitle: '전기회로의 쌍둥이 형제 "자기회로"',
    analogyBody:
      '새 공식을 외울 필요가 없습니다! 전기회로의 전압(V)은 자기회로의 기자력(F = 감은수 N × 전류 I), 전류(I)는 자속(Φ), 전기저항(R)은 자기저항(Rm)으로 이름표만 바꿔 달면 옴의 법칙과 똑같이 작동합니다!',
    visualizer: 'none',
    diagramCaption: '전기 ↔ 자기 1:1 대응: 전압 V ↔ 기자력 NI[AT]  |  전류 I ↔ 자속 Φ[Wb]  |  저항 R ↔ 자기저항 Rm[AT/Wb]',
    referenceImages: [
      {
        src: './images/lessons/ampere-right-grip.png',
        title: '앙페르의 오른나사(오른손) 법칙',
        caption:
          '오른손으로 전선을 감싸 쥘 때, 엄지손가락이 가리키는 쪽이 전류(I) 방향이고 나머지 네 손가락이 감아 도는 방향이 전선 주변에 생기는 자기장(자속) 방향입니다!',
        source: 'Wikimedia Commons',
      },
    ],
    coreConcepts: [
      {
        term: '암페어의 오른나사 법칙',
        easyHint: '엄지=전류, 네 손가락=자기장 회전 방향',
        definition: '직선 전류에서는 엄지가 전류, 감아쥔 네 손가락이 자기장 방향이고, 코일(솔레노이드)에서는 네 손가락이 전류, 엄지가 N극(자속) 방향입니다.',
      },
      {
        term: '자속(Φ)과 자속밀도(B)',
        easyHint: '자속 단위 웨버[Wb], 밀도 단위 테슬라[T]',
        definition: '자기력선의 다발을 자속 Φ[Wb]라 하고, 단위 면적(1m²)당 통과하는 자속을 자속밀도 B = Φ/A [Wb/m² = T, 테슬라]라고 합니다.',
      },
      {
        term: '히스테리시스 곡선 (자기이력곡선)',
        easyHint: '자석 성질이 남는 잔류자기와 보자력',
        definition: '강자성체를 자화시킬 때 전류를 끊어도 남아있는 자기를 "잔류자기", 이를 0으로 지우는 데 필요한 역방향 자계를 "보자력"이라 합니다.',
      },
    ],
    formulaNotes: [
      {
        title: '기자력 & 무한장 직선전류 자계의 세기',
        latex: 'F = N \\times I \\text{ [AT]} \\quad / \\quad H = \\frac{I}{2 \\pi r} \\text{ [AT/m]}',
        plainFormula: '기자력 F = 코일 감은수(N) × 전류(I)  |  직선도선 자계 H = I ÷ (2πr)',
        unitsAndSymbols: 'AT = 암페어턴(권수 × 암페어), r = 전선으로부터 떨어진 거리[m], 원형코일 중심 자계는 H = NI ÷ (2r) (π가 빠짐!)',
        condition: '직선 도선에는 원 둘레(2πr)라 π가 들어가고, 원형 코일 중심에는 지름(2r)이라 π가 없습니다!',
        commonMistake: '직선 도선(I / 2πr)과 원형 코일 중심(NI / 2r)에서 π 유무를 구별하는 문제가 아주 자주 나옵니다.',
      },
    ],
    guidedExample: {
      problemTitle: '권수(감은 수)가 200회인 코일에 3A의 전류를 흘렸을 때 발생하는 기자력 F는 몇 AT(암페어턴)인가?',
      steps: [
        { stepNum: 1, stepLabel: '문제 이해', content: '코일 감은 수 N = 200회, 전류 I = 3A일 때 기자력(자속을 만드는 힘)을 구합니다.' },
        { stepNum: 2, stepLabel: '공식 선택', content: '기자력 공식 F = N × I 를 선택합니다.' },
        { stepNum: 3, stepLabel: '문자 정리', content: '그대로 N과 I를 곱하면 됩니다.' },
        { stepNum: 4, stepLabel: '숫자 대입', content: 'F = 200 × 3' },
        { stepNum: 5, stepLabel: '계산', content: 'F = 600' },
        { stepNum: 6, stepLabel: '단위 확인', content: '기자력 단위는 암페어턴(AT)이므로 정답은 600AT입니다.' },
      ],
      finalAnswer: '600AT',
    },
    checkQuestionIds: ['q-theory-7', 'q-theory-8', 'q-theory-9'],
    examConnection: {
      frequency: '매회 출제',
      points: ['전기회로-자기회로 대응 관계(도전율 ↔ 투자율 등) 짝짓기는 알면 5초 만에 맞히는 보너스 문제입니다!'],
    },
    nextLessonId: 'theory-4',
  },
  {
    id: 'theory-4',
    subjectId: 'theory',
    chapterOrder: 4,
    chapterTitle: '4. 전자력과 전자유도',
    title: '플레밍 왼손(전동기 힘 F=BIl) vs 오른손(발전기 전압): 왼전·오발 암기법!',
    durationMinutes: 17,
    isPublished: true,
    lastUpdated: '2026-11-30',
    goals: [
      '"왼손은 전동기(왼전), 오른손은 발전기(오발)" 규칙과 FBI 손가락 순서를 완벽히 외웁니다.',
      '패러데이 전자유도 크기와 렌츠의 법칙(방해하는 방향 "-부호")을 이해합니다.',
    ],
    oneLinePlain: '자석 사이 전선에 전류를 흘리면 힘을 받아 움직이고(전동기·왼손), 반대로 자석 사이에서 코일을 움직이면 전기가 만들어집니다(발전기·오른손)!',
    analogyTitle: '개구쟁이 청개구리 "렌츠의 법칙"',
    analogyBody:
      '코일 근처로 자석 N극이 다가오면 코일은 "오지 마!"라며 N극을 만들어 밀어내고, 자석이 멀어지면 "가지 마!"라며 S극을 만들어 붙잡으려 합니다. 이렇게 자속 변화를 방해하는 청개구리 방향을 알려주는 법칙이 바로 렌츠의 법칙입니다!',
    visualizer: 'none',
    diagramCaption: '초강력 암기 암호: [왼전·오발] 왼손=전동기(전자력), 오른손=발전기(유도기전력) / 엄지-검지-중지 = F(힘)-B(자속밀도)-I(전류)',
    referenceImages: [
      {
        src: './images/lessons/fleming-left.png',
        title: '플레밍의 왼손 법칙 — 전동기(모터) · 힘의 방향',
        caption:
          '【왼전!】 엄지(Thrust/Motion) = 전선이 받는 힘(F) · 검지(Field) = 자기장(N→S) · 중지(Current) = 흘려준 전류(I). 전기를 넣어 모터를 돌릴 때 씁니다!',
        source: 'Wikimedia Commons',
      },
      {
        src: './images/lessons/fleming-right.png',
        title: '플레밍의 오른손 법칙 — 발전기 · 유도전류 방향',
        caption:
          '【오발!】 엄지(Motion) = 전선을 움직이는 방향 · 검지(Field) = 자기장(N→S) · 중지(Current) = 새로 생겨나는 유도전류(E/I). 힘으로 돌려 전기를 만들 때 씁니다!',
        source: 'Wikimedia Commons',
      },
    ],
    coreConcepts: [
      {
        term: '플레밍의 왼손 법칙 (전동기 원리)',
        easyHint: '왼전! 힘(엄지F)·자기장(검지B)·전류(중지I)',
        definition: '자계 속 도체에 전류가 흐를 때 받는 전자력(F = B·I·l·sinθ)의 방향을 결정하는 법칙입니다.',
      },
      {
        term: '플레밍의 오른손 법칙 (발전기 원리)',
        easyHint: '오발! 운동(엄지)·자기장(검지)·유도전류(중지)',
        definition: '자계 속에서 도체가 운동할 때 발생하는 유도기전력(e = B·l·v·sinθ)의 방향을 결정하는 법칙입니다.',
      },
      {
        term: '패러데이 법칙 & 렌츠의 법칙',
        easyHint: '패러데이=크기, 렌츠=방해 방향(-)',
        definition: '유도기전력의 "크기"는 시간당 자속 변화량에 비례하고(패러데이), "방향"은 자속 변화를 방해하는 방향(렌츠)으로 생깁니다.',
      },
    ],
    formulaNotes: [
      {
        title: '전자력 & 전자유도 기전력 공식',
        latex: 'F = B I l \\sin\\theta \\text{ [N]} \\quad / \\quad e = -N \\frac{\\Delta \\Phi}{\\Delta t} = -L \\frac{\\Delta I}{\\Delta t} \\text{ [V]}',
        plainFormula: '전자력 F = B×I×l×sinθ (수직일 때 sin90°=1 이므로 B×I×l)  |  유도전압 e = -N × (자속변화 ÷ 시간)',
        unitsAndSymbols: 'B = 자속밀도[T], I = 전류[A], l = 도선 길이[m], L = 자기인덕턴스[H, 헨리]',
        condition: '자계와 전류가 나란할 때(평행, θ=0°)는 sin0°=0 이므로 받는 힘 F = 0N 이 됩니다!',
        commonMistake: '"직각(90°)"일 때 힘이 최대(BIl)이고, "평행(0°)"일 때는 힘이 0이라는 점을 꼭 구분하세요!',
      },
    ],
    guidedExample: {
      problemTitle: '자속밀도 0.5T인 평등 자계와 직각(90°)으로 놓인 길이 2m의 도선에 10A의 전류가 흐를 때 받는 전자력 F는 몇 N인가?',
      steps: [
        { stepNum: 1, stepLabel: '문제 이해', content: '자속밀도 B=0.5T, 길이 l=2m, 전류 I=10A가 서로 직각(90°)일 때 힘 F를 구합니다.' },
        { stepNum: 2, stepLabel: '공식 선택', content: '플레밍 왼손 전자력 공식 F = B × I × l × sin90° 를 선택합니다.' },
        { stepNum: 3, stepLabel: '문자 정리', content: '직각이므로 sin90° = 1 입니다. 즉 F = B × I × l 만 곱하면 됩니다.' },
        { stepNum: 4, stepLabel: '숫자 대입', content: 'F = 0.5 × 10 × 2' },
        { stepNum: 5, stepLabel: '계산', content: '0.5 × 2 = 1 이므로 1 × 10 = 10' },
        { stepNum: 6, stepLabel: '단위 확인', content: '힘의 단위는 뉴턴(N)이므로 정답은 10N입니다.' },
      ],
      finalAnswer: '10N',
    },
    checkQuestionIds: ['q-theory-10', 'q-theory-11', 'q-theory-12'],
    examConnection: {
      frequency: '매회 출제',
      points: ['"왼전·오발", 렌츠 법칙(방해 방향), F=BIl 계산, L(ΔI/Δt) 계산까지 이 단원 하나에서 2~3문제가 쏟아집니다!'],
    },
    nextLessonId: 'theory-5',
  },
  {
    id: 'theory-5',
    subjectId: 'theory',
    chapterOrder: 5,
    chapterTitle: '5. 단상 교류회로',
    title: '출렁이는 파도(주파수·실효값)와 R-L-C 임피던스·역률 완전 정리',
    durationMinutes: 20,
    isPublished: true,
    lastUpdated: '2026-11-30',
    goals: [
      '주파수(f = 1/T, 한국 상용 60Hz)와 실효값(최대값 ÷ √2)의 관계를 익힙니다.',
      '코일(XL = ωL)과 콘덴서(XC = 1/ωC), 임피던스 Z, 유효·무효·피상전력을 계산합니다.',
    ],
    oneLinePlain: '우리 집 콘센트 220V는 1초에 60번 방향이 바뀌는 교류(60Hz)이며, 220V는 최대치(약 311V)가 아닌 실제 일하는 능력 기준인 "실효값"입니다!',
    analogyTitle: '맥주잔 거품 비유로 끝내는 3가지 전력!',
    analogyBody:
      '맥주잔 전체 크기(겉보기)가 "피상전력 Pa[VA]"라면, 실제로 마실 수 있는 알짜 맥주가 "유효전력 P[W = VI cosθ]"이고, 마시지 못하는 위쪽 거품이 "무효전력 Pr[var = VI sinθ]"입니다. 거품을 줄이고 알짜 비율(역률 cosθ)을 높이기 위해 공장에서는 "전력용 콘덴서"를 병렬로 설치합니다!',
    visualizer: 'ac-wave',
    diagramCaption: '주파수와 위상각 슬라이더를 조절하며 정현파의 최대값(Vm)과 실효값(V = Vm/√2) 관계를 확인하세요!',
    coreConcepts: [
      {
        term: '주파수(f)와 주기(T)',
        easyHint: '서로 역수 관계! f = 1/T',
        definition: '1초 동안 파형이 반복되는 횟수가 주파수 f[Hz]이고, 1회 왕복에 걸리는 시간이 주기 T[s]입니다. (한국 표준 주파수 = 60Hz)',
      },
      {
        term: '정현파 실효값과 평균값',
        easyHint: '실효값 = 최대값 ÷ √2  |  평균값 = 2×최대값 ÷ π',
        definition: '교류가 직류와 똑같은 열(일)을 내는 기준값이 실효값(Vm/√2 ≈ 0.707Vm)입니다. 파고율(최대/실효)=√2, 파형률(실효/평균)=1.11 도 함께 기억하세요.',
      },
      {
        term: '유도리액턴스(XL) vs 용량리액턴스(XC)',
        easyHint: '코일은 전류가 90° 뒤짐(지상), 콘덴서는 90° 앞섬(진상)',
        definition: '코일의 교류 저항 XL = 2πfL, 콘덴서의 교류 저항 XC = 1/(2πfC)이며, 둘이 같아질 때(XL=XC) 전류가 최대가 되는 현상을 "직렬 공진"이라 합니다.',
      },
    ],
    formulaNotes: [
      {
        title: '교류 3전력 & 역률 공식',
        latex: 'P = V I \\cos\\theta \\text{ [W]} \\quad / \\quad P_r = V I \\sin\\theta \\text{ [var]} \\quad / \\quad P_a = V I \\text{ [VA]}',
        plainFormula: '유효 P = VI cosθ [W]  |  무효 Pr = VI sinθ [var]  |  피상 Pa = VI [VA]  |  역률 cosθ = R ÷ Z = P ÷ Pa',
        unitsAndSymbols: '각주파수 ω(오메가) = 2πf. 60Hz일 때 ω = 2 × 3.14 × 60 ≈ 377 [rad/s] 로 문제에 자주 등장합니다!',
        condition: '순저항(R)만 있는 회로의 역률 cosθ = 1 (100%) 이며, 순수 코일(L)이나 콘덴서(C)만의 역률은 0입니다.',
        commonMistake: '전압식 v = 220√2 sin(ωt) V 라고 주어지면 앞에 붙은 220√2 가 최대값이고, √2를 뗀 "220V"가 바로 실효값입니다!',
      },
    ],
    guidedExample: {
      problemTitle: '단상 교류 200V 전원에 10A의 전류가 흐르고 역률(cosθ)이 0.8일 때, 소비되는 유효전력 P는 몇 W인가?',
      steps: [
        { stepNum: 1, stepLabel: '문제 이해', content: '전압 V=200V, 전류 I=10A, 역률 cosθ=0.8 일 때 알짜 전력인 유효전력 P[W]를 구합니다.' },
        { stepNum: 2, stepLabel: '공식 선택', content: '단상 유효전력 공식 P = V × I × cosθ 를 선택합니다.' },
        { stepNum: 3, stepLabel: '문자 정리', content: '주어진 세 숫자를 차례로 곱합니다.' },
        { stepNum: 4, stepLabel: '숫자 대입', content: 'P = 200 × 10 × 0.8' },
        { stepNum: 5, stepLabel: '계산', content: '2,000 × 0.8 = 1,600' },
        { stepNum: 6, stepLabel: '단위 확인', content: '유효전력의 단위는 와트(W)이므로 정답은 1,600W (또는 1.6kW)입니다.' },
      ],
      finalAnswer: '1,600W',
    },
    checkQuestionIds: ['q-theory-13', 'q-theory-14', 'q-theory-15', 'q-theory-16'],
    examConnection: {
      frequency: '매회 출제',
      points: ['실효값(Vm/√2), 공진주파수 f = 1/(2π√LC), 유효·무효전력 계산, 각주파수 377은 전기이론 후반부의 하이라이트입니다!'],
    },
    nextLessonId: 'theory-6',
  },
  {
    id: 'theory-6',
    subjectId: 'theory',
    chapterOrder: 6,
    chapterTitle: '6. 3상 교류회로',
    title: '120°씩 사이좋게 돌아가는 3상 전원: Y결선 vs Δ(델타)결선 완벽 비교',
    durationMinutes: 17,
    isPublished: true,
    lastUpdated: '2026-11-30',
    goals: [
      '대칭 3상 교류의 위상차(120°)와 Y결선·Δ결선의 전압·전류 √3배 관계를 구분합니다.',
      '결선 방식에 상관없이 똑같은 3상 전력 공식 P = √3 Vl Il cosθ 를 계산합니다.',
    ],
    oneLinePlain: 'Y(스타)결선은 한 줄로 이어져 선전류와 상전류가 같고 전압이 √3배 크며, Δ(델타)결선은 나란히 맞물려 전압이 같고 선전류가 √3배 큽니다!',
    analogyTitle: 'Y는 직렬 느낌(전류 같음), Δ는 병렬 느낌(전압 같음)!',
    analogyBody:
      'Y결선 가지를 보면 코일에서 밖으로 나가는 길이 외길(직렬 느낌)이라 전류가 같고 전압은 √3배(30° 앞섬)가 됩니다. 반대로 삼각형 Δ결선은 선 두 개 사이에 코일이 나란히(병렬 느낌) 물려 있어 전압이 같고 전류가 √3배 커집니다!',
    visualizer: 'three-phase',
    diagramCaption: '아래에서 Y결선과 Δ결선을 번갈아 클릭하며 선간전압(Vl)·상전압(Vp) 관계를 한눈에 비교하세요!',
    coreConcepts: [
      {
        term: '교류 3상이란? (단상 220V vs 3상 380V)',
        easyHint: '혼자 밟기(단상) vs 3명이 120°씩 번갈아 밟기(3상)!',
        definition: '가정집 단상(220V)은 혼자 물레방아를 밟는 것처럼 힘이 0을 지날 때 끊기지만, 교류 3상(L1 갈색·L2 흑색·L3 회색)은 3가닥이 120° 간격으로 번갈아 밀어주어 대형 모터가 부드럽고 강하게 돕니다. 또한 L1·L2·L3 중 2가닥 사이는 380V, 1가닥+중성선(N)은 220V를 동시에 뽑아 쓸 수 있습니다!',
      },
      {
        term: '대칭 3상 교류',
        easyHint: '크기 같고 위상만 120°씩 차이!',
        definition: '3개의 기전력 크기가 같고 위상이 서로 120°(2π/3 rad)씩 차이 나는 교류이며, 3상 순시값이나 벡터 합은 언제나 0입니다.',
      },
      {
        term: 'Y결선 (성형 결선)',
        easyHint: 'Vl = √3 Vp (30° 앞섬), Il = Ip',
        definition: '중성점 접지가 가능해 이상전압 방지에 유리하며, 선간전압이 상전압의 √3배(예: 상전압 220V → 선간전압 380V!)입니다.',
      },
      {
        term: 'Δ결선 (삼각 결선)',
        easyHint: 'Vl = Vp, Il = √3 Ip (30° 뒤짐)',
        definition: '제3고조파가 삼각형 내부를 순환하여 외부 파형이 깨끗해지며, 1대가 고장 나도 V결선으로 출력을 일부 유지할 수 있습니다.',
      },
    ],
    formulaNotes: [
      {
        title: '3상 유효전력 만능 공식 (Y·Δ 공통!)',
        latex: 'P = \\sqrt{3} V_l I_l \\cos\\theta = 3 V_p I_p \\cos\\theta \\text{ [W]}',
        plainFormula: '3상 전력 P = √3 × 선간전압(Vl) × 선전류(Il) × 역률(cosθ)',
        unitsAndSymbols: '동일한 저항 부하 3개를 Y결선에서 Δ결선으로 바꾸면 소비전력과 선전류는 정확히 3배로 커집니다! (기동 시 Y로 줄였다가 운전 시 Δ로 바꾸는 Y-Δ 기동법의 원리)',
        condition: '평형 3상 부하 회로',
        commonMistake: '단상 전력(VI cosθ)과 3상 전력(√3 VI cosθ)의 차이는 맨 앞에 "√3 (약 1.732)"이 붙느냐 안 붙느냐 차이뿐입니다!',
      },
    ],
    guidedExample: {
      problemTitle: '상전압이 220V인 대칭 3상 Y결선 전원의 선간전압 Vl은 약 몇 V인가? (단, √3 ≈ 1.732)',
      steps: [
        { stepNum: 1, stepLabel: '문제 이해', content: 'Y결선에서 상전압 Vp = 220V일 때 선과 선 사이의 선간전압 Vl을 구합니다.' },
        { stepNum: 2, stepLabel: '공식 선택', content: 'Y결선 전압 공식 Vl = √3 × Vp 를 선택합니다.' },
        { stepNum: 3, stepLabel: '문자 정리', content: '√3 자리에 1.732, Vp 자리에 220을 대입합니다.' },
        { stepNum: 4, stepLabel: '숫자 대입', content: 'Vl = 1.732 × 220' },
        { stepNum: 5, stepLabel: '계산', content: 'Vl ≈ 381.04 → 상용 공칭 전압으로 약 380V' },
        { stepNum: 6, stepLabel: '단위 확인', content: '상가·아파트에 들어오는 3상 4선식 "380V / 220V"가 바로 이 원리입니다! 정답은 약 380V입니다.' },
      ],
      finalAnswer: '약 380V',
    },
    checkQuestionIds: ['q-theory-17', 'q-theory-18', 'q-theory-19'],
    examConnection: {
      frequency: '매회 출제',
      points: ['220V×√3=380V 세트, 3상 전력 공식, Y→Δ 전환 시 전력 3배 증가는 시험장 단골 중의 단골입니다.'],
    },
    nextLessonId: 'theory-7',
  },
  {
    id: 'theory-7',
    subjectId: 'theory',
    chapterOrder: 7,
    chapterTitle: '7. 비정현파와 과도현상 핵심',
    title: '시정수(τ = RC, L/R)와 열전대(제벡)·펠티에 효과 한눈에 잡기',
    durationMinutes: 14,
    isPublished: true,
    lastUpdated: '2026-11-30',
    goals: [
      '과도현상의 빠르기를 결정하는 시정수(콘덴서 RC, 코일 L/R) 공식을 외웁니다.',
      '제벡 효과(열→전기)와 펠티에 효과(전기→열 흡수·발생)를 명확히 구분합니다.',
    ],
    oneLinePlain: '스위치를 켠 직후 충전되는 목표 시간 기준이 "시정수(63.2%)"이고, 열과 전기가 서로 변신하는 현상이 열전 효과입니다.',
    analogyTitle: '콘덴서는 고무풍선, 코일은 무거운 수레!',
    analogyBody:
      '스위치를 딱 켜는 첫 순간(t=0), 빈 콘덴서는 텅 빈 통이라 전류가 뻥 뚫린 것처럼 잘 흐르고(단락 상태), 코일은 변화를 싫어해 처음엔 전류를 못 흐르게 막습니다(개방 상태). 시간이 한참 지나 가득 차면(정상상태) 반대가 됩니다!',
    visualizer: 'none',
    diagramCaption: '시정수 암기: R-C 회로는 곱하기(τ = R × C [초])  |  R-L 회로는 나누기(τ = L ÷ R [초])',
    coreConcepts: [
      {
        term: '시정수 (Time Constant, τ)',
        easyHint: '정상값의 63.2%에 도달하는 시간[초]',
        definition: '과도현상이 얼마나 빨리 끝나는지 나타내는 척도입니다. 시정수가 클수록 천천히 변하고, R-C 회로는 τ=RC, R-L 회로는 τ=L/R입니다.',
      },
      {
        term: '제벡 효과 vs 펠티에 효과',
        easyHint: '제벡=온도계(열전대), 펠티에=소형 냉장고',
        definition: '두 금속 접합부에 온도 차를 주면 기전력이 생기는 것이 "제벡 효과(열전대 온도계 원리)", 반대로 전류를 흘려 열을 흡수·냉각시키는 것이 "펠티에 효과(전자냉각)"입니다.',
      },
    ],
    formulaNotes: [
      {
        title: '시정수 & 비정현파 실효값 공식',
        latex: '\\tau_{RC} = R \\times C \\text{ [s]} \\quad / \\quad \\tau_{RL} = \\frac{L}{R} \\text{ [s]} \\quad / \\quad V = \\sqrt{V_0^2 + V_1^2 + V_3^2}',
        plainFormula: 'RC 시정수 = R×C  |  RL 시정수 = L÷R  |  왜형파 전체 실효값 = √(직류분² + 각 고조파 실효값²)',
        unitsAndSymbols: '왜형파 전압 식에서 sin 앞에 붙은 최대값들은 반드시 √2로 나누어 실효값으로 만든 뒤 제곱해 더합니다!',
        condition: '직류 스위치 투입 과도현상 및 고조파 포함 회로',
        commonMistake: 'R-L 시정수를 R/L로 거꾸로 외우지 않도록 "엘알(L/R, 엘이 위!)"이라고 입으로 붙여 읽어두세요!',
      },
    ],
    guidedExample: {
      problemTitle: '저항 R = 100kΩ과 정전용량 C = 20μF을 직렬 연결한 회로의 시정수 τ는 몇 초(s)인가?',
      steps: [
        { stepNum: 1, stepLabel: '문제 이해', content: 'R-C 직렬회로의 시정수(충전 시간 기준값)를 구하는 문제이며, 단위 접두어(k, μ) 변환이 핵심입니다.' },
        { stepNum: 2, stepLabel: '공식 선택', content: 'R-C 회로 시정수 공식 τ = R × C 를 선택합니다.' },
        { stepNum: 3, stepLabel: '문자 정리', content: 'R = 100 × 10³ Ω, C = 20 × 10⁻⁶ F 로 기본 단위로 바꿉니다.' },
        { stepNum: 4, stepLabel: '숫자 대입', content: 'τ = (100 × 10³) × (20 × 10⁻⁶) = 2,000 × 10⁻³' },
        { stepNum: 5, stepLabel: '계산', content: '2,000 ÷ 1,000 = 2' },
        { stepNum: 6, stepLabel: '단위 확인', content: '시정수의 단위는 초(s)이므로 정답은 2초입니다.' },
      ],
      finalAnswer: '2초(s)',
    },
    checkQuestionIds: ['q-theory-20', 'q-theory-21'],
    examConnection: {
      frequency: '빈출 핵심',
      points: ['시정수 계산(RC, L/R)과 제벡·펠티에·표피효과 용어 문제는 전기이론 만점을 완성해 주는 마지막 퍼즐입니다!'],
    },
    nextLessonId: 'mach-1',
  },

  // ==================== 4-4. 정규 2과목: 전기기기 (5단원) ====================
  {
    id: 'mach-1',
    subjectId: 'machinery',
    chapterOrder: 1,
    chapterTitle: '1. 직류기 (발전기·전동기)',
    title: '정류자·계자·전기자 3대 요소와 직권·분권 특성 정복',
    durationMinutes: 18,
    isPublished: true,
    lastUpdated: '2026-11-30',
    goals: [
      '직류기의 3대 요소(계자·전기자·정류자)가 각각 무슨 일을 하는지 확실히 익힙니다.',
      '전기자 반작용 대책(보극·보상권선)과 직권전동기의 안전 주의사항을 이해합니다.',
    ],
    oneLinePlain: '직류기는 자석 역할(계자) 안에서 코일(전기자)이 돌며 교류를 만든 뒤, "정류자"가 이를 직류로 깔끔하게 바꿔 내보내는 기계입니다!',
    analogyTitle: '직류기 3총사 역할 분담',
    analogyBody:
      '① 계자(Field)는 든든하게 자속(자기장)을 만들어주는 무대이고, ② 전기자(Armature)는 그 안에서 빙글빙글 돌며 전압을 만드는 배우이며, ③ 정류자(Commutator)는 브러시와 맞닿아 교류를 직류로 변신시켜주는 마술사입니다!',
    visualizer: 'none',
    diagramCaption: '직류기 3요소: 계자(자속 발생) · 전기자(기전력 유기) · 정류자(교류→직류 변환) + 보극(정류 불량·불꽃 방지)',
    referenceImages: [
      {
        src: './images/lessons/dc-motor-commutator.png',
        title: '직류기(DC 전동기·발전기) 내부 3대 요소 구조',
        caption:
          '바깥 N·S 자석이 "계자", 가운데 돌아가는 코일이 "전기자", 축 앞쪽의 반으로 쪼개진 구리 링이 "정류자", 정류자에 맞닿아 전기를 전달하는 막대가 "브러시(+/-)"입니다.',
        source: 'Wikimedia Commons',
      },
    ],
    coreConcepts: [
      {
        term: '정류자 (Commutator)와 브러시',
        easyHint: '발전기에선 교류→직류, 전동기에선 직류→교류!',
        definition: '전기자 권선 내부에는 사실 교류가 흐릅니다! 이를 외부 단자에서 직류로 주고받게 해주는 핵심 부품이 정류자와 탄소 브러시입니다.',
      },
      {
        term: '전기자 반작용과 대책',
        easyHint: '가장 좋은 치료약 = 보상권선! 불꽃 방지 = 보극!',
        definition: '전기자 전류가 주자속을 비틀어 중성축을 이동시키고 편자작용을 일으키는 현상이며, 최선의 방지책은 "보상권선", 정류 불량 방지는 "보극" 설치입니다.',
      },
      {
        term: '직권전동기 vs 분권전동기',
        easyHint: '직권=전철·크레인(무부하 운전 절대 금지!) / 분권=정속도',
        definition: '직권전동기는 기동토크가 매우 커서 전철·기중기에 쓰이지만 무부하 시 속도가 폭주하므로 벨트 연결 대신 기어로 직결합니다. 분권은 속도가 일정합니다.',
      },
    ],
    formulaNotes: [
      {
        title: '직류 발전기 유기기전력 공식',
        latex: 'E = \\frac{p Z \\Phi N}{60 a} \\text{ [V]}',
        plainFormula: '유기기전력 E = (극수p × 도체수Z × 자속Φ × 회전수N) ÷ (60 × 병렬회로수a)',
        unitsAndSymbols: '병렬회로수 a 암기 비법: "중권은 p(중피!), 파권은 2(파이!)" → 중권(병렬권, 저전압 대전류용) a=p, 파권(직렬권, 고전압 소전류용) a=2!',
        condition: '직류 분권발전기 전압 확립 조건: 잔류자기가 있을 것, 계자저항이 임계저항보다 작을 것, 회전방향이 올바를 것',
        commonMistake: '"중피파이(중권 a=p, 파권 a=2)" 네 글자만 외워두면 직류기 계산 문제와 권선법 특징 문제를 동시에 맞힙니다!',
      },
    ],
    guidedExample: {
      problemTitle: '4극(p=4) 중권 직류발전기에서 총 도체수 Z=300, 매극 자속 Φ=0.02Wb, 회전수 N=1,200rpm일 때 유기기전력 E는 몇 V인가?',
      steps: [
        { stepNum: 1, stepLabel: '문제 이해', content: '극수 p=4, "중권"이므로 병렬회로수 a = p = 4 인 점을 먼저 파악합니다.' },
        { stepNum: 2, stepLabel: '공식 선택', content: 'E = (p × Z × Φ × N) ÷ (60 × a)' },
        { stepNum: 3, stepLabel: '문자 정리', content: '중권이라 분자의 p(4)와 분모의 a(4)가 서로 똑같아서 시원하게 약분됩니다!' },
        { stepNum: 4, stepLabel: '숫자 대입', content: 'E = (300 × 0.02 × 1,200) ÷ 60' },
        { stepNum: 5, stepLabel: '계산', content: '1,200 ÷ 60 = 20 이므로, 300 × 0.02 × 20 = 6 × 20 = 120' },
        { stepNum: 6, stepLabel: '단위 확인', content: '기전력의 단위는 볼트(V)이므로 정답은 120V입니다.' },
      ],
      finalAnswer: '120V',
    },
    checkQuestionIds: ['q-mach-1', 'q-mach-2', 'q-mach-3', 'q-mach-4'],
    examConnection: {
      frequency: '매회 출제',
      points: ['직류기 3요소, "중권 a=p / 파권 a=2", 보상권선·보극, 직권전동기 무부하 운전 금지는 전기기기 초반 4문항의 단골 주인공입니다!'],
    },
    nextLessonId: 'mach-2',
  },
  {
    id: 'mach-2',
    subjectId: 'machinery',
    chapterOrder: 2,
    chapterTitle: '2. 동기기 (발전기·전동기)',
    title: '발전소의 심장! 동기속도 Ns = 120f / P 와 병렬운전 조건',
    durationMinutes: 16,
    isPublished: true,
    lastUpdated: '2026-11-30',
    goals: [
      '동기속도 공식 Ns = 120f / P 를 이용해 극수·주파수·회전수를 3초 만에 구합니다.',
      '동기발전기 병렬운전 4대 조건(크·주·위·파)과 동기조상기의 역할을 익힙니다.',
    ],
    oneLinePlain: '주파수(f)와 극수(P)가 정해지면 부하가 무겁든 가볍든 오직 딱 하나의 약속된 속도(동기속도)로만 회전하는 정직한 기계입니다!',
    analogyTitle: '기차 두 대가 달리며 도킹하려면? (병렬운전 조건)',
    analogyBody:
      '발전소에서 발전기 두 대를 나란히 연결(병렬운전)하려면 두 전기의 ① 전압 크기가 같고, ② 주파수(속도)가 같고, ③ 위상(발맞춤)이 같고, ④ 파형(모양)이 같아야 사고 없이 합쳐집니다! 앞글자를 따서 "크·주·위·파"로 외웁니다.',
    visualizer: 'none',
    diagramCaption: '동기속도 공식: Ns = (120 × 주파수 f) ÷ 극수 P [단위: rpm, 분당 회전수]',
    coreConcepts: [
      {
        term: '동기속도 (Synchronous Speed, Ns)',
        easyHint: 'Ns = 120f ÷ P [rpm]',
        definition: '주파수 f[Hz]와 극수 P에 의해 결정되는 회전 자기장의 속도입니다. 60Hz 기준 2극=3,600rpm, 4극=1,800rpm, 6극=1,200rpm입니다!',
      },
      {
        term: '회전계자형 (동기발전기 표준 구조)',
        easyHint: '고전압 전기자는 가만히 두고, 가벼운 자석(계자)을 돌리자!',
        definition: '동기발전기는 수천 볼트 고전압이 생기는 전기자를 바깥 고정자에 두어 절연을 쉽게 하고, 직류 저전압이 들어가는 계자를 안쪽 회전자로 돌립니다 (직류기와 반대!).',
      },
      {
        term: '동기조상기 & 난조 방지(제동권선)',
        easyHint: '과여자=콘덴서(진상), 부족여자=리액터(지상)',
        definition: '무부하 동기전동기의 계자전류를 세게(과여자) 하면 진상 콘덴서 역할을 해 송전선 역률을 개선하며, 속도 흔들림(난조)은 자극면에 "제동권선"을 설치해 막습니다.',
      },
    ],
    formulaNotes: [
      {
        title: '동기속도 & 단락비 공식',
        latex: 'N_s = \\frac{120 f}{P} \\text{ [rpm]} \\quad / \\quad K_s = \\frac{I_s}{I_n} = \\frac{100}{\\%Z}',
        plainFormula: '동기속도 Ns = 120 × f ÷ P  |  단락비 Ks = 단락전류 ÷ 정격전류 = 100 ÷ 퍼센트임피던스',
        unitsAndSymbols: '단락비가 큰 기계("철기계")는 덩치·가격은 크지만 안정도가 높고 전압변동률이 작아 튼튼합니다!',
        condition: '동기기 및 유도전동기 회전자계 속도 공통 공식',
        commonMistake: '동기전동기는 스스로 출발하는 기동토크가 0이라서 제동권선 등을 이용한 별도의 기동법이 필요하다는 점도 자주 출제됩니다.',
      },
    ],
    guidedExample: {
      problemTitle: '주파수 60Hz인 전원에서 운전되는 6극 동기전동기의 동기속도 Ns는 몇 rpm인가?',
      steps: [
        { stepNum: 1, stepLabel: '문제 이해', content: '주파수 f = 60Hz, 극수 P = 6극일 때 1분당 회전수(rpm)를 구하는 문제입니다.' },
        { stepNum: 2, stepLabel: '공식 선택', content: '동기속도 만능 공식 Ns = (120 × f) ÷ P 를 선택합니다.' },
        { stepNum: 3, stepLabel: '문자 정리', content: 'f에 60, P에 6을 넣습니다.' },
        { stepNum: 4, stepLabel: '숫자 대입', content: 'Ns = (120 × 60) ÷ 6' },
        { stepNum: 5, stepLabel: '계산', content: '60 ÷ 6 = 10을 먼저 약분하면 120 × 10 = 1,200' },
        { stepNum: 6, stepLabel: '단위 확인', content: '회전수의 단위는 rpm이므로 정답은 1,200rpm입니다.' },
      ],
      finalAnswer: '1,200rpm',
    },
    checkQuestionIds: ['q-mach-5', 'q-mach-6', 'q-mach-7', 'q-mach-8'],
    examConnection: {
      frequency: '매회 출제',
      points: ['Ns = 120f/P 계산 문제, 회전계자형 채택 이유, 병렬운전 조건(크·주·위·파), 제동권선(난조 방지)은 동기기 4대 천왕입니다!'],
    },
    nextLessonId: 'mach-3',
  },
  {
    id: 'mach-3',
    subjectId: 'machinery',
    chapterOrder: 3,
    chapterTitle: '3. 변압기 (Transformer)',
    title: '회전 부분 없이 전압을 바꾸는 권수비(a)와 철손·동손 최대효율 조건',
    durationMinutes: 20,
    isPublished: true,
    lastUpdated: '2026-11-30',
    goals: [
      '권수비 a = N1/N2 = V1/V2 = I2/I1 (전류만 위아래 반대!) 공식을 마스터합니다.',
      '무부하손(철손)과 부하손(동손)이 같아질 때 최대 효율이 된다는 원리를 익힙니다.',
    ],
    oneLinePlain: '변압기는 철심 양쪽에 감은 코일 횟수 비율(권수비)만큼 전압을 높이거나 낮추며, 에너지 보존 때문에 전압이 낮아진 만큼 전류는 반대로 커집니다!',
    analogyTitle: '기어 변속 자전거와 똑같은 원리',
    analogyBody:
      '1차 코일을 3,000번 감고 2차 코일을 100번 감으면(권수비 a = 30), 1차에 6,600V를 넣었을 때 2차에서는 30분의 1로 줄어든 안전한 220V가 나옵니다! 반대로 전류는 2차 쪽이 30배 더 많이 흐를 수 있습니다.',
    visualizer: 'transformer',
    diagramCaption: '아래 변압기 시뮬레이터에서 1차·2차 코일 감은 수를 조절하며 2차 전압과 전류가 어떻게 변하는지 직접 실험해 보세요!',
    coreConcepts: [
      {
        term: '권수비 (Turn Ratio, a)',
        easyHint: 'a = N1/N2 = V1/V2 = I2/I1 (전류만 역수!)',
        definition: '1차 권수와 2차 권수의 비입니다. 1차 임피던스를 2차로 환산하거나 반대로 환산할 때는 권수비의 제곱(a²)을 곱하거나 나눕니다.',
      },
      {
        term: '철손(무부하손) vs 동손(부하손)',
        easyHint: '철손(히스테리시스+와류손) = 일정 / 동손(I²R) = 부하 제곱 비례',
        definition: '철심에서 생기는 철손은 부하에 상관없이 일정하며 규소강판 성층으로 줄입니다. 권선 저항에서 생기는 동손은 전류 제곱에 비례합니다.',
      },
      {
        term: '변압기 보호장치 (부흐홀츠 계전기 & 호흡기)',
        easyHint: '내부 가스 검출=부흐홀츠, 습기 흡수=실리카겔 호흡기',
        definition: '변압기 내부 고장 시 절연유 분해 가스로 동작하는 "부흐홀츠 계전기"는 주탱크와 콘서베이터 사이에 설치하며, 호흡기의 흡습제(실리카겔)는 정상 시 청색입니다.',
      },
    ],
    formulaNotes: [
      {
        title: '변압기 권수비·최대효율·V결선 공식',
        latex: 'a = \\frac{N_1}{N_2} = \\frac{V_1}{V_2} = \\frac{I_2}{I_1} \\quad / \\quad P_i(\\text{철손}) = P_c(\\text{동손}) \\text{ (최대효율)}',
        plainFormula: '권수비 a = N1÷N2 = V1÷V2 = I2÷I1  |  V결선 출력 P_V = √3 × P1 (1대 용량의 √3배, 이용률 86.6%)',
        unitsAndSymbols: '변압기 절연유 구비 조건: 절연내력이 클 것, 점도가 낮아 냉각이 잘될 것, 인화점이 높고 응고점이 낮을 것!',
        condition: '변압기 병렬운전 조건: 극성이 같을 것(필수 1순위!), 권수비·정격전압이 같을 것, %임피던스 강하가 같을 것',
        commonMistake: '전류비만 I2/I1 로 위아래가 뒤집혀 있다는 점! 그리고 직류(DC) 전압을 변압기에 넣으면 자속 변화가 없어 2차에 전압이 유도되지 않고 코일이 타버립니다!',
      },
    ],
    guidedExample: {
      problemTitle: '권수비가 30인 단상 변압기의 1차 측에 6,600V를 가했을 때 2차 측에 유도되는 전압 V2는 몇 V인가?',
      steps: [
        { stepNum: 1, stepLabel: '문제 이해', content: '권수비 a = 30, 1차 전압 V1 = 6,600V일 때 2차 전압 V2를 구하는 실전 단골 문제입니다.' },
        { stepNum: 2, stepLabel: '공식 선택', content: '권수비 공식 a = V1 / V2 를 선택합니다.' },
        { stepNum: 3, stepLabel: '문자 정리', content: 'V2에 대해 정리하면 V2 = V1 ÷ a 가 됩니다.' },
        { stepNum: 4, stepLabel: '숫자 대입', content: 'V2 = 6,600 ÷ 30' },
        { stepNum: 5, stepLabel: '계산', content: '공 하나씩 지우면 660 ÷ 3 = 220' },
        { stepNum: 6, stepLabel: '단위 확인', content: '2차 전압 단위는 볼트(V)이므로 정답은 220V입니다.' },
      ],
      finalAnswer: '220V',
    },
    checkQuestionIds: ['q-mach-9', 'q-mach-10', 'q-mach-11', 'q-mach-12'],
    examConnection: {
      frequency: '매회 출제',
      points: ['전기기기 20문항 중 변압기 단원 하나에서만 무려 5~6문항이 출제됩니다! 권수비, 최대효율(철손=동손), V결선(86.6%), 절연유 조건은 무조건 외워두세요.'],
    },
    nextLessonId: 'mach-4',
  },
  {
    id: 'mach-4',
    subjectId: 'machinery',
    chapterOrder: 4,
    chapterTitle: '4. 유도전동기 (Induction Motor)',
    title: '회전자계보다 살짝 느리게 도는 매력! 슬립(s)과 기동법·비례추이',
    durationMinutes: 19,
    isPublished: true,
    lastUpdated: '2026-11-30',
    goals: [
      '슬립 s = (Ns - N) / Ns 와 실제 회전수 N = Ns(1 - s)를 정확히 계산합니다.',
      '농형 기동법(Y-Δ, 기동보상기)과 권선형 기동법(2차 저항 삽입·비례추이)을 구분합니다.',
    ],
    oneLinePlain: '유도전동기는 바깥 고정자가 만든 회전 자기장(Ns)을 안쪽 회전자가 살짝 뒤처진 속도(N)로 쫓아가면서 힘(토크)을 얻는 산업 현장의 일꾼입니다!',
    analogyTitle: '당근 마차를 뒤쫓아 달리는 말 (슬립의 원리)',
    analogyBody:
      '회전자계가 1,800rpm으로 도는데 회전자도 똑같이 1,800rpm으로 돌면 상대 속도 차이가 0이 되어 전기가 유도되지 않고 힘이 사라집니다! 약 3~5% 정도 살짝 미끄러지듯 뒤처져(예: 1,728rpm, 슬립 0.04) 돌아야 계속 토크가 발생합니다.',
    visualizer: 'induction-motor',
    diagramCaption: '슬립(s) 슬라이더를 조절하며 동기속도(Ns), 실제 회전수(N), 회전자 주파수(f2 = s·f1)를 실시간으로 확인하세요!',
    coreConcepts: [
      {
        term: '슬립 (Slip, s)',
        easyHint: '정지 시 s = 1, 동기속도 회전 시 s = 0',
        definition: '동기속도 Ns에 비해 실제 회전자 속도 N이 얼마나 뒤처졌는지 나타내는 비율입니다. s = (Ns - N) / Ns.',
      },
      {
        term: '농형 vs 권선형 유도전동기',
        easyHint: '농형=튼튼·Y-Δ기동 / 권선형=슬립링·2차 저항 비례추이!',
        definition: '농형은 구조가 간단·견고하며 기동전류를 줄이기 위해 Y-Δ 기동(기동전류·토크 1/3 감소)이나 기동보상기를 씁니다. 권선형은 2차에 가변저항을 넣어 기동전류는 줄이고 기동토크는 크게(비례추이) 합니다.',
      },
      {
        term: '3상 유도전동기 역회전(반대 회전) 방법',
        easyHint: '3가닥 중 아무거나 2가닥만 서로 맞바꾸기!',
        definition: '3상 전원선 R·S·T 3선 중 임의의 2선을 서로 바꾸어 결선하면 회전자계 방향이 반대가 되어 즉시 역회전합니다.',
      },
    ],
    formulaNotes: [
      {
        title: '슬립·실제 회전수·2차 주파수 공식',
        latex: 's = \\frac{N_s - N}{N_s} \\quad / \\quad N = N_s (1 - s) \\text{ [rpm]} \\quad / \\quad f_2 = s \\times f_1 \\text{ [Hz]}',
        plainFormula: '슬립 s = (동기속도 - 실제속도) ÷ 동기속도  |  실제속도 N = 동기속도 × (1 - s)  |  2차 주파수 = 슬립 × 1차 주파수',
        unitsAndSymbols: '단상 유도전동기 기동 토크 크기 순서 암기("반세분쉐"): 반발기동형(가장 큼) > 콘덴서기동형 > 분상기동형 > 셰이딩코일형(가장 작음)!',
        condition: '3상 및 단상 유도전동기 운전 영역 (0 < s < 1)',
        commonMistake: '슬립이 4%라고 나오면 소수 0.04로 바꿔서 (1 - 0.04) = 0.96 을 동기속도에 곱해야 합니다!',
      },
    ],
    guidedExample: {
      problemTitle: '60Hz, 4극인 3상 유도전동기가 슬립 5%(0.05)로 운전 중일 때 회전자의 실제 회전수 N은 몇 rpm인가?',
      steps: [
        { stepNum: 1, stepLabel: '문제 이해', content: '먼저 동기속도 Ns를 구한 뒤, 슬립 5%(0.05)만큼 뺀 실제 회전수 N을 구하는 2단계 문제입니다.' },
        { stepNum: 2, stepLabel: '공식 선택', content: '① Ns = 120f / P,  ② N = Ns × (1 - s)' },
        { stepNum: 3, stepLabel: '문자 정리', content: '60Hz 4극의 동기속도 Ns = (120 × 60) ÷ 4 = 1,800rpm 입니다.' },
        { stepNum: 4, stepLabel: '숫자 대입', content: 'N = 1,800 × (1 - 0.05) = 1,800 × 0.95' },
        { stepNum: 5, stepLabel: '계산', content: '1,800의 5%는 90이므로 1,800 - 90 = 1,710' },
        { stepNum: 6, stepLabel: '단위 확인', content: '회전수 단위는 rpm이므로 정답은 1,710rpm입니다.' },
      ],
      finalAnswer: '1,710rpm',
    },
    checkQuestionIds: ['q-mach-13', 'q-mach-14', 'q-mach-15', 'q-mach-16'],
    examConnection: {
      frequency: '매회 출제',
      points: ['4극 60Hz(1,800rpm) 슬립 계산, 비례추이(권선형에만 적용!), 3선 중 2선 교체 역회전, 단상 기동토크 순서(반세분쉐)는 무조건 나옵니다!'],
    },
    nextLessonId: 'mach-5',
  },
  {
    id: 'mach-5',
    subjectId: 'machinery',
    chapterOrder: 5,
    chapterTitle: '5. 정류기 및 제어기기',
    title: '교류를 직류로 바꾸는 정류회로와 사이리스터(SCR)·인버터 총정리',
    durationMinutes: 15,
    isPublished: true,
    lastUpdated: '2026-11-30',
    goals: [
      '정류기(교류→직류), 인버터(직류→교류), 초퍼(직류→직류), 사이클로컨버터(교류→교류)를 구분합니다.',
      'SCR(3단자: 애노드·캐소드·게이트)과 단상 반파·전파 정류 직류전압 계수를 암기합니다.',
    ],
    oneLinePlain: '다이오드는 한쪽 방향으로만 전기를 통과시키는 일방통행 문이고, SCR은 "게이트(문지기)" 신호를 줄 때만 열리는 똑똑한 스위치입니다!',
    analogyTitle: '전력변환 4형제 이름표 완벽 구분',
    analogyBody:
      '스마트폰 충전기처럼 콘센트 교류(AC)를 배터리용 직류(DC)로 바꾸면 "정류기(컨버터)", 캠핑카 배터리 직류(DC)를 220V 교류(AC)로 바꾸면 "인버터"입니다! 이름만 안 섞이게 외워도 2문제를 거저 맞힙니다.',
    visualizer: 'none',
    diagramCaption: '변환 4형제: 컨버터·정류기(AC→DC) | 인버터(DC→AC) | 초퍼(DC→DC) | 사이클로컨버터(AC→AC 주파수 변환)',
    referenceImages: [
      {
        src: './images/lessons/bridge-rectifier.png',
        title: '단상 전파 브리지 정류회로 (다이오드 4개)',
        caption:
          '교류(Vin)의 +반주기와 -반주기 모두 다이오드 2개씩 번갈아 통과시켜, 출력(Vout) 쪽으로는 항상 한 방향의 직류로 바꿔주는 핵심 회로입니다.',
        source: 'Wikimedia Commons',
      },
    ],
    coreConcepts: [
      {
        term: 'SCR (실리콘 제어 정류소자, 사이리스터)',
        easyHint: 'PNPN 4층 구조 · 애노드(A), 캐소드(K), 게이트(G)',
        definition: '게이트(G)에 전류를 흘려 도통 각도를 조절하는 위상제어 소자입니다. 한 번 켜지면 게이트 신호를 끊어도 애노드 전류가 유지전류 이하로 떨어질 때까지 계속 켜져 있습니다!',
      },
      {
        term: '트라이악 (TRIAC)',
        easyHint: '양방향 교류 스위치 (SCR 2개 역병렬)',
        definition: 'SCR 두 개를 역병렬로 합친 것과 같아 교류의 양(+)·음(-) 양방향 전류를 모두 위상 제어할 수 있는 소자(조광기 등에 사용)입니다.',
      },
    ],
    formulaNotes: [
      {
        title: '단상 반파 vs 단상 전파 정류 직류 평균전압',
        latex: 'E_{d(\\text{반파})} = 0.45 E \\text{ [V]} \\quad / \\quad E_{d(\\text{전파})} = 0.9 E \\text{ [V]}',
        plainFormula: '단상 반파 직류전압 = 0.45 × 교류실효값  |  단상 전파 직류전압 = 0.9 × 교류실효값 (반파의 2배!)',
        unitsAndSymbols: '맥동률(출렁이는 정도): 단상 반파(121%) > 단상 전파(48%) > 3상 반파(18%) > 3상 전파(4.2%). 상수가 많고 전파일수록 깨끗한 직류가 됩니다!',
        condition: '저항 부하 기준 이상적 다이오드 정류 회로',
        commonMistake: '인버터(DC→AC)와 컨버터·정류기(AC→DC)를 보기에 반대로 적어놓는 함정이 매 회차 나옵니다!',
      },
    ],
    guidedExample: {
      problemTitle: '교류 실효전압 100V를 단상 전파 정류회로에 가했을 때 얻어지는 평균 직류전압 Ed는 약 몇 V인가?',
      steps: [
        { stepNum: 1, stepLabel: '문제 이해', content: '단상 반파(0.45E)가 아닌 "단상 전파(0.9E)" 정류 출력 전압을 구하는 문제입니다.' },
        { stepNum: 2, stepLabel: '공식 선택', content: '단상 전파 평균 직류전압 공식 Ed = 0.9 × E 를 선택합니다.' },
        { stepNum: 3, stepLabel: '문자 정리', content: '교류 실효전압 E = 100V 를 대입합니다.' },
        { stepNum: 4, stepLabel: '숫자 대입', content: 'Ed = 0.9 × 100' },
        { stepNum: 5, stepLabel: '계산', content: 'Ed = 90' },
        { stepNum: 6, stepLabel: '단위 확인', content: '직류 전압 단위는 볼트(V)이므로 정답은 90V입니다.' },
      ],
      finalAnswer: '90V',
    },
    checkQuestionIds: ['q-mach-17', 'q-mach-18', 'q-mach-19', 'q-mach-20'],
    examConnection: {
      frequency: '매회 출제',
      points: ['0.45E / 0.9E 계산, 인버터 정의(DC→AC), SCR 3단자(A·K·G)만 알면 전기기기 마지막 단원은 100% 득점입니다!'],
    },
    nextLessonId: 'fac-1',
  },

  // ==================== 4-5. 정규 3과목: 전기설비 (5단원, 최신 KEC 검수 반영) ====================
  {
    id: 'fac-1',
    subjectId: 'facilities',
    chapterOrder: 1,
    chapterTitle: '1. 배선재료와 전기공구',
    title: '전선 약호(IV·CV·OW), 스위치 기호, 현장에서 쓰는 전용 공구 암기',
    durationMinutes: 16,
    isPublished: true,
    kecVerified: true,
    lastUpdated: '2026-11-30',
    goals: [
      '최신 KEC 전선 색상 식별 기준(갈·흑·회·청·녹황)과 주요 전선 약호를 외웁니다.',
      '파이프 커터, 리머, 와이어 스트리퍼, 히키 등 배관·배선 공구의 용도를 구분합니다.',
    ],
    oneLinePlain: '전기설비 과목은 어려운 수학 계산 없이 그림과 이름표만 짝지어 외우면 점수를 쓸어 담을 수 있는 최고의 전략 과목입니다!',
    analogyTitle: '공구 이름에 이미 힌트가 숨어 있다!',
    analogyBody:
      '금속관을 자르고 나면 안쪽에 날카로운 거스러미가 생기는데, 피복이 찢어지지 않게 안쪽을 매끈하게 다듬는 공구가 "리머(Reamer)"이고, 금속관을 예쁘게 구부리는 공구가 "파이프 벤더(히키, Hickey)"입니다!',
    visualizer: 'kec-wire-colors',
    diagramCaption: '[KEC 필수 암기] 3상 4선식 도체 색상: L1(갈색) · L2(흑색) · L3(회색) · 중성선 N(청색) · 보호도체 PE(녹색-노란색 교차)',
    referenceImages: [
      {
        src: './images/lessons/wire-stripper.jpg',
        title: '실물 전기공구 · 와이어 스트리퍼 (전선 피복 벗기기)',
        caption:
          '전선 굵기(AWG/mm²)에 맞는 홈에 끼워 구리 심선에 흠집을 내지 않고 바깥 절연 피복만 깔끔하게 벗겨내는 필수 현장 공구입니다.',
        source: 'Wikimedia Commons',
      },
    ],
    coreConcepts: [
      {
        term: 'KEC 배선 도체 색상 식별',
        easyHint: '갈·흑·회 (상도체) / 청 (중성선) / 녹-황 (보호도체)',
        definition: '과거 적·백·청·흑 기준은 폐지되었습니다! 최신 KEC에서는 3상 L1=갈색, L2=흑색, L3=회색, 중성선 N=청색, 접지 보호도체 PE=녹색-노란색 교차 표시를 사용합니다.',
      },
      {
        term: '주요 전선·케이블 약호 및 접속 원칙',
        easyHint: 'CV=가교폴리에틸렌 케이블, OW=옥외용 비닐절연전선',
        definition: '전선을 접속할 때 전기저항은 증가시키지 말아야 하고, 기계적 강도(인장강도)는 원래의 80% 이상 유지해야 합니다(단, 알루미늄 등 예외 제외 일반 원칙).',
      },
      {
        term: '필수 배관 공구 4종',
        easyHint: '절단=커터, 다듬기=리머, 나사내기=오스터, 굽힘=히키',
        definition: '금속관 절단은 파이프 커터/쇠톱, 절단면 내부 다듬기는 리머, 관 끝에 나사를 내는 공구는 오스터(다이헤드), 금속관 굴곡은 히키(파이프 벤더), 합성수지관 가열 굴곡은 토치램프를 씁니다.',
      },
    ],
    formulaNotes: [
      {
        title: '배선 도면 스위치·콘센트 방기 기호 암기',
        latex: '\\bullet\\text{3 (3로 스위치)} \\quad / \\quad \\bullet\\text{WP (방수형)} \\quad / \\quad \\text{E (접지극부 콘센트)}',
        plainFormula: '계단·복도 위아래 두 곳에서 전등 1개를 켜고 끌 때 = "3로 스위치 2개" 사용!',
        unitsAndSymbols: '단선도에서 검은 동그라미(●)는 매입형 스위치, 옆에 숫자 2는 2극, 3은 3로, 4는 4로, P는 표시등 내장형을 뜻합니다.',
        condition: '옥내배선 도면 기호 및 재료 선정 문제',
        commonMistake: '금속관 나사 내는 공구(오스터)와 절단면 안쪽 다듬는 공구(리머)를 서로 바꿔 내는 보기가 매 시험 나옵니다!',
      },
    ],
    guidedExample: {
      problemTitle: '2층 계단 아래층과 위층 두 곳에서 복도 전등 1개를 자유롭게 점멸(켜고 끄기)하려고 할 때 필요한 스위치는 무엇인가?',
      visualAid: 'three-way-switch',
      steps: [
        { stepNum: 1, stepLabel: '문제 이해', content: '2개소에서 1개의 전등을 제어하는 계단·복도용 점멸기 구성을 묻는 문제입니다.' },
        { stepNum: 2, stepLabel: '공식 선택', content: '2개소 점멸 규칙 = 3로 스위치 2개 사용 (3개소 이상이면 양 끝에 3로 2개 + 중간에 4로 스위치 추가).' },
        { stepNum: 3, stepLabel: '문자 정리', content: '단로(일반) 스위치는 1개소 점멸용입니다.' },
        { stepNum: 4, stepLabel: '숫자 대입', content: '제어 장소가 2곳이므로 양쪽에 3로 스위치를 1개씩 배치합니다.' },
        { stepNum: 5, stepLabel: '계산', content: '3로 스위치 2개 확정.' },
        { stepNum: 6, stepLabel: '단위 확인', content: '정답은 "3로 스위치 2개"입니다.' },
      ],
      finalAnswer: '3로 스위치 2개',
    },
    checkQuestionIds: ['q-fac-1', 'q-fac-2', 'q-fac-3', 'q-fac-4'],
    examConnection: {
      frequency: '매회 출제',
      points: ['KEC 색상(갈·흑·회·청·녹황), 리머 vs 오스터 공구, 전선 접속(저항 증가 금지·강도 80% 이상), 3로 스위치는 나올 확률 99%입니다!'],
    },
    nextLessonId: 'fac-2',
  },
  {
    id: 'fac-2',
    subjectId: 'facilities',
    chapterOrder: 2,
    chapterTitle: '2. 옥내배선 공사 방법',
    title: '합성수지관·금속관·가요전선관·덕트 시공 수치와 KEC 전압 구분',
    durationMinutes: 17,
    isPublished: true,
    kecVerified: true,
    lastUpdated: '2026-11-30',
    goals: [
      '최신 KEC의 저압·고압·특고압 전압 범위를 정확히 암기합니다.',
      '전선관 내 접속 금지 원칙, 관 단면적 점유율(32%·48%), 지지점 거리를 익힙니다.',
    ],
    oneLinePlain: '전선관 속에서는 절대 전선을 이어 붙이면 안 되고(박스 안에서만 접속!), 최신 KEC 저압 기준은 교류 1,000V·직류 1,500V 이하입니다!',
    analogyTitle: '파이프 안이 꽉 막히면 전선을 못 뽑는다!',
    analogyBody:
      '전선관 안에 전선을 100% 빽빽하게 채워 넣으면 열도 안 빠지고 나중에 수리할 때 전선을 뺄 수가 없습니다. 그래서 관 단면적의 32%(동일 굵기 직선 짧은 구간은 48%) 이하로만 여유 있게 넣도록 규정하고 있습니다.',
    visualizer: 'kec-voltage-conduit',
    diagramCaption: '[KEC 개정 핵심] 저압: 교류 1,000V 이하 · 직류 1,500V 이하  |  고압: 저압 초과 ~ 7,000V 이하  |  특고압: 7,000V 초과',
    coreConcepts: [
      {
        term: 'KEC 전압의 구분 (최우선 암기!)',
        easyHint: '저압 AC 1,000V / DC 1,500V 이하!',
        definition: '구 규정의 600V/750V는 폐지되었습니다! KEC 기준 저압은 교류 1,000V 이하·직류 1,500V 이하, 고압은 이를 초과하고 7,000V 이하, 특고압은 7,000V 초과입니다.',
      },
      {
        term: '관내 전선 접속 절대 금지 & 굴곡 반지름',
        easyHint: '모든 관·몰드 내부 접속 금지! 굴곡 반지름은 내경 6배 이상',
        definition: '합성수지관·금속관·가요전선관·몰드 내부에는 전선 접속점을 두면 안 되며 반드시 아웃렛 박스나 풀박스 내부에서 접속합니다. 관의 굴곡 반지름은 관 안지름의 6배 이상, 직각에 가까운 굴곡 개소는 3개소(또는 합계 270°) 이하로 합니다.',
        image: {
          src: './images/lessons/conduit-bending-radius.jpg',
          alt: '관의 굴곡 반지름은 관 안지름의 6배 이상, 직각에 가까운 굴곡 개소는 3개소(270도) 이하 시각 설명',
        },
      },
      {
        term: '점검할 수 없는 은폐 장소 시공 가능 공사',
        easyHint: '천장 속 안 보이는 곳에도 합성수지관·금속관·케이블은 OK!',
        definition: '합성수지관, 금속관, 가요전선관, 케이블 공사는 점검할 수 있는 곳과 없는 은폐 장소 모두 시공 가능하지만, 애자사용공사나 버스덕트·라이팅덕트 등은 점검할 수 없는 은폐 장소에 시공할 수 없습니다.',
      },
    ],
    formulaNotes: [
      {
        title: '배관 지지점 거리 & 덕트 전선 단면적 비율',
        latex: '\\text{합성수지관 지지점} \\le 1.5\\text{m} \\quad / \\quad \\text{금속관·케이블 지지점} \\le 2.0\\text{m}',
        plainFormula: '합성수지관 지지점: 1.5m 이하 | 금속관·케이블 수평 지지점: 2m 이하 | 금속덕트 전선 단면적: 20% 이하(제어용 50%)',
        unitsAndSymbols: '전자적 불평형(유도 가열) 방지: 교류 회로를 금속관에 넣을 때는 반드시 왕복 전선(모든 상의 전선)을 "동일 금속관" 안에 함께 넣어야 자속이 상쇄되어 관이 뜨거워지지 않습니다!',
        condition: '옥내 저압 배선 시공 기준 (KEC)',
        commonMistake: '교류 전선을 한 가닥씩 다른 금속관에 따로 넣으면 맴돌이전류(와전류)로 관이 가열됩니다! 꼭 한 관에 같이 넣어야 합니다.',
      },
    ],
    guidedExample: {
      problemTitle: '한국전기설비규정(KEC)에서 정의하는 "저압"의 교류 및 직류 전압 범위는 각각 얼마 이하인가?',
      steps: [
        { stepNum: 1, stepLabel: '문제 이해', content: '개정된 KEC 전압 구분 기준에서 저압의 상한값을 정확히 묻는 필수 문제입니다.' },
        { stepNum: 2, stepLabel: '공식 선택', content: 'KEC 112조 전압 구분 기준을 적용합니다.' },
        { stepNum: 3, stepLabel: '문자 정리', content: '교류(AC)와 직류(DC) 기준 수치가 다름에 유의합니다 (직류가 1.5배 높음).' },
        { stepNum: 4, stepLabel: '숫자 대입', content: '교류: 1,000V 이하, 직류: 1,500V 이하' },
        { stepNum: 5, stepLabel: '계산', content: '(참고: 7,000V를 초과하면 모두 특고압)' },
        { stepNum: 6, stepLabel: '단위 확인', content: '정답은 교류 1,000V 이하, 직류 1,500V 이하입니다.' },
      ],
      finalAnswer: '교류 1,000V 이하, 직류 1,500V 이하',
    },
    checkQuestionIds: ['q-fac-5', 'q-fac-6', 'q-fac-7', 'q-fac-8'],
    examConnection: {
      frequency: '매회 출제',
      points: ['KEC 저압(AC 1,000V / DC 1,500V), 관내 접속 금지, 지지점 거리(합성수지 1.5m, 금속관 2m), 동일 금속관 수용은 매 시험 3~4문제가 출제됩니다!'],
    },
    nextLessonId: 'fac-3',
  },
  {
    id: 'fac-3',
    subjectId: 'facilities',
    chapterOrder: 3,
    chapterTitle: '3. 보호장치와 접지·안전 (KEC)',
    title: '사람을 살리는 누전차단기·접지시스템(단독·공통·통합)과 과전류 차단기',
    durationMinutes: 18,
    isPublished: true,
    kecVerified: true,
    lastUpdated: '2026-11-30',
    goals: [
      '최신 KEC 접지시스템 구분(단독접지·공통접지·통합접지)과 보호접지의 목적을 이해합니다.',
      '누전차단기(ELB/RCD) 작동 원리와 인체 보호용 고감도 기준(30mA 이하, 0.03초 이내)을 암기합니다.',
    ],
    oneLinePlain: '전기가 껍데기로 새어 나올 때 땅으로 안전하게 빼주는 길이 "접지(PE)"이고, 나간 전류와 돌아온 전류 차이를 감지해 0.03초 만에 끊어주는 생명의 은인이 "누전차단기"입니다!',
    analogyTitle: '출근 인원과 퇴근 인원이 다르면 비상벨이 울린다!',
    analogyBody:
      '정상일 때는 전선으로 들어간 전류(10A)와 돌아나오는 전류(10A)가 똑같습니다. 만약 세탁기에서 전기가 새어 사람 몸을 통해 땅으로 0.03A가 빠져나가면 돌아오는 전류가 9.97A가 되겠죠? 누전차단기 안의 영상변류기(ZCT)가 이 0.03A(30mA) 차이를 즉시 포착해 0.03초 안에 전기를 탁 끊어 감전을 막아줍니다!',
    visualizer: 'earth-leakage',
    diagramCaption: '아래 누전·접지 시뮬레이터에서 [정상 운전]과 [누전 발생 테스트] 버튼을 눌러 차단기가 동작하는 과정을 직접 확인하세요!',
    referenceImages: [
      {
        src: './images/lessons/rcd-breaker.jpg',
        title: '실물 누전차단기(ELB / RCD) — 감도전류 0.03A(30mA) & 주황색 테스트(T) 버튼',
        caption:
          '실제 누전차단기 전면에는 정격감도전류 "IΔn 0.03A (= 30mA)"가 적혀 있고, 오른쪽 위 주황색 T(테스트) 버튼을 한 달에 한 번 눌러 정상 차단 여부를 점검합니다!',
        source: 'Wikimedia Commons',
      },
    ],
    coreConcepts: [
      {
        term: 'KEC 접지시스템 분류',
        easyHint: '단독접지 · 공통접지 · 통합접지 (구 1·2·3종 폐지!)',
        definition: '최신 KEC에서는 접지설비 구성 방식에 따라 단독접지, 공통접지(고압·특고압과 저압 접지극 연결), 통합접지(강전·약전·피뢰설비까지 등전위 통합)로 구분하며, 목적에 따라 계통접지·보호접지·피뢰시스템접지로 나눕니다.',
      },
      {
        term: '인체 감전 보호용 누전차단기 정격',
        easyHint: '정격감도전류 30mA 이하 · 동작시간 0.03초 이내!',
        definition: '물기 있는 장소나 금속 외함 기기에 인체 감전 보호용으로 설치하는 고감도 고속형 누전차단기는 정격감도전류 30mA 이하, 동작시간 0.03초 이내의 전류동작형을 사용합니다.',
      },
      {
        term: '중성선(N)과 보호도체(PE)에는 퓨즈·차단기 설치 금지!',
        easyHint: '중성선이 먼저 끊기면 220V 가전제품에 380V가 걸려 폭발!',
        definition: '다선식 전로의 중성선이나 접지 보호도체(PE)에는 원칙적으로 과전류 차단기(퓨즈)를 단독으로 설치하면 절대 안 됩니다 (극수 전체를 동시에 차단하는 차단기는 예외).',
      },
    ],
    formulaNotes: [
      {
        title: '저압 전로의 절연저항 기준 (KEC 132조 · 250-0.5 / 500-1.0 / 1000-1.0)',
        latex: '\\text{SELV·PELV(250V) } 0.5\\text{M}\\Omega \\; / \\; \\text{FELV 및 500V 이하(500V) } 1.0\\text{M}\\Omega \\; / \\; 500\\text{V 초과(1,000V) } 1.0\\text{M}\\Omega',
        plainFormula: '숫자 암기: 250 - 0.5  /  500 - 1.0  /  1000 - 1.0  (앞 = 직류 시험전압[V], 뒤 = 최소 절연저항[MΩ])',
        unitsAndSymbols:
          '• 신규 설비(2021.1.1 이후): SELV·PELV(DC 250V)→0.5MΩ, FELV 및 500V 이하(일반 220/380V, DC 500V)→1.0MΩ, 500V 초과(DC 1,000V)→1.0MΩ 이상!  |  • 1mA 예외: 정전이 어려워 측정 곤란 시 저항성분 누설전류 1mA 이하이면 적합 인정!  |  • 참고: 2020.12.31 이전 기존 설비는 경과조치로 과거 기준(0.1 / 0.2 / 0.3 / 0.4MΩ)이 적용될 수 있습니다.',
        condition: '저압 전로의 절연성능 확인 (KEC 132조)',
        commonMistake:
          '① 500V 초과 구간을 2.0MΩ으로 착각하지 마세요(시험전압만 1,000V이고 저항은 1.0MΩ 이상!).  ② 최신 시험(신규 설비 기준)에서 일반 220V/380V 회로는 반드시 "1.0MΩ 이상"을 고르세요!',
      },
    ],
    guidedExample: {
      problemTitle: '사용전압이 220V(대지전압 500V 이하 일반 회로)인 옥내 저압 전로의 KEC 기준 최소 절연저항 값은 몇 MΩ 이상이어야 하는가?',
      steps: [
        { stepNum: 1, stepLabel: '문제 이해', content: '최신 KEC 절연저항 기준 표에서 일반 220V/380V 회로(500V 이하)의 합격 기준치를 묻습니다.' },
        { stepNum: 2, stepLabel: '공식 선택', content: 'KEC 절연저항 3단계 암기표 (0.5MΩ / 1.0MΩ / 1.0MΩ)를 적용합니다.' },
        { stepNum: 3, stepLabel: '문자 정리', content: 'SELV·PELV 제외 500V 이하 전로는 직류 시험전압 500V를 인가하여 측정합니다.' },
        { stepNum: 4, stepLabel: '숫자 대입', content: '500V 이하 일반 전로 기준값 = 1.0' },
        { stepNum: 5, stepLabel: '계산', content: '1.0 이상 확인.' },
        { stepNum: 6, stepLabel: '단위 확인', content: '절연저항 단위는 메가옴(MΩ)이므로 정답은 1.0MΩ 이상입니다.' },
      ],
      finalAnswer: '1.0MΩ 이상',
    },
    checkQuestionIds: ['q-fac-9', 'q-fac-10', 'q-fac-11', 'q-fac-12'],
    examConnection: {
      frequency: '매회 출제',
      points: ['누전차단기(30mA, 0.03초, 적색·녹색 외에 시험버튼 확인), 중성선 퓨즈 금지, KEC 절연저항(0.5 / 1.0 / 1.0MΩ), KEC 접지방식(단독·공통·통합)은 초특급 빈출입니다!'],
    },
    nextLessonId: 'fac-4',
  },
  {
    id: 'fac-4',
    subjectId: 'facilities',
    chapterOrder: 4,
    chapterTitle: '4. 배전선로 및 인입 설비',
    title: '전봇대(지지물) 매설 깊이, 지선 안전율, 가공 인입선과 피뢰기',
    durationMinutes: 15,
    isPublished: true,
    kecVerified: true,
    lastUpdated: '2026-11-30',
    goals: [
      '전주(지지물) 땅속 묻는 깊이(전체 길이의 1/6 이상)와 지선 안전율(2.5 이상)을 암기합니다.',
      '피뢰기(LA)의 역할(이상전압 대지 방전 및 속류 차단)과 설치 장소를 익힙니다.',
    ],
    oneLinePlain: '전봇대가 넘어지지 않게 땅에 전체 길이의 1/6 이상 묻고 옆에서 지선(안전율 2.5)으로 당겨주며, 벼락이 치면 "피뢰기"가 번개 전기를 땅으로 빼냅니다!',
    analogyTitle: '텐트 폴대 박기(매설 깊이)와 당김줄(지선)',
    analogyBody:
      '캠핑 텐트 기둥이 바람에 쓰러지지 않으려면 땅에 깊이 박고(전주 길이의 1/6 이상) 반대쪽으로 튼튼한 와이어 줄(지선, 도로 횡단 시 높이 5m 이상)을 당겨 매야 합니다!',
    visualizer: 'pole-guywire-sag',
    diagramCaption: '전주 매설 깊이: 전장 15m 이하일 때 전체 길이의 1/6 이상!  |  지선 안전율: 2.5 이상 (최소 소선 3가닥 이상 연선)',
    coreConcepts: [
      {
        term: '지지물(전주) 근입(매설) 깊이',
        easyHint: '전체 길이의 1/6 이상 땅에 묻기!',
        definition: '설계하중 6.8kN 이하의 철근콘크리트주로서 전체 길이가 15m 이하인 경우 전주 전체 길이의 1/6 이상을 땅속에 묻어야 합니다 (예: 12m 전주 → 2m 이상).',
      },
      {
        term: '지선(Guy Wire) 시공 기준',
        easyHint: '안전율 2.5 이상 · 도로 횡단 높이 5m 이상',
        definition: '전주의 불평형 장력을 잡아주는 지선은 안전율 2.5 이상(허용인장하중 4.31kN 이상), 소선 지름 2.6mm 이상의 금속선을 3가닥 이상 꼬아 만들며, 도로를 가로지를 때는 지표상 5m 이상(교통 지장 없으면 4.5m) 높이를 유지합니다.',
      },
      {
        term: '피뢰기 (Lightning Arrester, LA)와 COS',
        easyHint: '피뢰기=낙뢰 이상전압 방전+속류 차단 / COS=변압기 과부하 차단',
        definition: '전봇대 위 변압기 근처에는 벼락(뇌전류)으로부터 기기를 지키는 "피뢰기(LA)"와 변압기 1차 측 고장·과전류를 끊어주는 "컷아웃 스위치(COS)"가 짝꿍으로 달려 있습니다.',
      },
    ],
    formulaNotes: [
      {
        title: '전선 이도(처짐, D) 공식 성질',
        latex: 'D = \\frac{W S^2}{8 T} \\text{ [m]}',
        plainFormula: '전선의 처짐(이도 D) = (전선 무게 W × 경간 S²) ÷ (8 × 수평장력 T)',
        unitsAndSymbols: '경간(전봇대 사이 거리 S)이 2배로 멀어지면 전선 처짐(이도 D)은 2² = 4배로 축 처집니다! 여름엔 전선이 늘어나 이도가 커지고, 겨울엔 팽팽해져 이도가 작아집니다.',
        condition: '가공 전선로 경간·장력·이도 계산',
        commonMistake: '이도 공식 분모 숫자는 "8T"입니다! 2T나 4T로 바꿔 출제하는 보기에 속지 마세요.',
      },
    ],
    guidedExample: {
      problemTitle: '전체 길이가 12m인 철근콘크리트 전주(설계하중 6.8kN 이하)를 건주할 때 땅속에 묻어야 하는 최소 깊이는 몇 m인가?',
      steps: [
        { stepNum: 1, stepLabel: '문제 이해', content: '전장 15m 이하인 전주의 최소 매설 깊이 기준(1/6 이상)을 적용하는 계산 문제입니다.' },
        { stepNum: 2, stepLabel: '공식 선택', content: '매설 깊이 = 전주 전체 길이 × (1 / 6)' },
        { stepNum: 3, stepLabel: '문자 정리', content: '전체 길이 자리에 12m를 넣습니다.' },
        { stepNum: 4, stepLabel: '숫자 대입', content: '깊이 = 12 ÷ 6' },
        { stepNum: 5, stepLabel: '계산', content: '깊이 = 2' },
        { stepNum: 6, stepLabel: '단위 확인', content: '길이 단위 미터(m)를 붙여 정답은 2.0m 이상입니다.' },
      ],
      finalAnswer: '2.0m 이상',
    },
    checkQuestionIds: ['q-fac-13', 'q-fac-14', 'q-fac-15', 'q-fac-16'],
    examConnection: {
      frequency: '매회 출제',
      points: ['전주 매설 깊이(1/6), 지선 안전율(2.5)·도로횡단(5m), 이도 공식(WS²/8T), 피뢰기 4대 설치장소(발·변전소 인입·인출구 등)는 고득점 보장 암기 포인트입니다!'],
    },
    nextLessonId: 'fac-5',
  },
  {
    id: 'fac-5',
    subjectId: 'facilities',
    chapterOrder: 5,
    chapterTitle: '5. 특수장소 및 전기응용 설비',
    title: '방폭 구조(폭연성 분진·가연성 가스), 지중전선로 매설 깊이, 조명 설비',
    durationMinutes: 16,
    isPublished: true,
    kecVerified: true,
    lastUpdated: '2026-11-30',
    goals: [
      '지중전선로 직접매설식 깊이(차량 통과 1.0m 이상, 기타 0.6m 이상 - KEC)를 정확히 외웁니다.',
      '위험물(가스·분진) 장소 배선 공사와 피뢰시스템 보호등급(1~4등급)을 정리합니다.',
    ],
    oneLinePlain: '땅속 케이블은 차가 다니는 곳엔 깊게(1.0m), 안 다니는 곳엔 0.6m 이상 묻고, 폭발 위험이 있는 곳에는 두꺼운 금속관·케이블 공사로 불꽃을 원천 차단합니다!',
    analogyTitle: '무거운 트럭이 지나가는 땅은 더 깊게 묻어야 안전하다!',
    analogyBody:
      '인도나 화단처럼 무거운 차가 지나가지 않는 땅은 0.6m(60cm)만 묻어도 안전하지만, 트럭이 쌩쌩 달리는 차도 아래는 압력을 받으므로 KEC 기준 1.0m 이상 깊숙이 묻어야 케이블이 눌리지 않습니다!',
    visualizer: 'underground-depth',
    diagramCaption: '[KEC 지중전선 직접매설 깊이] 차량·중량물 압력 우려 장소: 1.0m 이상 (구 1.2m에서 개정!)  |  기타 일반 장소: 0.6m 이상',
    coreConcepts: [
      {
        term: '지중전선로 3대 시설 방식 & KEC 매설 깊이',
        easyHint: '직접매설식 · 관로식 · 암거식  |  깊이 1.0m / 0.6m',
        definition: '지중전선로는 직접매설식, 관로식, 암거식 3가지로 시공합니다. 최신 KEC 직접매설식 깊이는 중량물 압력 우려 장소 1.0m 이상(과거 1.2m에서 개정됨!), 기타 장소 0.6m 이상입니다.',
      },
      {
        term: '위험물(폭연성 분진·가연성 가스) 장소 배선',
        easyHint: '튼튼한 금속관 공사 또는 케이블 공사만 허용!',
        definition: '밀가루·석탄 가루 같은 폭연성 분진이나 시너·휘발유 같은 가연성 가스가 있는 위험 장소에서는 불꽃 보호가 취약한 합성수지관(일반)이나 애자공사를 쓸 수 없고 금속관 또는 보호된 케이블 공사를 사용합니다.',
      },
      {
        term: '조명 용어 (광속 lm · 조도 lx · 광도 cd)',
        easyHint: '광속=루멘[lm], 밝기(조도)=럭스[lx = lm/m²]',
        definition: '광원에서 나오는 전체 빛의 다발은 광속[lm, 루멘], 책상 면 1m²당 비치는 밝기는 조도[lx, 럭스]이며, 조도는 광원으로부터의 거리 제곱에 반비례합니다!',
      },
    ],
    formulaNotes: [
      {
        title: 'KEC 피뢰시스템 등급 & 조도 거리 반비례 공식',
        latex: 'E = \\frac{I}{r^2} \\text{ [lx]} \\quad / \\quad \\text{피뢰시스템 보호등급: I · II · III · IV 등급}',
        plainFormula: '조도 E = 광도(I) ÷ 거리(r)²  |  화약류·위험물 제조소 피뢰등급 = 가장 엄격한 "I 등급(회전구체 반경 20m)" 적용!',
        unitsAndSymbols: '수영장·욕실 등 물기 있는 특수장소는 안전초저전압(SELV) 방식이나 정격감도전류 15mA~30mA 이하 고감도 누전차단기로 특별 보호합니다.',
        condition: '특수장소 시설 및 조명 기초 계산',
        commonMistake: '지중전선 직접매설 중량물 깊이가 과거 1.2m에서 최신 KEC "1.0m 이상"으로 바뀐 점은 최신 CBT 수험생만 아는 알짜 포인트입니다!',
      },
    ],
    guidedExample: {
      problemTitle: '광도 I = 200cd(칸델라)인 전구로부터 수직 아래로 2m 떨어진 책상 면의 조도 E는 몇 lx(럭스)인가?',
      steps: [
        { stepNum: 1, stepLabel: '문제 이해', content: '광도 I = 200cd와 거리 r = 2m가 주어졌을 때 바닥 밝기(조도 E)를 구합니다.' },
        { stepNum: 2, stepLabel: '공식 선택', content: '거리 제곱 반비례 법칙 E = I ÷ r² 을 선택합니다.' },
        { stepNum: 3, stepLabel: '문자 정리', content: '분모 r² 자리에 2² = 4 를 넣습니다.' },
        { stepNum: 4, stepLabel: '숫자 대입', content: 'E = 200 ÷ (2 × 2) = 200 ÷ 4' },
        { stepNum: 5, stepLabel: '계산', content: 'E = 50' },
        { stepNum: 6, stepLabel: '단위 확인', content: '조도의 단위는 럭스(lx)이므로 정답은 50lx입니다.' },
      ],
      finalAnswer: '50lx',
    },
    checkQuestionIds: ['q-fac-17', 'q-fac-18', 'q-fac-19', 'q-fac-20'],
    examConnection: {
      frequency: '매회 출제',
      points: ['전 과정 33개 단원 완주를 진심으로 축하드립니다! 이제 [공식 사전]으로 암기를 점검하고 [실전 CBT]에서 70점 이상에 도전해 보세요!'],
    },
  },
];

export const ALL_LESSONS: Lesson[] = []; // index.ts에서 선행+정규 통합 export
