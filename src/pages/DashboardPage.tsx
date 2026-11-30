import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Award,
  Bookmark,
  CheckCircle2,
  Clock,
  Flame,
  PlayCircle,
  Plus,
  RotateCcw,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import { ROADMAP_PLANS, SUBJECTS } from '../data';
import { useStudy } from '../context/StudyContext';

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    nickname,
    publishedLessons,
    publishedQuestions,
    progress,
    attempts,
    wrongAnswers,
    bookmarks,
    examResults,
    examStandard,
    todayStudiedMinutes,
    dailyGoalMinutes,
    addStudyMinutes,
    lastLessonId,
    selectedPlanId,
    loadDemoProgressData,
  } = useStudy();

  const totalLessons = publishedLessons.length;
  const completedLessons = publishedLessons.filter((l) => progress[l.id]?.status === 'completed').length;
  const overallProgressPct = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  const needReviewLessons = publishedLessons.filter(
    (l) => progress[l.id]?.confidence === '한 번 더 복습 필요'
  );
  const unresolvedWrongs = Object.values(wrongAnswers).filter((w) => !w.resolved);

  const lastLesson =
    publishedLessons.find((l) => l.id === lastLessonId) ??
    publishedLessons.find((l) => !progress[l.id]) ??
    publishedLessons[0];

  const getLessonUrl = (subjectId: string, lessonId: string) => {
    if (subjectId === 'math-basics') return `/start/math-basics?lesson=${lessonId}`;
    if (subjectId === 'electricity-basics') return `/start/electricity-basics?lesson=${lessonId}`;
    return `/study/${subjectId}?lesson=${lessonId}`;
  };

  // 과목별 진도율 & 정답률 계산
  const subjectStats = SUBJECTS.map((sub) => {
    const subLessons = publishedLessons.filter((l) => l.subjectId === sub.id);
    const done = subLessons.filter((l) => progress[l.id]?.status === 'completed').length;
    const pct = subLessons.length > 0 ? Math.round((done / subLessons.length) * 100) : 0;

    const subQIds = new Set(
      publishedQuestions.filter((q) => q.subjectId === sub.id).map((q) => q.id)
    );
    const subAttempts = attempts.filter((a) => subQIds.has(a.questionId));
    const correct = subAttempts.filter((a) => a.isCorrect).length;
    const acc = subAttempts.length > 0 ? Math.round((correct / subAttempts.length) * 100) : null;

    return {
      ...sub,
      done,
      total: subLessons.length,
      pct,
      accuracy: acc,
      attemptCount: subAttempts.length,
    };
  });

  const latestExam = examResults[0];
  const dailyPct = Math.min(100, Math.round((todayStudiedMinutes / dailyGoalMinutes) * 100));
  const activePlan = ROADMAP_PLANS.find((p) => p.id === selectedPlanId) ?? ROADMAP_PLANS[0];

  return (
    <div className="space-y-8">
      {/* 상단 환영 & 이어보기 배너 */}
      <section className="rounded-3xl blueprint-grid text-white p-6 sm:p-8 border border-slate-800 shadow-lg flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-mono-tech text-amber-300 bg-amber-500/15 px-2.5 py-1 rounded-md border border-amber-400/30">
            <Flame className="w-3.5 h-3.5" />
            {activePlan.label} 진행 중 · 목표 점수 {examStandard.recommendedTargetScore}점 이상!
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold">
            {nickname}님의 전기기능사 필기 학습 대시보드
          </h1>
          <p className="text-slate-300 text-sm">
            전체 {totalLessons}개 단원 중 <strong className="text-amber-300">{completedLessons}개 단원</strong>을 완료했습니다 ({overallProgressPct}%). 멈추지 않고 한 단원씩 나아가면 반드시 합격합니다!
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {lastLesson && (
            <button
              type="button"
              onClick={() => navigate(getLessonUrl(lastLesson.subjectId, lastLesson.id))}
              className="px-5 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-display font-bold text-sm flex items-center gap-2 shadow-md cursor-pointer"
            >
              <PlayCircle className="w-5 h-5" />
              <span>최근 강의 이어보기: {lastLesson.chapterTitle}</span>
            </button>
          )}
          {completedLessons === 0 && examResults.length === 0 && (
            <button
              type="button"
              onClick={loadDemoProgressData}
              className="px-4 py-3.5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/20 text-xs font-bold text-teal-200 flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>시연용 학습 데이터 불러오기</span>
            </button>
          )}
        </div>
      </section>

      {/* 핵심 지표 4카드 */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>전체 커리큘럼 진도율</span>
            <CheckCircle2 className="w-4 h-4 text-teal-600" />
          </div>
          <div className="font-display text-3xl font-bold text-slate-900">{overallProgressPct}%</div>
          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-teal-600 rounded-full" style={{ width: `${overallProgressPct}%` }} />
          </div>
          <div className="text-xs text-slate-500">
            총 {totalLessons}강 중 {completedLessons}강 학습 완료
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>오늘의 학습 시간 기록</span>
            <Clock className="w-4 h-4 text-amber-500" />
          </div>
          <div className="font-display text-3xl font-bold text-slate-900">
            {todayStudiedMinutes}분{' '}
            <span className="text-sm font-normal text-slate-400">/ {dailyGoalMinutes}분</span>
          </div>
          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-amber-500 rounded-full" style={{ width: `${dailyPct}%` }} />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500">일일 목표 달성 {dailyPct}%</span>
            <button
              type="button"
              onClick={() => addStudyMinutes(20)}
              className="inline-flex items-center gap-0.5 text-xs font-bold text-amber-700 hover:text-amber-900 bg-amber-50 px-2 py-0.5 rounded cursor-pointer"
            >
              <Plus className="w-3 h-3" /> 20분 자습 기록
            </button>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>최근 CBT 모의고사 점수</span>
            <Target className="w-4 h-4 text-blue-600" />
          </div>
          <div className="font-display text-3xl font-bold text-slate-900">
            {latestExam ? `${latestExam.score}점` : '미응시'}
          </div>
          <div className="text-xs">
            {latestExam ? (
              latestExam.score >= examStandard.recommendedTargetScore ? (
                <span className="text-teal-700 font-bold">✓ 안정 합격권 ({examStandard.recommendedTargetScore}점+) 달성!</span>
              ) : latestExam.score >= examStandard.passingScore ? (
                <span className="text-amber-700 font-bold">합격선 통과! 70점 안정권까지 조금만 더!</span>
              ) : (
                <span className="text-rose-600 font-bold">합격선({examStandard.passingScore}점) 대비 보완 필요</span>
              )
            ) : (
              <span className="text-slate-500">기초 학습 후 첫 모의고사에 도전하세요</span>
            )}
          </div>
          <Link to="/cbt" className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:underline">
            실전 CBT 바로가기 <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>미해결 오답 & 북마크</span>
            <AlertCircle className="w-4 h-4 text-rose-500" />
          </div>
          <div className="font-display text-3xl font-bold text-slate-900">
            오답 {unresolvedWrongs.length}건
          </div>
          <div className="text-xs text-slate-500">
            저장한 북마크 {bookmarks.length}개 · 복습 예정 강의 {needReviewLessons.length}개
          </div>
          <Link to="/wrong-notes" className="inline-flex items-center gap-1 text-xs font-bold text-rose-700 hover:underline">
            오답노트 복습하러 가기 <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* 과목별 학습 진도 및 문제 정답률 */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-slate-900">
              과정·과목별 진도율 및 문제 정답률
            </h2>
            <span className="text-xs text-slate-500">선행 2과정 → 정규 3과목 순서 권장</span>
          </div>

          <div className="space-y-4">
            {subjectStats.map((st) => (
              <div key={st.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[11px] font-mono-tech font-bold px-2 py-0.5 rounded ${
                        st.category === 'prerequisite'
                          ? 'bg-amber-500 text-slate-950'
                          : 'bg-[#0b192c] text-white'
                      }`}
                    >
                      {st.badgeText}
                    </span>
                    <Link
                      to={st.routePath}
                      className="font-display font-bold text-slate-900 hover:text-amber-700"
                    >
                      {st.name}
                    </Link>
                  </div>
                  <div className="flex items-center gap-3 text-xs font-mono-tech">
                    <span className="text-slate-600">
                      강의 <strong>{st.done}/{st.total}</strong> ({st.pct}%)
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded font-bold ${
                        st.accuracy === null
                          ? 'bg-slate-200 text-slate-600'
                          : st.accuracy >= 70
                            ? 'bg-teal-100 text-teal-800'
                            : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      정답률 {st.accuracy === null ? '-' : `${st.accuracy}%`}
                    </span>
                  </div>
                </div>

                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      st.category === 'prerequisite' ? 'bg-amber-500' : 'bg-[#0b192c]'
                    }`}
                    style={{ width: `${st.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 우측: 복습 예정 항목 & 모의고사 추이 */}
        <div className="lg:col-span-5 space-y-6">
          {/* 모의고사 추이 미니 보드 */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-teal-600" />
                모의고사 점수 추이
              </h2>
              <Link to="/statistics" className="text-xs font-bold text-slate-500 hover:text-slate-900">
                상세 통계 →
              </Link>
            </div>

            {examResults.length === 0 ? (
              <div className="p-6 rounded-2xl bg-slate-50 border border-dashed border-slate-300 text-center space-y-2">
                <Award className="w-8 h-8 text-slate-400 mx-auto" />
                <p className="text-sm font-semibold text-slate-700">아직 치른 CBT 모의고사가 없습니다</p>
                <p className="text-xs text-slate-500">
                  모의고사에서 반복적으로 {examStandard.recommendedTargetScore}점 이상을 확보하면 실전 합격 안정권입니다!
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {examResults.slice(0, 4).map((res) => {
                  const passed = res.score >= examStandard.passingScore;
                  return (
                    <div
                      key={res.id}
                      className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-slate-900 truncate">{res.examTitle}</div>
                        <div className="text-xs text-slate-500">
                          {res.createdAt.slice(0, 10)} · {res.correctCount}/{res.totalQuestions}문항 정답
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="font-mono-tech font-bold text-base text-slate-900">
                          {res.score}점
                        </div>
                        <span
                          className={`text-[11px] font-bold px-2 py-0.5 rounded ${
                            passed ? 'bg-teal-100 text-teal-800' : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {passed ? '[합격권 ✓]' : '[보완필요 ✕]'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* 오늘의 추천 복습 큐 */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
              <RotateCcw className="w-5 h-5 text-amber-500" />
              오늘의 추천 복습 & 북마크 항목
            </h2>

            <div className="space-y-2.5 text-xs">
              {unresolvedWrongs.slice(0, 3).map((w) => {
                const q = publishedQuestions.find((item) => item.id === w.questionId);
                if (!q) return null;
                return (
                  <Link
                    key={w.questionId}
                    to="/wrong-notes"
                    className="block p-3 rounded-xl bg-rose-50/70 border border-rose-200 hover:border-rose-400 transition"
                  >
                    <div className="flex items-center justify-between font-bold text-rose-900 mb-0.5">
                      <span>[오답 {w.wrongCount}회] {q.chapterTitle}</span>
                      <span>재도전 →</span>
                    </div>
                    <p className="text-slate-700 truncate">{q.question}</p>
                  </Link>
                );
              })}

              {needReviewLessons.slice(0, 2).map((l) => (
                <Link
                  key={l.id}
                  to={getLessonUrl(l.subjectId, l.id)}
                  className="block p-3 rounded-xl bg-amber-50/80 border border-amber-200 hover:border-amber-400 transition"
                >
                  <div className="flex items-center justify-between font-bold text-amber-900">
                    <span>[복습 체크한 강의] {l.chapterTitle}</span>
                    <span>다시 보기 →</span>
                  </div>
                </Link>
              ))}

              {unresolvedWrongs.length === 0 && needReviewLessons.length === 0 && (
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-600 flex items-center gap-2">
                  <Bookmark className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>밀린 오답이나 복습 예정 강의가 없습니다. 다음 진도를 이어가 보세요!</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
