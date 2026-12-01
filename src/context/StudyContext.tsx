import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import {
  BookmarkItem,
  ErrorReport,
  ExamResult,
  ExamStandardConfig,
  Formula,
  Lesson,
  Question,
  QuestionAttempt,
  UserProgress,
  WrongAnswer,
} from '../types';
import {
  DEFAULT_EXAM_STANDARD,
  INITIAL_FORMULAS,
  INITIAL_LESSONS,
  INITIAL_QUESTIONS,
  LAUNCH_CHECKLIST_DEFAULT,
} from '../data';

interface PersistedState {
  nickname: string;
  selectedPlanId: '4week' | '6week' | '8week';
  dailyGoalMinutes: number;
  todayStudiedMinutes: number;
  lastLessonId: string;
  progress: Record<string, UserProgress>;
  attempts: QuestionAttempt[];
  wrongAnswers: Record<string, WrongAnswer>;
  bookmarks: BookmarkItem[];
  masteredFormulaIds: string[];
  examResults: ExamResult[];
  examStandard: ExamStandardConfig;
  lessons: Lesson[];
  formulas: Formula[];
  questions: Question[];
  errorReports: ErrorReport[];
  checklist: { id: string; label: string; checked: boolean }[];
}

const STORAGE_KEY = 'electrician_pass_lab_state_v1';

const createInitialState = (): PersistedState => ({
  nickname: '합격도전자',
  selectedPlanId: '4week',
  dailyGoalMinutes: 120,
  todayStudiedMinutes: 35,
  lastLessonId: 'math-1',
  progress: {},
  attempts: [],
  wrongAnswers: {},
  bookmarks: [],
  masteredFormulaIds: [],
  examResults: [],
  examStandard: DEFAULT_EXAM_STANDARD,
  lessons: INITIAL_LESSONS,
  formulas: INITIAL_FORMULAS,
  questions: INITIAL_QUESTIONS,
  errorReports: [
    {
      id: 'err-sample-1',
      targetTitle: '전기설비 2단원 - KEC 저압 기준 안내',
      reporterNote: '구 규정(600V)과 헷갈리는 학습자를 위해 비교 문구 강조 요청',
      status: '검토완료·반영',
      createdAt: '2026-11-28',
    },
  ],
  checklist: LAUNCH_CHECKLIST_DEFAULT,
});

interface CloudSyncPayload {
  nickname: string;
  selectedPlanId: '4week' | '6week' | '8week';
  dailyGoalMinutes: number;
  todayStudiedMinutes: number;
  lastLessonId: string;
  progress: Record<string, UserProgress>;
  attempts: QuestionAttempt[];
  wrongAnswers: Record<string, WrongAnswer>;
  bookmarks: BookmarkItem[];
  masteredFormulaIds: string[];
  examResults: ExamResult[];
}

const extractSyncPayload = (s: PersistedState): CloudSyncPayload => ({
  nickname: s.nickname,
  selectedPlanId: s.selectedPlanId,
  dailyGoalMinutes: s.dailyGoalMinutes,
  todayStudiedMinutes: s.todayStudiedMinutes,
  lastLessonId: s.lastLessonId,
  progress: s.progress,
  attempts: s.attempts,
  wrongAnswers: s.wrongAnswers,
  bookmarks: s.bookmarks,
  masteredFormulaIds: s.masteredFormulaIds,
  examResults: s.examResults,
});

