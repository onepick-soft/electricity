import { ExamStandardConfig, Subject } from '../types';

export const SUBJECTS: Subject[] = [
  {
    id: 'math-basics',
    name: '기초 수학',
    shortName: '기초 수학',
    category: 'prerequisite',
    routePath: '/start/math-basics',
    displayOrder: 1,
    summary: '분수 계산, 비례식, 단위 변환(mA·kΩ·kW), 문자식 대입까지 전기 계산에 꼭 필요한 수학만 골라 쉽게 익힙니다.',
    targetAudienceNote: '선행 필수 1단계 · 수포자 맞춤',
    badgeText: 'STEP 01 · 선행 과정',
  },
  {
    id: 'electricity-basics',
    name: '전기 기초',
    shortName: '전기 기초',
    category: 'prerequisite',
    routePath: '/start/electricity-basics',
    displayOrder: 2,
    summary: '전압·전류·저항을 물의 흐름 비유와 회로 그림으로 먼저 이해하고, 옴의 법칙과 전력 개념을 자연스럽게 연결합니다.',
    targetAudienceNote: '선행 필수 2단계 · 노베이스 출발점',
    badgeText: 'STEP 02 · 선행 과정',
  },
  {
    id: 'theory',
    name: '전기이론',
    shortName: '전기이론',
    category: 'regular',
    routePath: '/study/theory',
    displayOrder: 3,
    summary: '직류회로, 정전기·콘덴서, 자기학, 전자유도, 단상 및 3상 교류회로까지 계산과 원리를 단계별로 정복합니다.',
    targetAudienceNote: '정규 1과목 · 20문항 출제 영역',
    badgeText: '과목 1 · 전기이론',
  },
  {
    id: 'machinery',
    name: '전기기기',
    shortName: '전기기기',
    category: 'regular',
    routePath: '/study/machinery',
    displayOrder: 4,
    summary: '직류기, 동기기, 변압기, 유도전동기, 정류·제어기기의 내부 구조와 회전·변압 원리를 그림 중심으로 학습합니다.',
    targetAudienceNote: '정규 2과목 · 20문항 출제 영역',
    badgeText: '과목 2 · 전기기기',
  },
  {
    id: 'facilities',
    name: '전기설비',
    shortName: '전기설비',
    category: 'regular',
    routePath: '/study/facilities',
    displayOrder: 5,
    summary: '배선재료·공구, 옥내배선, 접지·누전차단기 보호안전, 배전선로 및 최신 한국전기설비규정(KEC) 핵심 수치를 암기합니다.',
    targetAudienceNote: '정규 3과목 · 최신 KEC 반영',
    badgeText: '과목 3 · 전기설비(KEC)',
  },
];

export const DEFAULT_EXAM_STANDARD: ExamStandardConfig = {
  examName: '국가기술자격 전기기능사 필기 (CBT)',
  questionCount: 60,
  durationMinutes: 60,
  passingScore: 60,
  recommendedTargetScore: 70,
  hasSubjectCutoff: false,
  standardVersion: '2026 Q-Net 공개 출제기준 연동 (v2.4)',
  kecVersion: '한국전기설비규정(KEC) 최신 개정 기준 반영',
  lastVerifiedDate: '2026-11-30',
  noticeBanner:
    '시험 세부 기준·일정은 한국산업인력공단 Q-Net 최신 시행계획 공고를 기준으로 운영되며, 전기설비 수치는 최신 KEC 기준(저압 AC 1,000V / DC 1,500V 이하 등)으로 검수되었습니다.',
  nextExamScheduleNote: '상시·정기 CBT 시행 중 · 모의고사 반복 70점 이상 달성 후 접수 권장',
};

export interface RoadmapPlan {
  id: '4week' | '6week' | '8week';
  label: string;
  targetLearner: string;
  dailyTime: string;
  weeks: {
    period: string;
    title: string;
    goal: string;
    dailySplit: string;
    linkedRoute: string;
  }[];
}

