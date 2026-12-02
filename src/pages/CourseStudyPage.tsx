import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  HelpCircle,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  Target,
  XCircle,
} from 'lucide-react';
import { SubjectSlug } from '../types';
import { SUBJECTS } from '../data';
import { useStudy } from '../context/StudyContext';
import { ElectricVisualizer } from '../components/ElectricVisualizers';
import { MathFormula } from '../components/MathFormula';
import { MagicTriangleSvg } from '../components/MagicTriangleSvg';
import { StepSolverCard } from '../components/StepSolverCard';
import { TermText } from '../components/TermText';

interface CourseStudyPageProps {
  subjectId: SubjectSlug;
}

// 기획서 5장 9단계 강의·학습 콘텐츠 템플릿 완벽 구현 플레이어
export const CourseStudyPage: React.FC<CourseStudyPageProps> = ({ subjectId }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const tabContainerRef = useRef<HTMLDivElement | null>(null);
  const activeTabRef = useRef<HTMLButtonElement | null>(null);
  const {
    publishedLessons,
    publishedQuestions,
    progress,
    completeLesson,
    setLastLessonId,
    recordQuestionAttempt,
    toggleBookmark,
    isBookmarked,
  } = useStudy();

  const subject = SUBJECTS.find((s) => s.id === subjectId)!;
  const lessons = publishedLessons
    .filter((l) => l.subjectId === subjectId)
    .sort((a, b) => a.chapterOrder - b.chapterOrder);

  const queryLessonId = searchParams.get('lesson');
  const activeLesson =
    lessons.find((l) => l.id === queryLessonId) ?? lessons[0];

  // 확인 문제 선택 답안 상태
  const [selectedChoices, setSelectedChoices] = useState<Record<string, number>>({});

  useEffect(() => {
    if (activeLesson) {
      setLastLessonId(activeLesson.id);
      setSelectedChoices({});
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [activeLesson?.id]);

  if (!activeLesson) {
    return (
      <div className="p-8 rounded-2xl bg-white border border-slate-200 text-center">
        현재 공개된 강의 콘텐츠가 없습니다. 관리자 화면에서 공개 상태를 확인해 주세요.
      </div>
    );
  }

  const checkQuestions = publishedQuestions.filter((q) =>
    activeLesson.checkQuestionIds.includes(q.id)
  );

  const completedInSubject = lessons.filter((l) => progress[l.id]?.status === 'completed').length;
  const subjectPct = Math.round((completedInSubject / lessons.length) * 100);
  const currentDone = progress[activeLesson.id];
  const bookmarkedLesson = isBookmarked('lesson', activeLesson.id);

  const activeLessonId = activeLesson?.id;

  // 선택된 단원 탭이 가로 스크롤 영역 안에서 항상 중앙에 보이도록 자동 스크롤
  useEffect(() => {
    const container = tabContainerRef.current;
    const activeTab = activeTabRef.current;
    if (!container || !activeTab) return;

    const targetLeft =
      activeTab.offsetLeft - container.clientWidth / 2 + activeTab.clientWidth / 2;
    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth',
    });
  }, [activeLessonId]);

  const findNextLessonRoute = (nextId?: string) => {
    if (!nextId) return '/quiz';
    const nextObj = publishedLessons.find((l) => l.id === nextId);
    if (!nextObj) return '/quiz';
    if (nextObj.subjectId === 'math-basics') return `/start/math-basics?lesson=${nextObj.id}`;
    if (nextObj.subjectId === 'electricity-basics')
      return `/start/electricity-basics?lesson=${nextObj.id}`;
    return `/study/${nextObj.subjectId}?lesson=${nextObj.id}`;
  };

  return (
    <div className="space-y-6">
      {/* 과목 헤더 & 진도 바 */}
      <div className="rounded-3xl bg-white border border-slate-200 p-5 sm:p-6 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`text-xs font-mono-tech font-bold px-2.5 py-0.5 rounded ${
                  subject.category === 'prerequisite'
                    ? 'bg-amber-500 text-slate-950'
                    : 'bg-[#0b192c] text-white'
                }`}
              >
                {subject.badgeText}
              </span>
              {activeLesson.kecVerified && (
                <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded bg-teal-100 text-teal-900 border border-teal-300">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  최신 KEC 기준 검수 완료
                </span>
              )}
              <span className="text-xs text-slate-400 font-mono-tech">
                최종 검수일: {activeLesson.lastUpdated}
              </span>
            </div>
            <h1 className="font-display text-2xl font-bold text-slate-900 mt-1.5">
              {subject.name} · 단계별 집중 강의실
            </h1>
          </div>

          <div className="text-right">
            <div className="text-xs font-bold text-slate-500">
              과목 진도: {completedInSubject}/{lessons.length}단원 ({subjectPct}%)
            </div>
            <div className="w-44 h-2.5 bg-slate-100 rounded-full overflow-hidden mt-1">
              <div
                className="h-full bg-teal-600 transition-all duration-500"
                style={{ width: `${subjectPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* 단원 탭 네비게이션 */}
        <div ref={tabContainerRef} className="relative flex gap-2 overflow-x-auto pb-1">
          {lessons.map((item) => {
            const isCurrent = item.id === activeLesson.id;
            const isDone = progress[item.id]?.status === 'completed';
            return (
              <button
                key={item.id}
                ref={isCurrent ? activeTabRef : null}
                type="button"
                onClick={() => setSearchParams({ lesson: item.id })}
                className={`shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 cursor-pointer ${
                  isCurrent
                    ? 'bg-[#0b192c] text-white border-[#0b192c] shadow-xs'
                    : isDone
                      ? 'bg-teal-50 text-teal-900 border-teal-300 hover:bg-teal-100'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {isDone && <CheckCircle2 className="w-3.5 h-3.5 text-teal-500 shrink-0" />}
                <span>{item.chapterTitle}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 메인 9단계 표준 강의 본문 */}
      <article className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
        {/* 강의 타이틀 바 */}
        <div className="bg-[#0b192c] text-white p-6 sm:p-8 flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="text-xs font-mono-tech text-amber-300 font-semibold">
              {activeLesson.chapterTitle} · 권장 학습시간 {activeLesson.durationMinutes}분
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold leading-snug">
              {activeLesson.title}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => toggleBookmark('lesson', activeLesson.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition cursor-pointer ${
                bookmarkedLesson
                  ? 'bg-amber-500 text-slate-950 border-amber-400'
                  : 'bg-white/10 text-white border-white/20 hover:bg-white/15'
              }`}
            >
              <Bookmark className="w-4 h-4 fill-current" />
              <span>{bookmarkedLesson ? '북마크됨' : '강의 북마크'}</span>
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-9">
          {/* [1단계] 오늘 배울 내용 */}
          <section className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono-tech font-bold text-slate-700">
              <Target className="w-4 h-4 text-amber-600" />
              STEP 01 · 오늘 배울 학습 목표
            </div>
            <ul className="space-y-1.5">
              {activeLesson.goals.map((g) => (
                <li key={g} className="text-sm sm:text-base font-semibold text-slate-800 flex items-start gap-2">
                  <span className="text-teal-600 font-bold mt-0.5">✓</span>
                  <span>{g}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* [2단계] 한 문장 쉬운 설명 (전문용어보다 쉬운 말 먼저!) */}
          <section className="p-6 rounded-2xl bg-amber-50/90 border-l-4 border-amber-500 space-y-2">
            <div className="text-xs font-mono-tech font-bold text-amber-900 flex items-center gap-1.5">
              <Lightbulb className="w-4 h-4 text-amber-600" />
              STEP 02 · 초보자 눈높이 한 문장 설명
            </div>
            <p className="font-display text-lg sm:text-xl font-bold text-slate-900 leading-relaxed">
              “<TermText text={activeLesson.oneLinePlain} />”
            </p>
          </section>

          {/* [3단계] 그림·비유 설명 + 인터랙티브 시각화 */}
          <section className="space-y-4">
            <div className="text-xs font-mono-tech font-bold text-slate-500 uppercase">
              STEP 03 · 일상 비유 & 그림으로 배우는 원리
            </div>
            <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-2">
              <h3 className="font-display text-lg font-bold text-slate-900">
                💡 {activeLesson.analogyTitle}
              </h3>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                <TermText text={activeLesson.analogyBody} />
              </p>
            </div>
            <ElectricVisualizer
              type={activeLesson.visualizer}
              caption={activeLesson.diagramCaption}
            />
            {activeLesson.referenceImages && activeLesson.referenceImages.length > 0 && (
              <div
                className={`grid gap-4 ${
                  activeLesson.referenceImages.length >= 2 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
                }`}
              >
                {activeLesson.referenceImages.map((img) => (
                  <figure
                    key={img.src}
                    className="rounded-2xl bg-slate-50 border border-slate-200 overflow-hidden shadow-2xs flex flex-col"
                  >
                    <div className="px-4 py-2.5 bg-[#0b192c] text-white flex items-center justify-between gap-2">
                      <span className="text-xs sm:text-sm font-display font-bold text-amber-300">
                        🖼️ {img.title}
                      </span>
                      {img.source && (
                        <span className="text-[10px] font-mono-tech text-slate-400 shrink-0">
                          {img.source}
                        </span>
                      )}
                    </div>
                    <div className="bg-white p-4 sm:p-5 flex items-center justify-center flex-1">
                      <img
                        src={img.src}
                        alt={img.title}
                        loading="lazy"
                        className="max-h-56 sm:max-h-64 w-auto object-contain select-none"
                      />
                    </div>
                    <figcaption className="px-4 py-3 bg-slate-50 border-t border-slate-200 text-xs sm:text-sm text-slate-700 leading-relaxed">
                      <TermText text={img.caption} />
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}
          </section>

          {/* [4단계] 핵심 전공 개념 (쉬운 옆 설명 병행) */}
          <section className="space-y-4">
            <div className="text-xs font-mono-tech font-bold text-slate-500 uppercase">
              STEP 04 · 시험에 나오는 정확한 핵심 개념 정리
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeLesson.coreConcepts.map((cc) => (
                <div
                  key={cc.term}
                  className={`p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 ${
                    cc.image ? 'md:col-span-2' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-display font-bold text-base text-slate-900">{cc.term}</h4>
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-900">
                      쉬운 뜻: {cc.easyHint}
                    </span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    <TermText text={cc.definition} />
                  </p>
                  {cc.image && (
                    <div className="rounded-xl overflow-hidden border border-slate-200 bg-white p-2 shadow-2xs">
                      <img
                        src={cc.image.src}
                        alt={cc.image.alt}
                        loading="lazy"
                        className="w-full h-auto rounded-lg object-contain select-none"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* [5단계] 공식·암기 사항 (기호, 단위, 조건, 자주 하는 실수) */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono-tech font-bold text-slate-500 uppercase">
                STEP 05 · 필수 공식 · 단위 · 자주 하는 실수 주의보
              </span>
              <Link
                to={`/formula?mode=flashcard&lesson=${activeLesson.id}&subject=${activeLesson.subjectId}`}
                state={{ fromLabel: `${subject.name} · ${activeLesson.chapterTitle}` }}
                className="text-xs font-bold text-blue-700 hover:underline"
              >
                공식 사전에서 암기카드로 보기 →
              </Link>
            </div>

            {activeLesson.formulaNotes.map((fn) => (
              <div
                key={fn.title}
                className="rounded-2xl border-2 border-slate-200 bg-white p-5 sm:p-6 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-display font-bold text-base sm:text-lg text-slate-900">
                    📐 {fn.title}
                  </h4>
                  <span className="font-mono-tech text-xs font-bold px-2.5 py-1 rounded bg-slate-100 text-slate-800">
                    {fn.plainFormula}
                  </span>
                </div>

                {fn.latex && (
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center">
                    <MathFormula latex={fn.latex} />
                  </div>
                )}

                {fn.triangle && (
                  <MagicTriangleSvg
                    triangle={fn.triangle}
                    title={`도형으로 1초 암기 · ${fn.title}`}
                  />
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
                  <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-200 text-slate-800">
                    <strong className="text-blue-950 block mb-1">기호 · 단위 · 적용 조건</strong>
                    <p>{fn.unitsAndSymbols}</p>
                    <p className="text-xs text-slate-600 mt-1">적용 조건: {fn.condition}</p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-rose-50/80 border border-rose-200 text-slate-800">
                    <strong className="text-rose-900 flex items-center gap-1 mb-1">
                      <AlertTriangle className="w-4 h-4 text-rose-600" />
                      초보자 단골 실수 주의!
                    </strong>
                    <p>{fn.commonMistake}</p>
                  </div>
                </div>
              </div>
            ))}
          </section>

          {/* [6단계] 따라 하기 예제 (6단계 계산 분해) */}
          <section className="space-y-3">
            <div className="text-xs font-mono-tech font-bold text-slate-500 uppercase">
              STEP 06 · 손으로 직접 따라 하는 6단계 예제 풀이
            </div>
            <StepSolverCard data={activeLesson.guidedExample} />
          </section>

          {/* [7단계] 단원 즉시 확인 문제 */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-mono-tech font-bold text-slate-500 uppercase flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4 text-teal-600" />
                STEP 07 · 배운 내용 바로 확인 문제 ({checkQuestions.length}문항 · 틀리면 오답노트 자동 저장)
              </div>
            </div>

            <div className="space-y-4">
              {checkQuestions.map((q, qIdx) => {
                const chosen = selectedChoices[q.id];
                const hasAnswered = chosen !== undefined;
                const isCorrect = chosen === q.answerIndex;

                return (
                  <div
                    key={q.id}
                    className="p-5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="font-bold text-base text-slate-900 leading-snug">
                        <span className="font-mono-tech text-amber-700 mr-2">확인 0{qIdx + 1}.</span>
                        <TermText text={q.question} />
                      </h4>
                      <span className="shrink-0 text-[11px] font-mono-tech px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-600">
                        {q.difficulty}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {q.choices.map((choice, cIdx) => {
                        const isThisSelected = chosen === cIdx;
                        const isThisAnswer = q.answerIndex === cIdx;

                        let btnStyle = 'bg-white border-slate-200 text-slate-800 hover:border-slate-400';
                        let tagText = '';
                        if (hasAnswered) {
                          if (isThisAnswer) {
                            btnStyle = 'bg-teal-50 border-teal-500 text-teal-950 ring-1 ring-teal-500';
                            tagText = '[정답 ✓]';
                          } else if (isThisSelected && !isThisAnswer) {
                            btnStyle = 'bg-rose-50 border-rose-500 text-rose-950';
                            tagText = '[선택 오답 ✕]';
                          } else {
                            btnStyle = 'bg-white/60 border-slate-200 text-slate-400';
                          }
                        }

                        return (
                          <button
                            key={choice}
                            type="button"
                            onClick={() => {
                              if (hasAnswered) return;
                              setSelectedChoices((prev) => ({ ...prev, [q.id]: cIdx }));
                              recordQuestionAttempt(q.id, cIdx, 'lesson');
                            }}
                            className={`p-3.5 rounded-xl border text-left text-sm font-semibold transition flex items-center justify-between gap-2 cursor-pointer ${btnStyle}`}
                          >
                            <span>
                              <strong className="font-mono-tech mr-2">{cIdx + 1}.</strong>
                              {choice}
                            </span>
                            {tagText && (
                              <span className="text-xs font-mono-tech font-bold shrink-0">
                                {tagText}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {hasAnswered && (
                      <div
                        className={`p-4 rounded-xl border text-sm space-y-2 animate-rise ${
                          isCorrect
                            ? 'bg-teal-50/90 border-teal-300 text-teal-950'
                            : 'bg-rose-50/90 border-rose-300 text-rose-950'
                        }`}
                      >
                        <div className="font-bold flex items-center gap-1.5">
                          {isCorrect ? (
                            <>
                              <CheckCircle2 className="w-4 h-4 text-teal-700" />
                              <span>[정답입니다 ✓] 정확하게 이해하셨습니다!</span>
                            </>
                          ) : (
                            <>
                              <XCircle className="w-4 h-4 text-rose-700" />
                              <span>[아쉽습니다 ✕] 오답노트에 자동 기록되었습니다. 아래 풀이를 확인해 보세요!</span>
                            </>
                          )}
                        </div>
                        <p className="text-slate-800 leading-relaxed">
                          <TermText text={q.explanationSummary} />
                        </p>
                        {q.calculationSteps && (
                          <div className="pt-1 space-y-1 text-xs font-mono-tech text-slate-700">
                            {q.calculationSteps.map((cs) => (
                              <div key={cs.stepLabel}>
                                • <strong>{cs.stepLabel}:</strong> {cs.detail}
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
          </section>

          {/* [8단계] 실전 시험 연결 포인트 */}
          <section className="p-5 rounded-2xl bg-[#0b192c] text-white space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-mono-tech font-bold text-amber-300 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                STEP 08 · 실전 CBT 시험 연결 포인트
              </span>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded bg-amber-500 text-slate-950">
                출제 빈도: {activeLesson.examConnection.frequency}
              </span>
            </div>
            <ul className="space-y-1 text-sm text-slate-200">
              {activeLesson.examConnection.points.map((pt) => (
                <li key={pt}>• {pt}</li>
              ))}
            </ul>
          </section>

          {/* [9단계] 학습 완료 & 자기 이해도 체크 + 다음 단원 이동 */}
          <section className="p-6 rounded-2xl bg-teal-50/70 border-2 border-teal-300 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-xs font-mono-tech font-bold text-teal-900">
                  STEP 09 · 단원 학습 완료 및 이해도 기록
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900 mt-0.5">
                  이 단원의 내용을 어느 정도 이해하셨나요?
                </h3>
              </div>
              {currentDone && (
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-teal-700 text-white">
                  ✓ 완료됨 ({currentDone.confidence})
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => completeLesson(activeLesson.id, '충분히 이해함')}
                className="px-5 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm flex items-center gap-2 shadow-xs transition cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>충분히 이해했어요! (학습 완료 저장)</span>
              </button>

              <button
                type="button"
                onClick={() => completeLesson(activeLesson.id, '한 번 더 복습 필요')}
                className="px-4 py-3 rounded-xl bg-white hover:bg-amber-50 text-amber-900 border border-amber-400 font-bold text-sm flex items-center gap-2 transition cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-amber-600" />
                <span>조금 헷갈려요 (대시보드 복습 예정에 추가)</span>
              </button>

              <button
                type="button"
                onClick={() => navigate(findNextLessonRoute(activeLesson.nextLessonId))}
                className="ml-auto px-5 py-3 rounded-xl bg-[#0b192c] hover:bg-slate-800 text-amber-300 font-bold text-sm flex items-center gap-2 transition cursor-pointer"
              >
                <span>다음 학습 단계로 이동</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </section>
        </div>
      </article>
    </div>
  );
};
