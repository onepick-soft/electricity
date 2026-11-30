import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  MonitorCheck,
  RotateCcw,
  Type,
  XCircle,
} from 'lucide-react';
import { ExamResult, Question } from '../types';
import { SUBJECTS } from '../data';
import { useStudy } from '../context/StudyContext';

export const CbtExamPage: React.FC = () => {
  const { publishedQuestions, wrongAnswers, examStandard, saveExamResult } = useStudy();

  const [stage, setStage] = useState<'lobby' | 'testing' | 'result'>('lobby');
  const [examQuestions, setExamQuestions] = useState<Question[]>([]);
  const [examTitle, setExamTitle] = useState('');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [remainingSec, setRemainingSec] = useState(3600);
  const [initialDurationMin, setInitialDurationMin] = useState(60);
  const [fontScale, setFontScale] = useState<'base' | 'lg' | 'xl'>('base');
  const [showUnansweredOnly, setShowUnansweredOnly] = useState(false);
  const [submittedResult, setSubmittedResult] = useState<ExamResult | null>(null);

  // 타이머 작동
  useEffect(() => {
    if (stage !== 'testing') return;
    const timer = setInterval(() => {
      setRemainingSec((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [stage]);

  // 시간 종료 시 자동 제출
  useEffect(() => {
    if (stage === 'testing' && remainingSec === 0) {
      handleSubmitExam(true);
    }
  }, [remainingSec, stage]);

  const startFull60Exam = () => {
    // 정규 3과목 각각 20문항씩 총 60문항 구성!
    const theoryQs = publishedQuestions.filter((q) => q.subjectId === 'theory').slice(0, 20);
    const machQs = publishedQuestions.filter((q) => q.subjectId === 'machinery').slice(0, 20);
    const facQs = publishedQuestions.filter((q) => q.subjectId === 'facilities').slice(0, 20);
    const combined = [...theoryQs, ...machQs, ...facQs];

    setExamQuestions(combined);
    setExamTitle(`실전 CBT ${combined.length}문항 정규 모의고사`);
    setInitialDurationMin(examStandard.durationMinutes);
    setRemainingSec(examStandard.durationMinutes * 60);
    setAnswers({});
    setFlagged({});
    setCurrentIdx(0);
    setShowUnansweredOnly(false);
    setStage('testing');
  };

  const startQuick15Exam = () => {
    const pickRandom = (arr: Question[], n: number) =>
      [...arr].sort(() => Math.random() - 0.5).slice(0, n);
    const combined = [
      ...pickRandom(publishedQuestions.filter((q) => q.subjectId === 'theory'), 5),
      ...pickRandom(publishedQuestions.filter((q) => q.subjectId === 'machinery'), 5),
      ...pickRandom(publishedQuestions.filter((q) => q.subjectId === 'facilities'), 5),
    ];

    setExamQuestions(combined);
    setExamTitle('빠른 실전 감각 15문항 미니 CBT');
    setInitialDurationMin(15);
    setRemainingSec(15 * 60);
    setAnswers({});
    setFlagged({});
    setCurrentIdx(0);
    setShowUnansweredOnly(false);
    setStage('testing');
  };

  const startWrongRetryExam = (targetWrongIds?: string[]) => {
    const ids = targetWrongIds ?? Object.keys(wrongAnswers);
    const wrongPool = publishedQuestions.filter((q) => ids.includes(q.id));
    if (wrongPool.length === 0) return;

    setExamQuestions(wrongPool);
    setExamTitle(`오답 집중 클리닉 재시험 (${wrongPool.length}문항)`);
    setInitialDurationMin(Math.max(10, wrongPool.length));
    setRemainingSec(Math.max(10, wrongPool.length) * 60);
    setAnswers({});
    setFlagged({});
    setCurrentIdx(0);
    setShowUnansweredOnly(false);
    setStage('testing');
  };

  const handleSubmitExam = (auto = false) => {
    const unansweredCount = examQuestions.filter((q) => answers[q.id] === undefined).length;
    if (!auto && unansweredCount > 0) {
      const ok = window.confirm(
        `아직 답안을 선택하지 않은 문항이 ${unansweredCount}개 있습니다. 이대로 답안지를 최종 제출하시겠습니까?`
      );
      if (!ok) return;
    }

    let correctCount = 0;
    const wrongQuestionIds: string[] = [];
    const subjectBreakdown: Record<string, { correct: number; total: number }> = {
      theory: { correct: 0, total: 0 },
      machinery: { correct: 0, total: 0 },
      facilities: { correct: 0, total: 0 },
    };

    examQuestions.forEach((q) => {
      const bucket = subjectBreakdown[q.subjectId] ?? { correct: 0, total: 0 };
      bucket.total += 1;
      if (answers[q.id] === q.answerIndex) {
        correctCount += 1;
        bucket.correct += 1;
      } else {
        wrongQuestionIds.push(q.id);
      }
      subjectBreakdown[q.subjectId] = bucket;
    });

    const score = Math.round((correctCount / examQuestions.length) * 100);
    const elapsedSeconds = Math.max(1, initialDurationMin * 60 - remainingSec);

    const saved = saveExamResult({
      examTitle,
      totalQuestions: examQuestions.length,
      correctCount,
      score,
      elapsedSeconds,
      durationMinutes: initialDurationMin,
      subjectBreakdown,
      wrongQuestionIds,
      answers,
    });

    setSubmittedResult(saved);
    setStage('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const getLessonPath = (subjectId: string, lessonId: string) => {
    if (subjectId === 'math-basics') return `/start/math-basics?lesson=${lessonId}`;
    if (subjectId === 'electricity-basics') return `/start/electricity-basics?lesson=${lessonId}`;
    return `/study/${subjectId}?lesson=${lessonId}`;
  };

  const unansweredIndices = useMemo(
    () =>
      examQuestions
        .map((q, idx) => (answers[q.id] === undefined ? idx : -1))
        .filter((idx) => idx !== -1),
    [examQuestions, answers]
  );

  // ==================== [1] 대기실 로비 화면 ====================
  if (stage === 'lobby') {
    const wrongCount = Object.keys(wrongAnswers).length;

    return (
      <div className="space-y-6">
        <div className="rounded-3xl blueprint-grid text-white p-6 sm:p-10 border border-slate-800 space-y-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono-tech font-bold px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 border border-amber-400/30">
            <MonitorCheck className="w-4 h-4" />
            REALISTIC CBT EXAM ENVIRONMENT
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-bold">
            실전 CBT 컴퓨터 모의시험 센터
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
            실제 국가기술자격 CBT 시험장과 유사한 화면 배치(글자 크기 조절, 남은 시간 타이머, 우측 OMR 답안 표기판, 검토 체크 기능)로 시간 관리 능력을 완성하세요.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* 정규 60문항 */}
          <div className="p-6 rounded-3xl bg-white border-2 border-slate-900 shadow-sm flex flex-col justify-between space-y-5">
            <div className="space-y-2.5">
              <span className="text-xs font-mono-tech font-bold px-2.5 py-1 rounded bg-[#0b192c] text-amber-300">
                추천 · 실전 동일 규격
              </span>
              <h2 className="font-display text-xl font-bold text-slate-900">
                정규 {examStandard.questionCount}문항 풀세트 모의고사
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                전기이론(20) + 전기기기(20) + 전기설비(20) 총 60문항을 {examStandard.durationMinutes}분 제한시간 내에 실전과 동일하게 풀이합니다.
              </p>
              <div className="text-xs font-mono-tech text-slate-500 pt-1">
                • 합격 기준: {examStandard.passingScore}점 이상 (권장 목표: {examStandard.recommendedTargetScore}점+)
              </div>
            </div>
            <button
              type="button"
              onClick={startFull60Exam}
              className="w-full py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-display font-bold text-sm shadow-xs transition cursor-pointer"
            >
              60문항 실전 모의고사 시작하기 →
            </button>
          </div>

          {/* 미니 15문항 */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 flex flex-col justify-between space-y-5">
            <div className="space-y-2.5">
              <span className="text-xs font-mono-tech font-bold px-2.5 py-1 rounded bg-teal-100 text-teal-900">
                출퇴근·자투리 15분
              </span>
              <h2 className="font-display text-xl font-bold text-slate-900">
                빠른 랜덤 15문항 미니 모의고사
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                3과목에서 골고루 5문항씩 랜덤 추출하여 15분 동안 빠르게 실전 감각을 점검합니다.
              </p>
            </div>
            <button
              type="button"
              onClick={startQuick15Exam}
              className="w-full py-3.5 rounded-2xl bg-[#0b192c] hover:bg-slate-800 text-white font-display font-bold text-sm transition cursor-pointer"
            >
              15문항 미니 CBT 시작하기 →
            </button>
          </div>

          {/* 오답 재시험 */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 flex flex-col justify-between space-y-5">
            <div className="space-y-2.5">
              <span className="text-xs font-mono-tech font-bold px-2.5 py-1 rounded bg-rose-100 text-rose-900">
                약점 완전 제거
              </span>
              <h2 className="font-display text-xl font-bold text-slate-900">
                틀린 문제만 다시 풀기 재시험
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                지금까지 오답노트에 누적된 문항({wrongCount}문항)만 모아 실전 시험 모드로 완벽히 재점검합니다.
              </p>
            </div>
            <button
              type="button"
              disabled={wrongCount === 0}
              onClick={() => startWrongRetryExam()}
              className={`w-full py-3.5 rounded-2xl font-display font-bold text-sm transition cursor-pointer ${
                wrongCount > 0
                  ? 'bg-rose-600 hover:bg-rose-700 text-white'
                  : 'bg-slate-100 text-slate-400 cursor-not-allowed'
              }`}
            >
              {wrongCount > 0 ? `오답 ${wrongCount}문항 재시험 시작 →` : '누적된 오답 문항 없음'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==================== [2] 실전 CBT 시험 진행 화면 ====================
  if (stage === 'testing') {
    const currentQ = examQuestions[currentIdx];
    const answeredCount = Object.keys(answers).length;
    const textSizeClass =
      fontScale === 'xl' ? 'text-xl' : fontScale === 'lg' ? 'text-lg' : 'text-base';

    return (
      <div className="space-y-4">
        {/* CBT 상단 관제 헤더 */}
        <div className="rounded-2xl bg-[#0b192c] text-white p-4 sm:px-6 flex flex-wrap items-center justify-between gap-3 border border-slate-700 shadow-md">
          <div>
            <div className="text-[11px] font-mono-tech text-amber-300">수험자 실전 CBT 모드</div>
            <div className="font-display font-bold text-base sm:text-lg">{examTitle}</div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* 글자 크기 조절 */}
            <div className="flex items-center gap-1 bg-slate-800 px-2.5 py-1.5 rounded-xl border border-slate-700 text-xs">
              <Type className="w-3.5 h-3.5 text-slate-400 mr-1" />
              {(['base', 'lg', 'xl'] as const).map((sz, i) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setFontScale(sz)}
                  className={`px-2 py-0.5 rounded font-bold cursor-pointer ${
                    fontScale === sz ? 'bg-amber-500 text-slate-950' : 'text-slate-300'
                  }`}
                >
                  {i === 0 ? '100%' : i === 1 ? '115%' : '130%'}
                </button>
              ))}
            </div>

            {/* 남은 시간 카운트다운 */}
            <div
              className={`px-4 py-2 rounded-xl font-mono-tech font-bold text-base flex items-center gap-2 border ${
                remainingSec < 300
                  ? 'bg-rose-600/30 border-rose-400 text-rose-200 animate-pulse'
                  : 'bg-white/10 border-white/20 text-amber-300'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>남은 시간 {formatTime(remainingSec)}</span>
            </div>

            <button
              type="button"
              onClick={() => handleSubmitExam(false)}
              className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-display font-bold text-xs sm:text-sm cursor-pointer"
            >
              답안지 최종 제출 ({answeredCount}/{examQuestions.length})
            </button>
          </div>
        </div>

        {/* 좌측 문제 영역 + 우측 OMR 답안 번호판 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-lg bg-[#0b192c] text-amber-300 font-mono-tech font-bold text-sm">
                  문항 {currentIdx + 1} / {examQuestions.length}
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  {SUBJECTS.find((s) => s.id === currentQ.subjectId)?.name}
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setFlagged((prev) => ({ ...prev, [currentQ.id]: !prev[currentQ.id] }))
                }
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border flex items-center gap-1.5 cursor-pointer ${
                  flagged[currentQ.id]
                    ? 'bg-amber-100 border-amber-400 text-amber-900'
                    : 'bg-slate-50 border-slate-200 text-slate-600'
                }`}
              >
                <Flag className="w-3.5 h-3.5 fill-current" />
                <span>{flagged[currentQ.id] ? '검토 표시됨' : '나중에 다시 볼 문제 체크'}</span>
              </button>
            </div>

            <h2 className={`font-bold text-slate-900 leading-relaxed ${textSizeClass}`}>
              {currentIdx + 1}. {currentQ.question}
            </h2>

            <div className="space-y-3">
              {currentQ.choices.map((choice, cIdx) => {
                const isSelected = answers[currentQ.id] === cIdx;
                return (
                  <button
                    key={choice}
                    type="button"
                    onClick={() => setAnswers((prev) => ({ ...prev, [currentQ.id]: cIdx }))}
                    className={`w-full p-4 rounded-2xl border-2 text-left font-semibold transition flex items-center gap-3 cursor-pointer ${textSizeClass} ${
                      isSelected
                        ? 'bg-[#0b192c] text-white border-[#0b192c] shadow-sm'
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-full font-mono-tech text-xs font-bold flex items-center justify-center shrink-0 ${
                        isSelected ? 'bg-amber-400 text-slate-950' : 'bg-white border border-slate-300 text-slate-700'
                      }`}
                    >
                      {cIdx + 1}
                    </span>
                    <span>{choice}</span>
                  </button>
                );
              })}
            </div>

            {/* 이전/다음 문항 이동 바 */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-bold text-slate-700 disabled:opacity-40 flex items-center gap-1 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" /> 이전 문제
              </button>

              <span className="text-xs font-mono-tech text-slate-500">
                미응답 {unansweredIndices.length}문항 남음
              </span>

              {currentIdx < examQuestions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => Math.min(examQuestions.length - 1, i + 1))}
                  className="px-5 py-2.5 rounded-xl bg-[#0b192c] text-white text-sm font-bold flex items-center gap-1 cursor-pointer"
                >
                  다음 문제 <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => handleSubmitExam(false)}
                  className="px-5 py-2.5 rounded-xl bg-amber-500 text-slate-950 text-sm font-bold cursor-pointer"
                >
                  답안 최종 제출하기 ✓
                </button>
              )}
            </div>
          </div>

          {/* 우측 OMR 답안 표기판 */}
          <div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-sm text-slate-900">
                OMR 답안 현황판 ({answeredCount}/{examQuestions.length})
              </h3>
              <button
                type="button"
                onClick={() => setShowUnansweredOnly(!showUnansweredOnly)}
                className={`text-xs font-bold px-2.5 py-1 rounded-lg border cursor-pointer ${
                  showUnansweredOnly
                    ? 'bg-rose-600 text-white border-rose-600'
                    : 'bg-slate-50 text-slate-600 border-slate-200'
                }`}
              >
                {showUnansweredOnly ? '전체 문항 보기' : '안 푼 문항만'}
              </button>
            </div>

            <div className="grid grid-cols-5 gap-1.5 max-h-[420px] overflow-y-auto pr-1">
              {examQuestions.map((q, idx) => {
                const ans = answers[q.id];
                const isCurrent = idx === currentIdx;
                const isFlag = flagged[q.id];
                if (showUnansweredOnly && ans !== undefined) return null;

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    className={`p-2 rounded-xl font-mono-tech text-xs font-bold border transition relative cursor-pointer ${
                      isCurrent
                        ? 'ring-2 ring-amber-500 border-slate-900 bg-amber-50 text-slate-950'
                        : ans !== undefined
                          ? 'bg-[#0b192c] text-white border-[#0b192c]'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <div>{idx + 1}</div>
                    <div className="text-[10px] opacity-80">
                      {ans !== undefined ? `(${ans + 1})` : '-'}
                    </div>
                    {isFlag && (
                      <span className="absolute top-0.5 right-1 text-[10px] text-amber-400">★</span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-3 text-[11px] text-slate-500">
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded bg-[#0b192c] inline-block" /> 응답 완료
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded bg-slate-100 border border-slate-300 inline-block" /> 미응답
              </span>
              <span className="flex items-center gap-1">★ 검토 체크</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==================== [3] 채점 결과 & 취약 분석 화면 ====================
  if (!submittedResult) return null;
  const isPass = submittedResult.score >= examStandard.passingScore;
  const isSafeTarget = submittedResult.score >= examStandard.recommendedTargetScore;
  const wrongQuestionsList = examQuestions.filter(
    (q) => submittedResult.answers[q.id] !== q.answerIndex
  );

  return (
    <div className="space-y-8">
      {/* 결과 배너 */}
      <div
        className={`rounded-3xl p-6 sm:p-10 text-white border shadow-lg ${
          isPass ? 'blueprint-grid border-teal-500/50' : 'bg-slate-900 border-rose-500/50'
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-3">
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-mono-tech font-bold px-3 py-1 rounded-full ${
                isPass ? 'bg-teal-400 text-slate-950' : 'bg-rose-500 text-white'
              }`}
            >
              {isSafeTarget
                ? '[목표 70점+ 안정 합격권 달성! ✓]'
                : isPass
                  ? `[필기 합격 기준(${examStandard.passingScore}점) 통과! ✓]`
                  : `[합격 기준(${examStandard.passingScore}점) 미달 · 취약 보완 필요 ✕]`}
            </span>

            <h1 className="font-display text-3xl sm:text-4xl font-bold">
              총점 {submittedResult.score}점{' '}
              <span className="text-lg font-normal text-slate-300">
                ({submittedResult.correctCount} / {submittedResult.totalQuestions}문항 정답)
              </span>
            </h1>

            <p className="text-sm text-slate-300 leading-relaxed">
              소요 시간: {formatTime(submittedResult.elapsedSeconds)} · 이번 시험에서 틀린{' '}
              <strong className="text-amber-300">{wrongQuestionsList.length}문항</strong>은 모두 오답노트에 자동 기록되었습니다!
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              {wrongQuestionsList.length > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    startWrongRetryExam(wrongQuestionsList.map((wq) => wq.id))
                  }
                  className="px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm flex items-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>틀린 {wrongQuestionsList.length}문항만 바로 다시 풀기</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setStage('lobby')}
                className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-sm cursor-pointer"
              >
                CBT 대기실로 돌아가기
              </button>
            </div>
          </div>

          {/* 과목별 정답률 카드 */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-2.5 bg-black/30 p-5 rounded-2xl border border-white/10">
            <div className="text-xs font-mono-tech text-amber-300 font-bold mb-1">
              과목별 채점 분석 (과락 없음 · 총점 기준)
            </div>
            {(['theory', 'machinery', 'facilities'] as const).map((subKey) => {
              const stat = submittedResult.subjectBreakdown[subKey];
              if (!stat || stat.total === 0) return null;
              const pct = Math.round((stat.correct / stat.total) * 100);
              const subName = SUBJECTS.find((s) => s.id === subKey)?.name;
              return (
                <div key={subKey} className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span>{subName}</span>
                    <span className="font-mono-tech text-teal-300">
                      {stat.correct}/{stat.total} ({pct}%)
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-teal-400" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 오답 문항 상세 해설 및 개념 강의 바로가기 */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-bold text-slate-900">
          오답 및 미응답 문항 집중 복습 ({wrongQuestionsList.length}문항)
        </h2>

        {wrongQuestionsList.length === 0 ? (
          <div className="p-8 rounded-3xl bg-teal-50 border border-teal-300 text-center space-y-2">
            <Award className="w-10 h-10 text-teal-700 mx-auto" />
            <div className="font-display text-lg font-bold text-teal-950">
              만점입니다! 틀린 문제가 단 하나도 없습니다!
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {wrongQuestionsList.map((q) => {
              const userChoice = submittedResult.answers[q.id];
              return (
                <div
                  key={q.id}
                  className="bg-white rounded-3xl border border-slate-200 p-6 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-mono-tech font-bold px-2.5 py-0.5 rounded bg-rose-100 text-rose-900">
                      [오답 ✕] {q.chapterTitle}
                    </span>
                    <Link
                      to={getLessonPath(q.subjectId, q.lessonId)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0b192c] text-amber-300 text-xs font-bold"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>관련 개념 강의 복습하기 →</span>
                    </Link>
                  </div>

                  <p className="font-bold text-slate-900">{q.question}</p>

                  <div className="flex flex-wrap gap-3 text-xs font-mono-tech">
                    <span className="px-2.5 py-1 rounded bg-rose-50 text-rose-800 border border-rose-200">
                      내 선택:{' '}
                      {userChoice !== undefined
                        ? `${userChoice + 1}번 (${q.choices[userChoice]})`
                        : '미응답'}
                    </span>
                    <span className="px-2.5 py-1 rounded bg-teal-50 text-teal-900 border border-teal-300 font-bold">
                      정답: {q.answerIndex + 1}번 ({q.choices[q.answerIndex]}) ✓
                    </span>
                  </div>

                  <p className="text-sm text-slate-700 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                    💡 {q.explanationSummary}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