interface StudyContextValue extends PersistedState {
  publishedLessons: Lesson[];
  publishedQuestions: Question[];
  isCloudEnabled: boolean;
  authUserEmail: string | null;
  syncStatus: 'local' | 'syncing' | 'synced' | 'error';
  lastSyncedAt: string | null;
  syncError: string | null;
  signInWithEmail: (email: string, password: string) => Promise<{ error?: string; message?: string }>;
  signUpWithEmail: (email: string, password: string) => Promise<{ error?: string; message?: string }>;
  signInWithGoogle: () => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
  syncNow: () => Promise<void>;
  setNickname: (name: string) => void;
  setSelectedPlanId: (planId: '4week' | '6week' | '8week') => void;
  addStudyMinutes: (mins: number) => void;
  setLastLessonId: (lessonId: string) => void;
  completeLesson: (lessonId: string, confidence: '충분히 이해함' | '한 번 더 복습 필요') => void;
  recordQuestionAttempt: (
    questionId: string,
    selectedAnswer: number,
    mode: QuestionAttempt['mode']
  ) => boolean;
  toggleWrongResolved: (questionId: string) => void;
  toggleBookmark: (targetType: BookmarkItem['targetType'], targetId: string) => void;
  updateBookmarkNote: (bookmarkId: string, note: string) => void;
  clearBookmarksByType: (targetType?: BookmarkItem['targetType']) => void;
  isBookmarked: (targetType: BookmarkItem['targetType'], targetId: string) => boolean;
  toggleFormulaMastered: (formulaId: string) => void;
  saveExamResult: (result: Omit<ExamResult, 'id' | 'createdAt'>) => ExamResult;
  updateExamStandard: (next: ExamStandardConfig) => void;
  toggleLessonPublished: (lessonId: string) => void;
  addCustomQuestion: (q: Omit<Question, 'id'>) => void;
  toggleQuestionPublished: (questionId: string) => void;
  addCustomFormula: (f: Omit<Formula, 'id'>) => void;
  submitErrorReport: (targetTitle: string, reporterNote: string) => void;
  toggleErrorReportStatus: (id: string) => void;
  toggleChecklistItem: (id: string) => void;
  loadDemoProgressData: () => void;
  resetLearnerProgress: () => void;
}

const StudyContext = createContext<StudyContextValue | null>(null);

