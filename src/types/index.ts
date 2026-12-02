// 기획서 9장 데이터 구조 제안(User, Subject, Chapter, Lesson, Formula, Question, UserProgress, QuestionAttempt, WrongAnswer, MockExam, ExamResult, Bookmark) 및 1·5·7·10·15장 반영

export type TrackCategory = 'prerequisite' | 'regular';

export type SubjectSlug =
  | 'math-basics'
  | 'electricity-basics'
  | 'theory'
  | 'machinery'
  | 'facilities';

export interface Subject {
  id: SubjectSlug;
  name: string;
  shortName: string;
  category: TrackCategory;
  routePath: string;
  displayOrder: number;
  summary: string;
  targetAudienceNote: string;
  badgeText: string;
}

export interface StepCalculation {
  problemTitle: string;
  visualAid?: 'three-way-switch';
  steps: {
    stepNum: number;
    stepLabel: string; // 1. 문제 이해, 2. 공식 선택, 3. 문자 정리, 4. 숫자 대입, 5. 계산, 6. 단위 확인
    content: string;
    highlight?: string;
  }[];
  finalAnswer: string;
}

export type VisualizerType =
  | 'water-ohm'
  | 'magic-triangle'
  | 'right-triangle'
  | 'series-parallel'
  | 'unit-converter'
  | 'ac-wave'
  | 'three-phase'
  | 'transformer'
  | 'induction-motor'
  | 'earth-leakage'
  | 'kec-wire-colors'
  | 'kec-voltage-conduit'
  | 'pole-guywire-sag'
  | 'underground-depth'
  | 'electron-vs-current'
  | 'none';

// 기획서 5장: 9단계 강의·학습 콘텐츠 템플릿 완벽 준수
export interface Lesson {
  id: string;
  subjectId: SubjectSlug;
  chapterOrder: number;
  chapterTitle: string;
  title: string;
  durationMinutes: number;
  isPublished: boolean;
  kecVerified?: boolean;
  lastUpdated: string;
  // 1. 오늘 배울 내용 (2~3개)
  goals: string[];
  // 2. 한 문장 설명 (어려운 용어를 일상적인 말로 먼저 설명)
  oneLinePlain: string;
  // 3. 그림·비유 설명 + 인터랙티브 시각화 타입 + 참고 원리 도해 이미지
  analogyTitle: string;
  analogyBody: string;
  visualizer: VisualizerType;
  diagramCaption: string;
  referenceImages?: {
    src: string;
    title: string;
    caption: string;
    source?: string;
  }[];
  // 4. 핵심 개념 (정확한 전공 용어와 쉬운 옆 설명 병행)
  coreConcepts: {
    term: string;
    easyHint: string;
    definition: string;
    image?: {
      src: string;
      alt: string;
    };
  }[];
  // 5. 공식·암기 사항 (기호, 단위, 적용 조건, 자주 하는 실수)
  formulaNotes: {
    title: string;
    latex?: string;
    plainFormula: string;
    unitsAndSymbols: string;
    condition: string;
    commonMistake: string;
    triangle?: {
      top: { symbol: string; label: string; unit: string };
      bottomLeft: { symbol: string; label: string; unit: string };
      bottomRight: { symbol: string; label: string; unit: string };
    };
  }[];
  // 6. 따라 하기 예제 (6단계 풀이 과정)
  guidedExample: StepCalculation;
  // 7. 확인 문제 ID 목록 (문제은행 연동)
  checkQuestionIds: string[];
  // 8. 시험 연결 (관련 기출 유형과 자주 출제되는 포인트)
  examConnection: {
    frequency: '매회 출제' | '빈출 핵심' | '기초 필수';
    points: string[];
  };
  // 9. 다음 학습 추천 ID
  nextLessonId?: string;
}

// 기획서 6-3장 & 9장: 공식 사전 엔티티
export interface FormulaVariable {
  symbol: string;
  meaning: string;
  unit: string;
  unitRead: string;
}

export interface Formula {
  id: string;
  subjectId: SubjectSlug;
  lessonId: string;
  name: string;
  plainExpression: string;
  latex: string;
  variables: FormulaVariable[];
  condition: string;
  commonMistake: string;
  basicExample: StepCalculation;
  appliedTip: string;
  flashcardQuestion: string;
  flashcardAnswer: string;
  calculatorType?: 'ohm' | 'power' | 'resistance-parallel' | 'transformer-ratio' | 'sync-speed' | 'coulomb';
}

// 기획서 6-4장, 9장, 15장: 문제은행 엔티티
export type Difficulty = '기초' | '표준' | '실전';
export type ReviewStatus = '2단계 기술검수 완료' | '1단계 작성자 검토' | '검수 대기';

export interface Question {
  id: string;
  subjectId: SubjectSlug;
  lessonId: string;
  formulaId?: string;
  chapterTitle: string;
  difficulty: Difficulty;
  question: string;
  choices: [string, string, string, string];
  answerIndex: 0 | 1 | 2 | 3; // 0-based
  explanationSummary: string;
  calculationSteps?: {
    stepLabel: string;
    detail: string;
  }[];
  sourceTag: string; // 예: '자체 제작 (출제기준 반영)', '기출 변형 유형 (2025 출제경향)'
  yearTag: string;
  copyrightCleared: boolean;
  reviewStatus: ReviewStatus;
  isPublished: boolean;
}

// 기획서 9장 학습자 이력 엔티티
export interface UserProgress {
  lessonId: string;
  status: 'in_progress' | 'completed';
  confidence?: '충분히 이해함' | '한 번 더 복습 필요';
  completedAt: string;
}

export interface QuestionAttempt {
  id: string;
  questionId: string;
  selectedAnswer: number;
  isCorrect: boolean;
  attemptedAt: string;
  mode: 'lesson' | 'quiz' | 'cbt' | 'retry';
}

export interface WrongAnswer {
  questionId: string;
  wrongCount: number;
  lastWrongAt: string;
  resolved: boolean;
}

export interface BookmarkItem {
  id: string;
  targetType: 'lesson' | 'formula' | 'question';
  targetId: string;
  note?: string;
  createdAt: string;
}

export interface ExamResult {
  id: string;
  examTitle: string;
  totalQuestions: number;
  correctCount: number;
  score: number;
  elapsedSeconds: number;
  durationMinutes: number;
  subjectBreakdown: Record<string, { correct: number; total: number }>;
  wrongQuestionIds: string[];
  answers: Record<string, number>;
  createdAt: string;
}

// 기획서 1장 & 10장: 관리자에서 수정 가능한 Q-Net 시험 기준 & 공지 데이터
export interface ExamStandardConfig {
  examName: string;
  questionCount: number;
  durationMinutes: number;
  passingScore: number;
  recommendedTargetScore: number;
  hasSubjectCutoff: boolean;
  standardVersion: string;
  kecVersion: string;
  lastVerifiedDate: string;
  noticeBanner: string;
  nextExamScheduleNote: string;
}

export interface ErrorReport {
  id: string;
  targetTitle: string;
  reporterNote: string;
  status: '접수됨' | '검토완료·반영';
  createdAt: string;
}