export const ROADMAP_PLANS: RoadmapPlan[] = [
  {
    id: '4week',
    label: '표준 4주 완성 과정',
    targetLearner: '하루 2시간 이상 집중 가능한 학습자 · 기초 산술이 익숙한 분',
    dailyTime: '일일 약 2시간 (개념 50분 + 예제·문제 40분 + 복습 30분)',
    weeks: [
      {
        period: '1주 차',
        title: '기초 수학 + 전기 기초',
        goal: '기본 단위(m, k, M)와 전압·전류·저항, 옴의 법칙 완벽 이해',
        dailySplit: '개념 50분 + 예제 40분 + 복습 30분',
        linkedRoute: '/start/math-basics',
      },
      {
        period: '2주 차',
        title: '전기이론 + 전기기기 기초',
        goal: '직류·교류 핵심 공식과 변압기·전동기 구조 원리 이해',
        dailySplit: '강의 60분 + 문제 40분 + 복습 20분',
        linkedRoute: '/study/theory',
      },
      {
        period: '3주 차',
        title: '전기설비(KEC) + 과목별 문제',
        goal: '고득점 암기 영역 확보 및 단원별 문제은행 적응',
        dailySplit: '개념 40분 + 암기 30분 + 문제 50분',
        linkedRoute: '/study/facilities',
      },
      {
        period: '4주 차',
        title: '기출 유형·실전 CBT·오답 복습',
        goal: '60분 실전 시간 배분 훈련 및 모의고사 70점+ 안정권 확보',
        dailySplit: 'CBT 60분 + 오답 40분 + 공식 카드 20분',
        linkedRoute: '/cbt',
      },
    ],
  },
  {
    id: '6week',
    label: '여유 6주 노베이스 과정',
    targetLearner: '분수·방정식이 낯선 완전 비전공자 · 직장인 병행 학습자',
    dailyTime: '일일 약 1시간 30분 ~ 2시간',
    weeks: [
      {
        period: '1주 차',
        title: '기초 수학 8단원 집중 완성',
        goal: '분수 계산, 비례식, 단위 변환, 이항 정리를 손으로 직접 풀기',
        dailySplit: '기초 개념 40분 + 손계산 연습 40분 + 확인문제 20분',
        linkedRoute: '/start/math-basics',
      },
      {
        period: '2주 차',
        title: '전기 기초 8단원 + 그림 시뮬레이션',
        goal: '물 흐름 비유로 회로 감각 익히기, 직·병렬과 옴의 법칙 체화',
        dailySplit: '시각화 실습 40분 + 개념 40분 + 예제 30분',
        linkedRoute: '/start/electricity-basics',
      },
      {
        period: '3주 차',
        title: '정규 1과목: 전기이론 완주',
        goal: '직류·정전기·자기·교류·3상 핵심 공식 6단계 풀이 연습',
        dailySplit: '강의 50분 + 공식 사전 30분 + 단원 문제 30분',
        linkedRoute: '/study/theory',
      },
      {
        period: '4주 차',
        title: '정규 2과목: 전기기기 완주',
        goal: '발전기·변압기·유도전동기 원리 비교 및 권수비·슬립 계산',
        dailySplit: '강의 50분 + 도해 복습 30분 + 단원 문제 30분',
        linkedRoute: '/study/machinery',
      },
      {
        period: '5주 차',
        title: '정규 3과목: 전기설비(KEC) 완주',
        goal: '배선·공구·접지·차단기 및 최신 KEC 규정 암기 카드 마스터',
        dailySplit: '개념 40분 + 암기 카드 40분 + 설비 문제 30분',
        linkedRoute: '/study/facilities',
      },
      {
        period: '6주 차',
        title: '실전 CBT 5회독 + 취약 단원 집중 보완',
        goal: '틀린 문제 재도전으로 오답 제로화, 안정적 70점 이상 달성',
        dailySplit: '실전 CBT 60분 + 오답노트 재풀이 40분',
        linkedRoute: '/cbt',
      },
    ],
  },
  {
    id: '8week',
    label: '든든 8주 성인 학습자 과정',
    targetLearner: '오랜만에 공부를 다시 시작하는 성인 도전자 · 주말 복습형',
    dailyTime: '평일 1시간 + 주말 복습 2시간',
    weeks: [
      {
        period: '1~2주 차',
        title: '기초 수학 & 전기 기초 천천히 다지기',
        goal: '용어 두려움 없애기, 하루 1개 단원씩 완벽히 내 것으로 만들기',
        dailySplit: '쉬운 설명 읽기 30분 + 예제 따라 쓰기 30분',
        linkedRoute: '/start/math-basics',
      },
      {
        period: '3~4주 차',
        title: '전기이론 핵심 단원 정복',
        goal: '복잡한 유도는 건너뛰고 시험에 나오는 대표 공식 위주로 숙달',
        dailySplit: '강의 35분 + 공식 카드 15분 + 확인문제 20분',
        linkedRoute: '/study/theory',
      },
      {
        period: '5~6주 차',
        title: '전기기기 & 전기설비 빈출 포인트 공략',
        goal: '계산 부담이 적은 암기 효자 단원에서 확실한 점수 기반 확보',
        dailySplit: '강의 35분 + 핵심 비교표 15분 + 문제은행 25분',
        linkedRoute: '/study/machinery',
      },
      {
        period: '7~8주 차',
        title: '실전 CBT 적응 및 오답노트 회독',
        goal: '컴퓨터 화면 시험(CBT) 조작 익숙해지기 및 70점 목표 달성',
        dailySplit: '모의시험 풀이 + 오답 강의 다시 보기',
        linkedRoute: '/wrong-notes',
      },
    ],
  },
];

