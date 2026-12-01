import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bookmark,
  BookOpen,
  Calculator,
  CheckCircle2,
  Filter,
  Shuffle,
  XCircle,
} from 'lucide-react';
import { Difficulty } from '../types';
import { SUBJECTS } from '../data';
import { useStudy } from '../context/StudyContext';
import { TermText } from '../components/TermText';

export const QuizBankPage: React.FC = () => {
  const {
    publishedQuestions,
    wrongAnswers,
    recordQuestionAttempt,
    toggleBookmark,
    isBookmarked,
  } = useStudy();

  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | Difficulty>('all');
  const [onlyWrong, setOnlyWrong] = useState(false);
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState<number>(0);

  // 현재 화면 답안 기록
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const filteredQuestions = useMemo(() => {
    let list = publishedQuestions.filter((q) => {
      if (subjectFilter !== 'all' && q.subjectId !== subjectFilter) return false;
      if (difficultyFilter !== 'all' && q.difficulty !== difficultyFilter) return false;
      if (onlyWrong && !wrongAnswers[q.id]) return false;
      if (onlyBookmarked && !isBookmarked('question', q.id)) return false;
      return true;
    });

    if (shuffleSeed > 0) {
      list = [...list].sort((a, b) => {
        const ha = (a.id.charCodeAt(a.id.length - 1) * shuffleSeed) % 97;
        const hb = (b.id.charCodeAt(b.id.length - 1) * shuffleSeed) % 97;
        return ha - hb;
      });
    }
    return list;
  }, [
    publishedQuestions,
    subjectFilter,
    difficultyFilter,
    onlyWrong,
    onlyBookmarked,
    shuffleSeed,
    wrongAnswers,
    isBookmarked,
  ]);

  const getLessonPath = (subjectId: string, lessonId: string) => {
    if (subjectId === 'math-basics') return `/start/math-basics?lesson=${lessonId}`;
    if (subjectId === 'electricity-basics') return `/start/electricity-basics?lesson=${lessonId}`;
    return `/study/${subjectId}?lesson=${lessonId}`;
  };

  const solvedCount = Object.keys(answers).length;
  const correctCount = Object.entries(answers).filter(([qId, ans]) => {
    const q = publishedQuestions.find((item) => item.id === qId);
    return q && q.answerIndex === ans;
  }).length;

  return (
    <div className="space-y-6">
      {/* 헤더 */}
      <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-2xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs font-mono-tech font-bold px-2.5 py-0.5 rounded bg-[#0b192c] text-amber-300">
              QUESTION BANK · 학습 모드
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-1.5">
              과목·단원별 문제은행 ({filteredQuestions.length}문항)
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              보기를 선택하면 즉시 정답·해설이 열리며, 틀린 문제는 오답노트에 자동 등록되고 관련 개념 강의로 바로 연결됩니다.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 px-4 py-3 rounded-2xl">
            <div className="text-right">
              <div className="text-xs text-slate-500">이번 세션 정답 현황</div>
              <div className="font-mono-tech font-bold text-lg text-slate-900">
                {correctCount} / {solvedCount} 문항 정답
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setAnswers({});
                setShuffleSeed((s) => s + 1);
              }}
              className="px-3 py-2 rounded-xl bg-[#0b192c] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5 text-amber-400" />
              <span>랜덤 섞기·초기화</span>
            </button>
          </div>
        </div>

        {/* 다중 필터 바 */}
        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-slate-500 flex items-center gap-1 mr-1">
            <Filter className="w-3.5 h-3.5" /> 과목:
          </span>
          <button
            type="button"
            onClick={() => setSubjectFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
              subjectFilter === 'all' ? 'bg-[#0b192c] text-white' : 'bg-slate-100 text-slate-700'
            }`}
          >
            전체 ({publishedQuestions.length})
          </button>
          {SUBJECTS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSubjectFilter(s.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                subjectFilter === s.id ? 'bg-[#0b192c] text-white' : 'bg-slate-100 text-slate-700'
              }`}
            >
              {s.shortName}
            </button>
          ))}

          <span className="mx-1 text-slate-300">|</span>

          {(['all', '기초', '표준', '실전'] as const).map((diff) => (
            <button
              key={diff}
              type="button"
              onClick={() => setDifficultyFilter(diff)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                difficultyFilter === diff
                  ? 'bg-amber-500 text-slate-950'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              {diff === 'all' ? '난이도 전체' : diff}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setOnlyWrong(!onlyWrong)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
              onlyWrong
                ? 'bg-rose-600 text-white border-rose-600'
                : 'bg-white text-slate-700 border-slate-200'
            }`}
          >
            오답 이력만
          </button>

          <button
            type="button"
            onClick={() => setOnlyBookmarked(!onlyBookmarked)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
              onlyBookmarked
                ? 'bg-amber-100 text-amber-950 border-amber-400'
                : 'bg-white text-slate-700 border-slate-200'
            }`}
          >
            북마크 문항만
          </button>
        </div>
      </div>

      {/* 문제 카드 리스트 */}
      {filteredQuestions.length === 0 ? (
        <div className="p-10 rounded-3xl bg-white border border-slate-200 text-center text-slate-500 text-sm">
          선택하신 필터 조건에 해당하는 문항이 없습니다. 필터를 완화해 보세요!
        </div>
      ) : (
        <div className="space-y-4">
          {filteredQuestions.map((q, idx) => {
            const selected = answers[q.id];
            const isSolved = selected !== undefined;
            const isCorrect = selected === q.answerIndex;
            const bmarked = isBookmarked('question', q.id);
            const subObj = SUBJECTS.find((s) => s.id === q.subjectId);

            return (
              <div
                key={q.id}
                className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-2xs space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-mono-tech font-bold px-2.5 py-0.5 rounded bg-slate-900 text-white">
                      #{idx + 1} · {subObj?.shortName}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold">
                      {q.chapterTitle}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-900 border border-amber-200 font-mono-tech">
                      난이도: {q.difficulty}
                    </span>
                    <span className="text-slate-400 hidden sm:inline">
                      [{q.sourceTag} · {q.reviewStatus}]
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleBookmark('question', q.id)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold border flex items-center gap-1 cursor-pointer ${
                      bmarked
                        ? 'bg-amber-100 border-amber-400 text-amber-900'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <Bookmark className="w-3.5 h-3.5 fill-current" />
                    <span>{bmarked ? '북마크됨' : '자신 없는 문제 북마크'}</span>
                  </button>
                </div>

                <h3 className="font-bold text-base sm:text-lg text-slate-900 leading-snug">
                  <TermText text={q.question} />
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {q.choices.map((choice, cIdx) => {
                    const isThisSelected = selected === cIdx;
                    const isThisAnswer = q.answerIndex === cIdx;

                    let style = 'bg-slate-50 border-slate-200 text-slate-800 hover:border-slate-400';
                    let statusTag = '';

                    if (isSolved) {
                      if (isThisAnswer) {
                        style = 'bg-teal-50 border-teal-500 text-teal-950 ring-1 ring-teal-500';
                        statusTag = '[정답 ✓]';
                      } else if (isThisSelected) {
                        style = 'bg-rose-50 border-rose-500 text-rose-950';
                        statusTag = '[오답 ✕]';
                      } else {
                        style = 'bg-slate-50/50 border-slate-200 text-slate-400';
                      }
                    }

                    return (
                      <button
                        key={choice}
                        type="button"
                        onClick={() => {
                          if (isSolved) return;
                          setAnswers((prev) => ({ ...prev, [q.id]: cIdx }));
                          recordQuestionAttempt(q.id, cIdx, 'quiz');
                        }}
                        className={`p-3.5 rounded-xl border text-left text-sm font-semibold transition flex items-center justify-between gap-2 cursor-pointer ${style}`}
                      >
                        <span>
                          <strong className="font-mono-tech mr-2">{cIdx + 1}.</strong>
                          {choice}
                        </span>
                        {statusTag && (
                          <span className="text-xs font-mono-tech font-bold shrink-0">
                            {statusTag}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* 해설 및 강의·공식 직행 연결 영역 (기획서 2장 "문제와 강의 연결" 핵심 구현) */}
                {isSolved && (
                  <div
                    className={`p-4 sm:p-5 rounded-2xl border space-y-3 animate-rise ${
                      isCorrect
                        ? 'bg-teal-50/80 border-teal-300'
                        : 'bg-rose-50/80 border-rose-300'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="font-bold text-sm flex items-center gap-1.5">
                        {isCorrect ? (
                          <>
                            <CheckCircle2 className="w-4 h-4 text-teal-700" />
                            <span className="text-teal-950">[정답 ✓] 정답은 {q.answerIndex + 1}번입니다!</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4 text-rose-700" />
                            <span className="text-rose-950">
                              [오답 ✕] 정답은 {q.answerIndex + 1}번입니다 (오답노트에 자동 저장됨)
                            </span>
                          </>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <Link
                          to={getLessonPath(q.subjectId, q.lessonId)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0b192c] text-amber-300 text-xs font-bold hover:bg-slate-800"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>해당 개념 강의 바로가기</span>
                        </Link>
                        {q.formulaId && (
                          <Link
                            to="/formula"
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-slate-800 text-xs font-bold hover:bg-slate-50"
                          >
                            <Calculator className="w-3.5 h-3.5 text-teal-600" />
                            <span>관련 공식 확인</span>
                          </Link>
                        )}
                      </div>
                    </div>

                    <p className="text-sm text-slate-800 leading-relaxed">
                      <TermText text={q.explanationSummary} />
                    </p>

                    {q.calculationSteps && (
                      <div className="p-3 rounded-xl bg-white/90 border border-slate-200 space-y-1 text-xs font-mono-tech text-slate-800">
                        {q.calculationSteps.map((st) => (
                          <div key={st.stepLabel}>
                            <strong className="text-slate-950">{st.stepLabel}:</strong> {st.detail}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