export const StudyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PersistedState>;
        // 코드에 업데이트된 최신 강의·공식·문제 본문을 항상 반영하되, 관리자의 공개여부 및 커스텀 등록 문항은 유지
        const savedLessonPub = new Map(
          (parsed.lessons ?? []).map((l) => [l.id, l.isPublished])
        );
        const mergedLessons = INITIAL_LESSONS.map((l) => ({
          ...l,
          isPublished: savedLessonPub.has(l.id) ? savedLessonPub.get(l.id)! : l.isPublished,
        }));

        const customFormulas = (parsed.formulas ?? []).filter((f) => f.id.startsWith('f-custom-'));
        const mergedFormulas = [...customFormulas, ...INITIAL_FORMULAS];

        const savedQPub = new Map(
          (parsed.questions ?? []).map((q) => [q.id, q.isPublished])
        );
        const customQuestions = (parsed.questions ?? []).filter((q) =>
          q.id.startsWith('q-custom-')
        );
        const mergedQuestions = [
          ...customQuestions,
          ...INITIAL_QUESTIONS.map((q) => ({
            ...q,
            isPublished: savedQPub.has(q.id) ? savedQPub.get(q.id)! : q.isPublished,
          })),
        ];

        return {
          ...createInitialState(),
          ...parsed,
          lessons: mergedLessons,
          formulas: mergedFormulas,
          questions: mergedQuestions,
        };
      }
    } catch {
      // ignore corrupted storage
    }
    return createInitialState();
  });

  const [authUser, setAuthUser] = useState<User | null>(null);
  const [syncStatus, setSyncStatus] = useState<'local' | 'syncing' | 'synced' | 'error'>('local');
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);
  const [syncError, setSyncError] = useState<string | null>(null);
  const isHydratingFromCloud = useRef(false);
  const stateRef = useRef(state);
  stateRef.current = state;

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state]);

  const pushStateToCloud = useCallback(async (userId: string, payload: CloudSyncPayload) => {
    if (!supabase) return;
    setSyncStatus('syncing');
    setSyncError(null);
    const now = new Date().toISOString();
    const { error } = await supabase.from('user_study_states').upsert(
      {
        user_id: userId,
        state_json: payload,
        updated_at: now,
      },
      { onConflict: 'user_id' }
    );
    if (error) {
      setSyncStatus('error');
      setSyncError(error.message);
    } else {
      setSyncStatus('synced');
      setLastSyncedAt(now);
    }
  }, []);

  const hydrateFromCloud = useCallback(
    async (user: User) => {
      if (!supabase) return;
      setSyncStatus('syncing');
      setSyncError(null);
      const { data, error } = await supabase
        .from('user_study_states')
        .select('state_json, updated_at')
        .eq('user_id', user.id)
        .maybeSingle();

      if (error) {
        setSyncStatus('error');
        setSyncError(error.message);
        return;
      }

      if (data && data.state_json && Object.keys(data.state_json).length > 0) {
        isHydratingFromCloud.current = true;
        const cloud = data.state_json as Partial<CloudSyncPayload>;
        setState((prev) => ({
          ...prev,
          ...cloud,
        }));
        setLastSyncedAt(data.updated_at ?? new Date().toISOString());
        setSyncStatus('synced');
        setTimeout(() => {
          isHydratingFromCloud.current = false;
        }, 300);
      } else {
        // 클라우드에 첫 저장: 현재 로컬 학습 상태를 초기 업로드
        await pushStateToCloud(user.id, extractSyncPayload(stateRef.current));
      }
    },
    [pushStateToCloud]
  );

  // Supabase 세션 감시
  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      const user = data.session?.user ?? null;
      setAuthUser(user);
      if (user) {
        void hydrateFromCloud(user);
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      const user = session?.user ?? null;
      setAuthUser(user);
      if (user) {
        void hydrateFromCloud(user);
      } else {
        setSyncStatus('local');
        setLastSyncedAt(null);
        setSyncError(null);
      }
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, [hydrateFromCloud]);

  // 로그인 상태에서 학습 진도 변경 시 1.2초 디바운스 자동 클라우드 저장
  const syncSignature = useMemo(() => JSON.stringify(extractSyncPayload(state)), [state]);
  useEffect(() => {
    if (!supabase || !authUser || isHydratingFromCloud.current) return;
    const timer = setTimeout(() => {
      void pushStateToCloud(authUser.id, extractSyncPayload(stateRef.current));
    }, 1200);
    return () => clearTimeout(timer);
  }, [syncSignature, authUser, pushStateToCloud]);

  const signInWithEmail = async (email: string, password: string) => {
    if (!supabase) return { error: 'Supabase가 아직 설정되지 않았습니다.' };
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { error: error.message };
    return { message: '로그인 완료! 클라우드 학습 기록을 불러옵니다.' };
  };

  const signUpWithEmail = async (email: string, password: string) => {
    if (!supabase) return { error: 'Supabase가 아직 설정되지 않았습니다.' };
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: window.location.origin + window.location.pathname,
      },
    });
    if (error) return { error: error.message };
    if (data.session) {
      return { message: '회원가입 및 자동 로그인이 완료되었습니다!' };
    }
    return { message: '가입 확인 이메일을 보냈습니다. 메일 인증 후 로그인해 주세요.' };
  };

  const signInWithGoogle = async () => {
    if (!supabase) return { error: 'Supabase가 아직 설정되지 않았습니다.' };
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin + window.location.pathname,
      },
    });
    if (error) {
      if (error.message.toLowerCase().includes('provider is not enabled')) {
        return {
          error:
            'Supabase 대시보드(Authentication → Providers → Google)에서 Google 로그인을 활성화해야 사용할 수 있습니다. 현재는 이메일 로그인을 이용해 주세요.',
        };
      }
      return { error: error.message };
    }
    return {};
  };

  const signOut = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
  };

  const syncNow = async () => {
    if (!authUser) return;
    await pushStateToCloud(authUser.id, extractSyncPayload(stateRef.current));
  };

  const publishedLessons = useMemo(
    () => state.lessons.filter((l) => l.isPublished),
    [state.lessons]
  );

  const publishedQuestions = useMemo(
    () => state.questions.filter((q) => q.isPublished),
    [state.questions]
  );

  const setNickname = (nickname: string) => setState((s) => ({ ...s, nickname }));
  const setSelectedPlanId = (selectedPlanId: '4week' | '6week' | '8week') =>
    setState((s) => ({ ...s, selectedPlanId }));

  const addStudyMinutes = (mins: number) =>
    setState((s) => ({ ...s, todayStudiedMinutes: Math.max(0, s.todayStudiedMinutes + mins) }));

  const setLastLessonId = (lastLessonId: string) =>
    setState((s) => ({ ...s, lastLessonId }));

  const completeLesson = (
    lessonId: string,
    confidence: '충분히 이해함' | '한 번 더 복습 필요'
  ) => {
    const now = new Date().toISOString();
    setState((s) => ({
      ...s,
      lastLessonId: lessonId,
      todayStudiedMinutes: s.todayStudiedMinutes + 15,
      progress: {
        ...s.progress,
        [lessonId]: {
          lessonId,
          status: 'completed',
          confidence,
          completedAt: now,
        },
      },
    }));
  };

  const recordQuestionAttempt = (
    questionId: string,
    selectedAnswer: number,
    mode: QuestionAttempt['mode']
  ): boolean => {
    const target = state.questions.find((q) => q.id === questionId);
    if (!target) return false;
    const isCorrect = target.answerIndex === selectedAnswer;
    const now = new Date().toISOString();

    setState((s) => {
      const nextWrong = { ...s.wrongAnswers };
      if (!isCorrect) {
        const prev = nextWrong[questionId];
        nextWrong[questionId] = {
          questionId,
          wrongCount: (prev?.wrongCount ?? 0) + 1,
          lastWrongAt: now,
          resolved: false,
        };
      } else if (nextWrong[questionId] && mode === 'retry') {
        nextWrong[questionId] = {
          ...nextWrong[questionId],
          resolved: true,
        };
      }

      return {
        ...s,
        attempts: [
          {
            id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            questionId,
            selectedAnswer,
            isCorrect,
            attemptedAt: now,
            mode,
          },
          ...s.attempts,
        ].slice(0, 500),
        wrongAnswers: nextWrong,
      };
    });

    return isCorrect;
  };

  const toggleWrongResolved = (questionId: string) => {
    setState((s) => {
      const existing = s.wrongAnswers[questionId];
      if (!existing) return s;
      return {
        ...s,
        wrongAnswers: {
          ...s.wrongAnswers,
          [questionId]: {
            ...existing,
            resolved: !existing.resolved,
          },
        },
      };
    });
  };

  const toggleBookmark = (targetType: BookmarkItem['targetType'], targetId: string) => {
    setState((s) => {
      const exists = s.bookmarks.some(
        (b) => b.targetType === targetType && b.targetId === targetId
      );
      if (exists) {
        return {
          ...s,
          bookmarks: s.bookmarks.filter(
            (b) => !(b.targetType === targetType && b.targetId === targetId)
          ),
        };
      }
      return {
        ...s,
        bookmarks: [
          {
            id: `bm-${Date.now()}`,
            targetType,
            targetId,
            createdAt: new Date().toISOString(),
          },
          ...s.bookmarks,
        ],
      };
    });
  };

  const isBookmarked = (targetType: BookmarkItem['targetType'], targetId: string) =>
    state.bookmarks.some((b) => b.targetType === targetType && b.targetId === targetId);

  const updateBookmarkNote = (bookmarkId: string, note: string) => {
    setState((s) => ({
      ...s,
      bookmarks: s.bookmarks.map((b) => (b.id === bookmarkId ? { ...b, note } : b)),
    }));
  };

  const clearBookmarksByType = (targetType?: BookmarkItem['targetType']) => {
    setState((s) => ({
      ...s,
      bookmarks: targetType ? s.bookmarks.filter((b) => b.targetType !== targetType) : [],
    }));
  };

  const toggleFormulaMastered = (formulaId: string) => {
    setState((s) => ({
      ...s,
      masteredFormulaIds: s.masteredFormulaIds.includes(formulaId)
        ? s.masteredFormulaIds.filter((id) => id !== formulaId)
        : [...s.masteredFormulaIds, formulaId],
    }));
  };

  const saveExamResult = (resultInput: Omit<ExamResult, 'id' | 'createdAt'>): ExamResult => {
    const now = new Date().toISOString();
    const saved: ExamResult = {
      ...resultInput,
      id: `exam-${Date.now()}`,
      createdAt: now,
    };

    setState((s) => {
      const nextWrong = { ...s.wrongAnswers };
      const newAttempts: QuestionAttempt[] = [];

      Object.entries(resultInput.answers).forEach(([qId, selected]) => {
        const q = s.questions.find((item) => item.id === qId);
        if (!q) return;
        const correct = q.answerIndex === selected;
        newAttempts.push({
          id: `att-cbt-${Date.now()}-${qId}`,
          questionId: qId,
          selectedAnswer: selected,
          isCorrect: correct,
          attemptedAt: now,
          mode: 'cbt',
        });
        if (!correct) {
          const prev = nextWrong[qId];
          nextWrong[qId] = {
            questionId: qId,
            wrongCount: (prev?.wrongCount ?? 0) + 1,
            lastWrongAt: now,
            resolved: false,
          };
        }
      });

      return {
        ...s,
        todayStudiedMinutes:
          s.todayStudiedMinutes + Math.max(5, Math.round(resultInput.elapsedSeconds / 60)),
        examResults: [saved, ...s.examResults],
        attempts: [...newAttempts, ...s.attempts].slice(0, 500),
        wrongAnswers: nextWrong,
      };
    });

    return saved;
  };

  const updateExamStandard = (examStandard: ExamStandardConfig) =>
    setState((s) => ({ ...s, examStandard }));

  const toggleLessonPublished = (lessonId: string) =>
    setState((s) => ({
      ...s,
      lessons: s.lessons.map((l) =>
        l.id === lessonId ? { ...l, isPublished: !l.isPublished } : l
      ),
    }));

  const addCustomQuestion = (q: Omit<Question, 'id'>) =>
    setState((s) => ({
      ...s,
      questions: [{ ...q, id: `q-custom-${Date.now()}` }, ...s.questions],
    }));

  const toggleQuestionPublished = (questionId: string) =>
    setState((s) => ({
      ...s,
      questions: s.questions.map((q) =>
        q.id === questionId ? { ...q, isPublished: !q.isPublished } : q
      ),
    }));

  const addCustomFormula = (f: Omit<Formula, 'id'>) =>
    setState((s) => ({
      ...s,
      formulas: [{ ...f, id: `f-custom-${Date.now()}` }, ...s.formulas],
    }));

  const submitErrorReport = (targetTitle: string, reporterNote: string) =>
    setState((s) => ({
      ...s,
      errorReports: [
        {
          id: `err-${Date.now()}`,
          targetTitle,
          reporterNote,
          status: '접수됨',
          createdAt: new Date().toISOString().slice(0, 10),
        },
        ...s.errorReports,
      ],
    }));

  const toggleErrorReportStatus = (id: string) =>
    setState((s) => ({
      ...s,
      errorReports: s.errorReports.map((r) =>
        r.id === id
          ? { ...r, status: r.status === '접수됨' ? '검토완료·반영' : '접수됨' }
          : r
      ),
    }));

  const toggleChecklistItem = (id: string) =>
    setState((s) => ({
      ...s,
      checklist: s.checklist.map((c) =>
        c.id === id ? { ...c, checked: !c.checked } : c
      ),
    }));

  const loadDemoProgressData = () => {
    const now = new Date().toISOString();
    const demoCompletedIds = [
      'math-1',
      'math-2',
      'math-3',
      'math-4',
      'math-5',
      'math-6',
      'elec-1',
      'elec-2',
      'elec-3',
      'elec-4',
      'elec-5',
      'elec-8',
      'theory-1',
      'theory-2',
      'mach-1',
      'mach-3',
      'fac-1',
      'fac-2',
      'fac-3',
    ];
    const demoProgress: Record<string, UserProgress> = {};
    demoCompletedIds.forEach((id, idx) => {
      demoProgress[id] = {
        lessonId: id,
        status: 'completed',
        confidence: idx % 4 === 0 ? '한 번 더 복습 필요' : '충분히 이해함',
        completedAt: now,
      };
    });

    setState((s) => ({
      ...s,
      todayStudiedMinutes: 95,
      lastLessonId: 'theory-3',
      progress: demoProgress,
      masteredFormulaIds: ['f-ohm', 'f-power-dc', 'f-parallel-r', 'f-transformer', 'f-kec-summary'],
      bookmarks: [
        { id: 'bm-d1', targetType: 'formula', targetId: 'f-three-phase', createdAt: now },
        { id: 'bm-d2', targetType: 'question', targetId: 'q-fac-11', createdAt: now },
        { id: 'bm-d3', targetType: 'lesson', targetId: 'mach-3', createdAt: now },
      ],
      wrongAnswers: {
        'q-theory-19': {
          questionId: 'q-theory-19',
          wrongCount: 2,
          lastWrongAt: now,
          resolved: false,
        },
        'q-mach-14': {
          questionId: 'q-mach-14',
          wrongCount: 1,
          lastWrongAt: now,
          resolved: false,
        },
        'q-fac-11': {
          questionId: 'q-fac-11',
          wrongCount: 2,
          lastWrongAt: now,
          resolved: false,
        },
      },
      attempts: [
        { id: 'a1', questionId: 'q-elec-8', selectedAnswer: 1, isCorrect: true, attemptedAt: now, mode: 'quiz' },
        { id: 'a2', questionId: 'q-theory-1', selectedAnswer: 2, isCorrect: true, attemptedAt: now, mode: 'quiz' },
        { id: 'a3', questionId: 'q-theory-19', selectedAnswer: 1, isCorrect: false, attemptedAt: now, mode: 'quiz' },
        { id: 'a4', questionId: 'q-mach-9', selectedAnswer: 1, isCorrect: true, attemptedAt: now, mode: 'quiz' },
        { id: 'a5', questionId: 'q-mach-14', selectedAnswer: 2, isCorrect: false, attemptedAt: now, mode: 'quiz' },
        { id: 'a6', questionId: 'q-fac-5', selectedAnswer: 1, isCorrect: true, attemptedAt: now, mode: 'quiz' },
        { id: 'a7', questionId: 'q-fac-11', selectedAnswer: 1, isCorrect: false, attemptedAt: now, mode: 'quiz' },
      ],
      examResults: [
        {
          id: 'exam-demo-3',
          examTitle: '제3회 실전 CBT 60문항 모의고사',
          totalQuestions: 60,
          correctCount: 45,
          score: 75,
          elapsedSeconds: 2540,
          durationMinutes: 60,
          subjectBreakdown: {
            theory: { correct: 14, total: 20 },
            machinery: { correct: 15, total: 20 },
            facilities: { correct: 16, total: 20 },
          },
          wrongQuestionIds: ['q-theory-19', 'q-mach-14', 'q-fac-11'],
          answers: {},
          createdAt: '2026-11-30T14:20:00.000Z',
        },
        {
          id: 'exam-demo-2',
          examTitle: '제2회 실전 CBT 60문항 모의고사',
          totalQuestions: 60,
          correctCount: 39,
          score: 65,
          elapsedSeconds: 2890,
          durationMinutes: 60,
          subjectBreakdown: {
            theory: { correct: 12, total: 20 },
            machinery: { correct: 13, total: 20 },
            facilities: { correct: 14, total: 20 },
          },
          wrongQuestionIds: ['q-theory-19'],
          answers: {},
          createdAt: '2026-11-26T14:20:00.000Z',
        },
        {
          id: 'exam-demo-1',
          examTitle: '제1회 기초 진단 CBT 모의고사',
          totalQuestions: 60,
          correctCount: 32,
          score: 53,
          elapsedSeconds: 3120,
          durationMinutes: 60,
          subjectBreakdown: {
            theory: { correct: 9, total: 20 },
            machinery: { correct: 11, total: 20 },
            facilities: { correct: 12, total: 20 },
          },
          wrongQuestionIds: ['q-fac-11'],
          answers: {},
          createdAt: '2026-11-21T14:20:00.000Z',
        },
      ],
    }));
  };

  const resetLearnerProgress = () => {
    setState((s) => ({
      ...createInitialState(),
      examStandard: s.examStandard,
      lessons: s.lessons,
      formulas: s.formulas,
      questions: s.questions,
    }));
  };

  return (
    <StudyContext.Provider
      value={{
        ...state,
        publishedLessons,
        publishedQuestions,
        isCloudEnabled: isSupabaseConfigured,
        authUserEmail: authUser?.email ?? null,
        syncStatus,
        lastSyncedAt,
        syncError,
        signInWithEmail,
        signUpWithEmail,
        signInWithGoogle,
        signOut,
        syncNow,
        setNickname,
        setSelectedPlanId,
        addStudyMinutes,
        setLastLessonId,
        completeLesson,
        recordQuestionAttempt,
        toggleWrongResolved,
        toggleBookmark,
        updateBookmarkNote,
        clearBookmarksByType,
        isBookmarked,
        toggleFormulaMastered,
        saveExamResult,
        updateExamStandard,
        toggleLessonPublished,
        addCustomQuestion,
        toggleQuestionPublished,
        addCustomFormula,
        submitErrorReport,
        toggleErrorReportStatus,
        toggleChecklistItem,
        loadDemoProgressData,
        resetLearnerProgress,
      }}
    >
      {children}
    </StudyContext.Provider>
  );
};

export const useStudy = () => {
  const ctx = useContext(StudyContext);
  if (!ctx) throw new Error('useStudy must be used inside StudyProvider');
  return ctx;
};
