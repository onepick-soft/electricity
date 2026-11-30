import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Award, BarChart3, BookOpen, Sparkles, TrendingUp } from 'lucide-react';
import { SUBJECTS } from '../data';
import { useStudy } from '../context/StudyContext';

export const StatisticsPage: React.FC = () => {
  const {
    publishedLessons,
    publishedQuestions,
    progress,
    attempts,
    examResults,
    examStandard,
    masteredFormulaIds,
    formulas,
    loadDemoProgressData,
  } = useStudy();

  // 과목별 정답률 분석
  const subjectAnalysis = useMemo(() => {
    return SUBJECTS.map((sub) => {
      const qIds = new Set(
        publishedQuestions.filter((q) => q.subjectId === sub.id).map((q) => q.id)
      );
      const subAttempts = attempts.filter((a) => qIds.has(a.questionId));
      const correct = subAttempts.filter((a) => a.isCorrect).length;
      const accuracy =
        subAttempts.length > 0 ? Math.round((correct / subAttempts.length) * 100) : 0;

      const subLessons = publishedLessons.filter((l) => l.subjectId === sub.id);
      const doneCount = subLessons.filter((l) => progress[l.id]?.status === 'completed').length;

      return {
        ...sub,
        attemptCount: subAttempts.length,
        correctCount: correct,
        accuracy,
        lessonDone: doneCount,
        lessonTotal: subLessons.length,
      };
    });
  }, [publishedQuestions, publishedLessons, attempts, progress]);

  // 단원별 취약도 계산 (풀이 이력이 있는 단원 중 정답률 낮은 순 정렬)
  const weakLessons = useMemo(() => {
    return publishedLessons
      .map((lesson) => {
        const lQIds = new Set(
          publishedQuestions.filter((q) => q.lessonId === lesson.id).map((q) => q.id)
        );
        const lAtts = attempts.filter((a) => lQIds.has(a.questionId));
        const correct = lAtts.filter((a) => a.isCorrect).length;
        const acc = lAtts.length > 0 ? Math.round((correct / lAtts.length) * 100) : null;
        return {
          lesson,
          attemptCount: lAtts.length,
          accuracy: acc,
        };
      })
      .filter((x) => x.accuracy !== null && x.accuracy < 80)
      .sort((a, b) => (a.accuracy ?? 100) - (b.accuracy ?? 100))
      .slice(0, 6);
  }, [publishedLessons, publishedQuestions, attempts]);

  const getLessonPath = (subjectId: string, lessonId: string) => {
    if (subjectId === 'math-basics') return `/start/math-basics?lesson=${lessonId}`;
    if (subjectId === 'electricity-basics') return `/start/electricity-basics?lesson=${lessonId}`;
    return `/study/${subjectId}?lesson=${lessonId}`;
  };

  const chronologicalExams = [...examResults].reverse();

  return (
    <div className="space-y-8">
      <div className="rounded-3xl blueprint-grid text-white p-6 sm:p-8 border border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono-tech font-bold px-2.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-400/30">
            LEARNING ANALYTICS
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-bold mt-2">
            학습 통계 · 과목별 정답률 및 취약 단원 분석
          </h1>
          <p className="text-sm text-slate-300 mt-1">
            단순히 많이 푸는 것보다 내가 자주 틀리는 취약 단원을 골라 복습하는 것이 필기 합격의 지름길입니다.
          </p>
        </div>

        {attempts.length === 0 && examResults.length === 0 && (
          <button
            type="button"
            onClick={loadDemoProgressData}
            className="px-4 py-3 rounded-2xl bg-teal-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>샘플 통계 데이터 불러오기</span>
          </button>
        )}
      </div>

      {/* 상단 요약 + 모의고사 점수 추이 그래프 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-teal-600" />
              실전 CBT 모의고사 점수 추이 (목표: {examStandard.recommendedTargetScore}점 안정권)
            </h2>
          </div>

          {chronologicalExams.length === 0 ? (
            <div className="p-10 rounded-2xl bg-slate-50 border border-dashed border-slate-300 text-center space-y-2">
              <Award className="w-8 h-8 text-slate-400 mx-auto" />
              <p className="text-sm font-semibold text-slate-700">응시한 모의고사 기록이 아직 없습니다</p>
              <Link to="/cbt" className="inline-block text-xs font-bold text-blue-700 underline">
                실전 CBT 모의고사 응시하러 가기 →
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200">
                <svg viewBox="0 0 460 190" className="w-full h-auto">
                  {/* 70점 안정권 가이드선 */}
                  <line x1="40" y1={160 - 70 * 1.3} x2="435" y2={160 - 70 * 1.3} stroke="#0d9488" strokeDasharray="5 4" strokeWidth="1.5" />
                  <text x="435" y={155 - 70 * 1.3} textAnchor="end" fill="#0f766e" fontSize="10" fontWeight="700">
                    권장 목표 70점
                  </text>

                  {/* 60점 합격 기준선 */}
                  <line x1="40" y1={160 - 60 * 1.3} x2="435" y2={160 - 60 * 1.3} stroke="#f59e0b" strokeDasharray="4 4" strokeWidth="1.5" />
                  <text x="435" y={172 - 60 * 1.3} textAnchor="end" fill="#b45309" fontSize="10" fontWeight="700">
                    합격선 60점
                  </text>

                  {/* 막대 및 점수 표시 */}
                  {chronologicalExams.slice(-6).map((ex, i, arr) => {
                    const slotW = 360 / Math.max(1, arr.length);
                    const cx = 65 + i * slotW;
                    const barH = Math.max(8, ex.score * 1.3);
                    const y = 160 - barH;
                    const color =
                      ex.score >= examStandard.recommendedTargetScore
                        ? '#0d9488'
                        : ex.score >= examStandard.passingScore
                          ? '#f59e0b'
                          : '#e11d48';

                    return (
                      <g key={ex.id}>
                        <rect x={cx - 18} y={y} width="36" height={barH} rx="6" fill={color} />
                        <text x={cx} y={y - 6} textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="800">
                          {ex.score}점
                        </text>
                        <text x={cx} y="178" textAnchor="middle" fill="#64748b" fontSize="10">
                          {i + 1}회차
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
              <p className="text-xs text-slate-500">
                ※ 실전 컨디션 변동을 대비하기 위해 모의고사에서 반복적으로 70점 이상을 확보한 뒤 시험에 응시하는 것을 권장합니다.
              </p>
            </div>
          )}
        </div>

        {/* 공식 암기 & 누적 풀이 지표 */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-6 space-y-5">
          <h2 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-amber-500" />
            과목별 누적 문제 정답률
          </h2>

          <div className="space-y-3.5">
            {subjectAnalysis.map((s) => (
              <div key={s.id} className="space-y-1.5">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-800">{s.name}</span>
                  <span className="font-mono-tech text-slate-600">
                    {s.attemptCount > 0
                      ? `${s.accuracy}% (${s.correctCount}/${s.attemptCount}문항)`
                      : '풀이 전'}
                  </span>
                </div>
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      s.accuracy >= 70
                        ? 'bg-teal-600'
                        : s.accuracy >= 50
                          ? 'bg-amber-500'
                          : 'bg-rose-500'
                    }`}
                    style={{ width: `${s.attemptCount > 0 ? Math.max(6, s.accuracy) : 0}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="font-bold text-slate-700">핵심 공식 암기 완료 현황</span>
            <span className="font-mono-tech font-bold text-teal-800 bg-teal-50 px-2.5 py-1 rounded">
              {masteredFormulaIds.length} / {formulas.length} 공식 마스터
            </span>
          </div>
        </div>
      </div>

      {/* 단원별 취약 영역 집중 처방 */}
      <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-rose-600" />
          <h2 className="font-display text-xl font-bold text-slate-900">
            우선 보완이 필요한 취약 단원 추천
          </h2>
        </div>

        {weakLessons.length === 0 ? (
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-slate-600">
            현재 정답률 80% 미만으로 기록된 취약 단원이 없습니다! 문제은행과 CBT를 풀면 취약 단원이 자동으로 진단됩니다.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {weakLessons.map(({ lesson, accuracy, attemptCount }) => (
              <div
                key={lesson.id}
                className="p-4 rounded-2xl bg-rose-50/60 border border-rose-200 flex items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="text-xs font-mono-tech font-bold text-rose-800">
                    정답률 {accuracy}% (풀이 {attemptCount}회)
                  </div>
                  <div className="font-bold text-sm text-slate-900">{lesson.chapterTitle}</div>
                  <div className="text-xs text-slate-600 truncate max-w-xs">{lesson.title}</div>
                </div>
                <Link
                  to={getLessonPath(lesson.subjectId, lesson.id)}
                  className="shrink-0 px-3.5 py-2 rounded-xl bg-[#0b192c] text-amber-300 text-xs font-bold flex items-center gap-1"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>복습하기</span>
                </Link>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
