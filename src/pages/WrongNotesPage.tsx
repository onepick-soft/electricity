import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bookmark,
  BookOpen,
  Calculator,
  CheckCircle2,
  FileWarning,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { SUBJECTS } from '../data';
import { useStudy } from '../context/StudyContext';

export const WrongNotesPage: React.FC = () => {
  const {
    wrongAnswers,
    publishedQuestions,
    publishedLessons,
    formulas,
    bookmarks,
    recordQuestionAttempt,
    toggleWrongResolved,
    toggleBookmark,
  } = useStudy();

  const [activeTab, setActiveTab] = useState<'wrong' | 'bookmarks'>('wrong');
  const [statusFilter, setStatusFilter] = useState<'unresolved' | 'all' | 'resolved'>('unresolved');
  const [retryChoices, setRetryChoices] = useState<Record<string, number>>({});

  const wrongEntries = Object.values(wrongAnswers)
    .filter((w) => {
      if (statusFilter === 'unresolved') return !w.resolved;
      if (statusFilter === 'resolved') return w.resolved;
      return true;
    })
    .sort((a, b) => b.wrongCount - a.wrongCount);

  const getLessonPath = (subjectId: string, lessonId: string) => {
    if (subjectId === 'math-basics') return `/start/math-basics?lesson=${lessonId}`;
    if (subjectId === 'electricity-basics') return `/start/electricity-basics?lesson=${lessonId}`;
    return `/study/${subjectId}?lesson=${lessonId}`;
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs font-mono-tech font-bold px-2.5 py-0.5 rounded bg-rose-600 text-white">
              PERSONALIZED REVIEW LAB
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1.5">
              개인별 오답노트 & 북마크 복습실
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              동일 문제의 반복 오답 횟수와 마지막 풀이일을 추적하며, 재도전에 성공하면 해결 완료로 전환됩니다.
            </p>
          </div>

          <div className="flex gap-2 bg-slate-100 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => setActiveTab('wrong')}
              className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'wrong'
                  ? 'bg-[#0b192c] text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FileWarning className="w-3.5 h-3.5" />
              <span>오답노트 ({Object.keys(wrongAnswers).length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('bookmarks')}
              className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'bookmarks'
                  ? 'bg-[#0b192c] text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>내 북마크 ({bookmarks.length})</span>
            </button>
          </div>
        </div>

        {activeTab === 'wrong' && (
          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setStatusFilter('unresolved')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                statusFilter === 'unresolved'
                  ? 'bg-rose-600 text-white'
                  : 'bg-slate-100 text-slate-700'
              }`}
            >
              미해결 오답 집중 보기
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter('resolved')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                statusFilter === 'resolved'
                  ? 'bg-teal-700 text-white'
                  : 'bg-slate-100 text-slate-700'
              }`}
            >
              해결 완료한 문항
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                statusFilter === 'all'
                  ? 'bg-slate-800 text-white'
                  : 'bg-slate-100 text-slate-700'
              }`}
            >
              전체 오답 이력
            </button>
          </div>
        )}
      </div>

      {/* 오답노트 목록 */}
      {activeTab === 'wrong' ? (
        wrongEntries.length === 0 ? (
          <div className="p-10 rounded-3xl bg-white border border-slate-200 text-center space-y-3">
            <CheckCircle2 className="w-10 h-10 text-teal-600 mx-auto" />
            <div className="font-display text-lg font-bold text-slate-900">
              현재 해당 조건의 오답 문항이 없습니다!
            </div>
            <p className="text-xs text-slate-500">
              문제은행이나 실전 CBT에서 틀린 문항이 생기면 이곳에 자동으로 차곡차곡 모입니다.
            </p>
            <Link
              to="/quiz"
              className="inline-block px-5 py-2.5 rounded-xl bg-[#0b192c] text-white text-xs font-bold"
            >
              문제은행 풀러 가기 →
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {wrongEntries.map((entry) => {
              const q = publishedQuestions.find((item) => item.id === entry.questionId);
              if (!q) return null;
              const subName = SUBJECTS.find((s) => s.id === q.subjectId)?.shortName;
              const retried = retryChoices[q.id];
              const isRetryDone = retried !== undefined;
              const isRetryCorrect = retried === q.answerIndex;

              return (
                <div
                  key={q.id}
                  className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4 shadow-2xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-mono-tech font-bold px-2.5 py-0.5 rounded bg-rose-100 text-rose-900">
                        누적 오답 {entry.wrongCount}회
                      </span>
                      <span className="px-2 py-0.5 rounded bg-slate-900 text-white font-bold">
                        {subName}
                      </span>
                      <span className="text-slate-600 font-semibold">{q.chapterTitle}</span>
                      <span className="text-slate-400 font-mono-tech">
                        마지막 오답일: {entry.lastWrongAt.slice(0, 10)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleWrongResolved(q.id)}
                        className={`px-3 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                          entry.resolved
                            ? 'bg-teal-100 border-teal-400 text-teal-900'
                            : 'bg-slate-50 border-slate-200 text-slate-600'
                        }`}
                      >
                        {entry.resolved ? '✓ 복습 해결됨' : '수동 해결 표시'}
                      </button>
                    </div>
                  </div>

                  <h3 className="font-bold text-base sm:text-lg text-slate-900">{q.question}</h3>

                  {/* 즉시 재도전 보기 */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.choices.map((choice, cIdx) => {
                      let cls = 'bg-slate-50 border-slate-200 text-slate-800 hover:border-slate-400';
                      if (isRetryDone) {
                        if (q.answerIndex === cIdx) {
                          cls = 'bg-teal-50 border-teal-500 text-teal-950 font-bold';
                        } else if (retried === cIdx) {
                          cls = 'bg-rose-50 border-rose-500 text-rose-950';
                        }
                      }
                      return (
                        <button
                          key={choice}
                          type="button"
                          onClick={() => {
                            setRetryChoices((prev) => ({ ...prev, [q.id]: cIdx }));
                            recordQuestionAttempt(q.id, cIdx, 'retry');
                          }}
                          className={`p-3.5 rounded-xl border text-left text-sm font-semibold transition cursor-pointer ${cls}`}
                        >
                          <strong className="font-mono-tech mr-2">{cIdx + 1}.</strong>
                          {choice}
                        </button>
                      );
                    })}
                  </div>

                  {isRetryDone && (
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5 text-sm">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <strong className={isRetryCorrect ? 'text-teal-800' : 'text-rose-800'}>
                          {isRetryCorrect
                            ? '🎉 재도전 정답! 자동으로 [해결 완료] 상태가 되었습니다!'
                            : `아쉽습니다! 정답은 ${q.answerIndex + 1}번입니다. 아래 개념 강의를 꼭 복습해 보세요.`}
                        </strong>
                        <button
                          type="button"
                          onClick={() =>
                            setRetryChoices((prev) => {
                              const copy = { ...prev };
                              delete copy[q.id];
                              return copy;
                            })
                          }
                          className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-slate-950 cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" /> 다시 가리고 풀기
                        </button>
                      </div>
                      <p className="text-slate-700">{q.explanationSummary}</p>
                    </div>
                  )}

                  {/* 관련 강의 및 공식 연결 바 */}
                  <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-2">
                    <Link
                      to={getLessonPath(q.subjectId, q.lessonId)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0b192c] text-amber-300 text-xs font-bold"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>관련 개념 강의로 이동</span>
                    </Link>
                    {q.formulaId && (
                      <Link
                        to="/formula"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 text-slate-800 text-xs font-bold hover:bg-slate-200"
                      >
                        <Calculator className="w-3.5 h-3.5 text-teal-600" />
                        <span>관련 공식 사전 보기</span>
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )
      ) : (
        /* 북마크 보관함 탭 */
        <div className="space-y-4">
          {bookmarks.length === 0 ? (
            <div className="p-10 rounded-3xl bg-white border border-slate-200 text-center text-sm text-slate-500">
              아직 북마크한 강의·공식·문제가 없습니다. 헷갈리는 항목에서 [북마크] 버튼을 눌러 저장해 보세요!
            </div>
          ) : (
            bookmarks.map((bm) => {
              let title = '';
              let desc = '';
              let linkTo = '/';

              if (bm.targetType === 'lesson') {
                const l = publishedLessons.find((x) => x.id === bm.targetId);
                if (!l) return null;
                title = `[강의] ${l.chapterTitle} - ${l.title}`;
                desc = l.oneLinePlain;
                linkTo = getLessonPath(l.subjectId, l.id);
              } else if (bm.targetType === 'formula') {
                const f = formulas.find((x) => x.id === bm.targetId);
                if (!f) return null;
                title = `[공식] ${f.name}`;
                desc = f.plainExpression;
                linkTo = '/formula';
              } else {
                const q = publishedQuestions.find((x) => x.id === bm.targetId);
                if (!q) return null;
                title = `[문제] ${q.chapterTitle}`;
                desc = q.question;
                linkTo = '/quiz';
              }

              return (
                <div
                  key={bm.id}
                  className="p-5 rounded-2xl bg-white border border-slate-200 flex flex-wrap items-center justify-between gap-4"
                >
                  <div className="space-y-1 max-w-2xl">
                    <div className="font-bold text-slate-900 text-sm sm:text-base">{title}</div>
                    <p className="text-xs text-slate-600">{desc}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      to={linkTo}
                      className="px-3.5 py-2 rounded-xl bg-[#0b192c] text-white text-xs font-bold"
                    >
                      바로가기 →
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleBookmark(bm.targetType, bm.targetId)}
                      className="p-2 rounded-xl bg-slate-100 hover:bg-rose-100 text-slate-500 hover:text-rose-700 cursor-pointer"
                      title="북마크 해제"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
};