export const DIAGNOSTIC_QUESTIONS = [
  {
    id: 'diag-1',
    question: '분수 계산 1/2 + 1/3 을 통분해서 계산하는 방법이 바로 떠오르시나요?',
    options: [
      { label: '네, 5/6 인 것을 바로 계산할 수 있어요', score: 2 },
      { label: '조금 헷갈려서 한 번 복습하면 좋겠어요', score: 1 },
      { label: '통분이 기억나지 않아요 (기초부터 배울래요)', score: 0 },
    ],
  },
  {
    id: 'diag-2',
    question: '전류 500mA(밀리암페어)가 몇 A(암페어)인지 단위 변환이 익숙하신가요?',
    options: [
      { label: '네, 0.5A 입니다', score: 2 },
      { label: '1000으로 나누는지 곱하는지 가끔 헷갈려요', score: 1 },
      { label: 'mA, kΩ 같은 영어 단위가 처음이에요', score: 0 },
    ],
  },
  {
    id: 'diag-3',
    question: '하루에 전기기능사 필기 공부에 투자할 수 있는 평균 시간은 어느 정도인가요?',
    options: [
      { label: '하루 2시간 이상 꾸준히 가능해요', score: 2 },
      { label: '하루 1시간 30분 정도 가능해요', score: 1 },
      { label: '퇴근·일과 후 하루 1시간 내외로 천천히 하고 싶어요', score: 0 },
    ],
  },
];

export const LAUNCH_CHECKLIST_DEFAULT = [
  { id: 'chk-1', label: 'Q-Net 최신 시험 정보와 출제기준 확인', checked: true },
  { id: 'chk-2', label: '전체 사이트맵(13개 경로) 및 학습 경로 확정', checked: true },
  { id: 'chk-3', label: '기초 수학(8단원) 콘텐츠 작성 및 검수', checked: true },
  { id: 'chk-4', label: '전기 기초(8단원) 콘텐츠 작성 및 검수', checked: true },
  { id: 'chk-5', label: '3과목(이론·기기·설비) 단원별 콘텐츠 목록 확정', checked: true },
  { id: 'chk-6', label: '공식 사전의 기호·단위·적용 조건 검수', checked: true },
  { id: 'chk-7', label: '문제은행의 출처·저작권 상태 확인 (자체 제작 검수)', checked: true },
  { id: 'chk-8', label: '정답·해설 2단계 오류 검수 완료', checked: true },
  { id: 'chk-9', label: '학습 진도 저장 및 최근 강의 이어보기 테스트', checked: true },
  { id: 'chk-10', label: '모바일·태블릿·PC 반응형 터치 영역 확보', checked: true },
  { id: 'chk-11', label: '실전 CBT 60문항 시간·답안·채점 로직 테스트', checked: true },
  { id: 'chk-12', label: '개인정보 최소 수집 및 서비스 이용 안내 반영', checked: true },
];
