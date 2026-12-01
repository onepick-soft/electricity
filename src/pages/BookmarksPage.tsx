import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  Calculator,
  CheckCircle2,
  CheckSquare,
  Edit3,
  Eye,
  EyeOff,
  Save,
  Search,
  Star,
  Trash2,
} from 'lucide-react';
import { BookmarkItem } from '../types';
import { SUBJECTS } from '../data';
import { useStudy } from '../context/StudyContext';
import { MathFormula } from '../components/MathFormula';

// 전용 즐겨찾기 관리 페이지 (/bookmarks): 공식·강의·문제 분류 + 나만의 암기 메모 + 카드 내 즉석 복습
export const BookmarksPage: React.FC = () => {
  const {
    bookmarks,
    formulas,
    publishedLessons,
    publishedQuestions,
    progress,
    masteredFormulaIds,
    toggleBookmark,
    toggleFormulaMastered,
    updateBookmarkNote,
    clearBookmarksByType,
  } = useStudy();

  const [categoryTab, setCategoryTab] = useState<'all' | BookmarkItem['targetType']>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [revealedAnswerIds, setRevealedAnswerIds] = useState<Record<string, boolean>>({});

  const counts = useMemo(
    () => ({
      all: bookmarks.length,
      formula: bookmarks.filter((b) => b.targetType === 'formula').length,
      lesson: bookmarks.filter((b) => b.targetType === 'lesson').length,
      question: bookmarks.filter((b) => b.targetType === 'question').length,
    }),
    [bookmarks]
  );

  const getLessonPath = (subjectId: string, lessonId: string) => {
    if (subjectId === 'math-basics') return `/start/math-basics?lesson=${lessonId}`;
    if (subjectId === 'electricity-basics') return `/start/electricity-basics?lesson=${lessonId}`;
    return `/study/${subjectId}?lesson=${lessonId}`;
  };

  const filteredBookmarks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return bookmarks.filter((bm) => {
      if (categoryTab !== 'all' && bm.targetType !== categoryTab) return false;
      if (!q) return true;

      if (bm.note?.toLowerCase().includes(q)) return true;

      if (bm.targetType === 'formula') {
        const f = formulas.find((x) => x.id === bm.targetId);
        return (
          f?.name.toLowerCase().includes(q) || f?.plainExpression.toLowerCase().includes(q) || false
        );
      }
      if (bm.targetType === 'lesson') {
        const l = publishedLessons.find((x) => x.id === bm.targetId);
        return (
          l?.title.toLowerCase().includes(q) || l?.chapterTitle.toLowerCase().includes(q) || false
        );
      }
      const qu = publishedQuestions.find((x) => x.id === bm.targetId);
      return (
        qu?.question.toLowerCase().includes(q) || qu?.chapterTitle.toLowerCase().includes(q) || false
      );
    });
  }, [bookmarks, categoryTab, searchQuery, formulas, publishedLessons, publishedQuestions]);

  const startEditNote = (bm: BookmarkItem) => {
    setEditingNoteId(bm.id);
    setNoteDraft(bm.note ?? '');
  };

  const saveEditNote = (bmId: string) => {
    updateBookmarkNote(bmId, noteDraft.trim());
    setEditingNoteId(null);
    setNoteDraft('');
  };

  return (
    <div className="space-y-6">
      {/* 상단 즐겨찾기 관리 헤더 */}
      <section className="rounded-3xl blueprint-grid text-white p-6 sm:p-8 border border-slate-800 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono-tech font-bold px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 border border-amber-400/35">
              <Star className="w-3.5 h-3.5 fill-current" />
              MY FAVORITES & STUDY NOTES
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-bold mt-2">
              나만의 즐겨찾기 관리실
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              중요한 공식·다시 볼 강의·헷갈리는 문제를 한곳에 모아두고, 나만의 암기 메모를 적어 시험 직전 10분 복습용으로 활용하세요.
            </p>
          </div>

          {bookmarks.length > 0 && (
            <button
              type="button"
              onClick={() => {
                const label =
                  categoryTab === 'all'
                    ? '전체 즐겨찾기'
                    : categoryTab === 'formula'
                      ? '공식 즐겨찾기'
                      : categoryTab === 'lesson'
                        ? '강의 즐겨찾기'
                        : '문제 즐겨찾기';
                if (window.confirm(`${label} 목록을 모두 비우시겠습니까?`)) {
                  clearBookmarksByType(categoryTab === 'all' ? undefined : categoryTab);
                }
              }}
              className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-rose-500/30 border border-white/15 text-xs font-bold text-slate-200 flex items-center gap-1.5 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>현재 탭 비우기</span>
            </button>
          )}
        </div>

        {/* 4종 요약 카운터 카드 (클릭 시 해당 탭 즉시 전환) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { key: 'all' as const, label: '전체 즐겨찾기', count: counts.all, icon: Star, accent: 'text-amber-300' },
            { key: 'formula' as const, label: '저장한 공식', count: counts.formula, icon: Calculator, accent: 'text-teal-300' },
            { key: 'lesson' as const, label: '저장한 강의', count: counts.lesson, icon: BookOpen, accent: 'text-sky-300' },
            { key: 'question' as const, label: '저장한 문제', count: counts.question, icon: CheckSquare, accent: 'text-rose-300' },
          ].map((card) => {
            const Icon = card.icon;
            const active = categoryTab === card.key;
            return (
              <button
                key={card.key}
                type="button"
                onClick={() => setCategoryTab(card.key)}
                className={`p-4 rounded-2xl border text-left transition cursor-pointer ${
                  active
                    ? 'bg-white text-slate-900 border-amber-400 shadow-md'
                    : 'bg-white/5 hover:bg-white/10 text-white border-white/15'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className={active ? 'text-slate-600' : 'text-slate-300'}>{card.label}</span>
                  <Icon className={`w-4 h-4 ${active ? 'text-amber-500' : card.accent}`} />
                </div>
                <div className="font-display text-2xl font-bold mt-1.5">
                  {card.count}
                  <span className="text-xs font-normal opacity-70 ml-1">개</span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 검색창 */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="저장한 공식명, 강의 제목, 문제 내용, 내가 적은 메모로 검색..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-slate-500"
          />
        </div>
        <div className="text-xs font-mono-tech text-slate-500 text-right shrink-0">
          표시 중: <strong className="text-slate-900">{filteredBookmarks.length}</strong>개
        </div>
      </div>

      {/* 즐겨찾기 리스트 */}
      {filteredBookmarks.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-10 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200 text-amber-500 flex items-center justify-center mx-auto">
            <Star className="w-7 h-7" />
          </div>
          <div className="space-y-1">
            <h2 className="font-display text-lg font-bold text-slate-900">
              {bookmarks.length === 0
                ? '아직 즐겨찾기한 항목이 없습니다'
                : '선택한 조건에 맞는 즐겨찾기가 없습니다'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              기초 공식 암기실, 강의실, 문제은행에서 ⭐ 즐겨찾기 버튼을 누르면 이곳에 깔끔하게 정리됩니다.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-2.5 pt-1">
            <Link
              to="/formula/basics"
              className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs"
            >
              기초 공식 암기실 가기 →
            </Link>
            <Link
              to="/start/electricity-basics"
              className="px-4 py-2.5 rounded-xl bg-[#0b192c] text-white font-bold text-xs"
            >
              전기 기초 강의 가기 →
            </Link>
            <Link
              to="/quiz"
              className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs"
            >
              문제은행 가기 →
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filteredBookmarks.map((bm) => {
            const isEditing = editingNoteId === bm.id;

            // 1) 공식 즐겨찾기 카드
            if (bm.targetType === 'formula') {
              const f = formulas.find((x) => x.id === bm.targetId);
              if (!f) return null;
              const mastered = masteredFormulaIds.includes(f.id);
              const subName = SUBJECTS.find((s) => s.id === f.subjectId)?.shortName;

              return (
                <div
                  key={bm.id}
                  className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-2xs space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-mono-tech font-bold px-2.5 py-0.5 rounded bg-teal-600 text-white">
                          ⭐ 공식
                        </span>
                        <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold">
                          {subName}
                        </span>
                        <span className="text-slate-400 font-mono-tech">
                          저장일: {bm.createdAt.slice(0, 10)}
                        </span>
                      </div>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                        {f.name}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleFormulaMastered(f.id)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold border flex items-center gap-1 cursor-pointer ${
                          mastered
                            ? 'bg-teal-600 text-white border-teal-600'
                            : 'bg-slate-50 text-slate-700 border-slate-200'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{mastered ? '암기 완료 ✓' : '암기 체크'}</span>
                      </button>
                      <Link
                        to="/formula"
                        className="px-3 py-1.5 rounded-xl bg-[#0b192c] text-amber-300 text-xs font-bold flex items-center gap-1"
                      >
                        <BookMarked className="w-3.5 h-3.5" />
                        <span>공식 상세</span>
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleBookmark('formula', f.id)}
                        className="p-2 rounded-xl bg-slate-100 hover:bg-rose-100 text-slate-500 hover:text-rose-700 cursor-pointer"
                        title="즐겨찾기 해제"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center">
                    <MathFormula latex={f.latex} />
                    <div className="text-xs font-mono-tech text-slate-500 mt-1">
                      {f.plainExpression}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {f.variables.map((v) => (
                      <span
                        key={v.symbol}
                        className="text-xs px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 text-slate-800"
                      >
                        <strong className="font-mono-tech">{v.symbol}</strong> = {v.meaning} [{v.unit}]
                      </span>
                    ))}
                  </div>

                  {/* 개인 메모 영역 */}
                  <div className="pt-3 border-t border-slate-100">
                    {isEditing ? (
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          value={noteDraft}
                          onChange={(e) => setNoteDraft(e.target.value)}
                          placeholder="나만의 암기 팁을 적어보세요 (예: mA 나오면 1000 나누기!)"
                          className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm"
                        />
                        <button
                          type="button"
                          onClick={() => saveEditNote(bm.id)}
                          className="px-4 py-2 rounded-xl bg-[#0b192c] text-white text-xs font-bold flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <Save className="w-3.5 h-3.5" /> 저장
                        </button>
                      </div>
                    ) : (
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="text-slate-600">
                          {bm.note ? (
                            <span className="inline-block bg-amber-50 text-amber-950 px-3 py-1.5 rounded-lg border border-amber-200 font-semibold">
                              📝 내 메모: {bm.note}
                            </span>
                          ) : (
                            <span className="text-slate-400">아직 작성된 암기 메모가 없습니다.</span>
                          )}
                        </span>
                        <button
                          type="button"
                          onClick={() => startEditNote(bm)}
                          className="inline-flex items-center gap-1 font-bold text-slate-700 hover:text-slate-950 cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>{bm.note ? '메모 수정' : '암기 메모 추가'}</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            }

            // 2) 강의 즐겨찾기 카드
            if (bm.targetType === 'lesson') {
              const l = publishedLessons.find((x) => x.id === bm.targetId);
              if (!l) return null;
              const subName = SUBJECTS.find((s) => s.id === l.subjectId)?.name;
              const done = progress[l.id]?.status === 'completed';

              return (
                <div
                  key={bm.id}
                  className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-2xs space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1 max-w-2xl">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-mono-tech font-bold px-2.5 py-0.5 rounded bg-blue-700 text-white">
                          ⭐ 강의
                        </span>
                        <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold">
                          {subName} · {l.chapterTitle}
                        </span>
                        {done && (
                          <span className="px-2 py-0.5 rounded bg-teal-100 text-teal-900 font-bold">
                            ✓ 학습 완료
                          </span>
                        )}
                      </div>
                      <h3 className="font-display text-lg font-bold text-slate-900">{l.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        “{l.oneLinePlain}”
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <Link
                        to={getLessonPath(l.subjectId, l.id)}
                        className="px-4 py-2 rounded-xl bg-[#0b192c] text-amber-300 text-xs font-bold flex items-center gap-1"
                      >
                        <span>강의 바로 열기</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleBookmark('lesson', l.id)}
                        className="p-2 rounded-xl bg-slate-100 hover:bg-rose-100 text-slate-500 hover:text-rose-700 cursor-pointer"
                        title="즐겨찾기 해제"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* 개인 메모 영역 */}
                  <div className="pt-3 border-t border-slate-100">
                    {isEditing ? (
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          value={noteDraft}
                          onChange={(e) => setNoteDraft(e.target.value)}
                          placeholder="이 강의에서 꼭 다시 볼 포인트를 메모하세요..."
                          className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm"
                        />
                        <button
                          type="button"
                          onClick={() => saveEditNote(bm.id)}
                          className="px-4 py-2 rounded-xl bg-[#0b192c] text-white text-xs font-bold flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <Save className="w-3.5 h-3.5" /> 저장
                        </button>
                      </div>
                    ) : (
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="text-slate-600">
                          {bm.note ? (
                            <span className="inline-block bg-amber-50 text-amber-950 px-3 py-1.5 rounded-lg border border-amber-200 font-semibold">
                              📝 내 메모: {bm.note}
                            </span>
                          ) : (
                            <span className="text-slate-400">강의 복습 메모를 남겨두세요.</span>
                          )}
                        </span>
                        <button
                          type="button"
                          onClick={() => startEditNote(bm)}
                          className="inline-flex items-center gap-1 font-bold text-slate-700 hover:text-slate-950 cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>{bm.note ? '메모 수정' : '복습 메모 추가'}</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            }

            // 3) 문제 즐겨찾기 카드
            const qu = publishedQuestions.find((x) => x.id === bm.targetId);
            if (!qu) return null;
            const subName = SUBJECTS.find((s) => s.id === qu.subjectId)?.shortName;
            const revealed = !!revealedAnswerIds[qu.id];

            return (
              <div
                key={bm.id}
                className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-2xs space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1.5 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-mono-tech font-bold px-2.5 py-0.5 rounded bg-rose-600 text-white">
                        ⭐ 문제
                      </span>
                      <span className="px-2 py-0.5 rounded bg-slate-900 text-white font-bold">
                        {subName}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold">
                        {qu.chapterTitle}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-900 border border-amber-200 font-mono-tech">
                        {qu.difficulty}
                      </span>
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-slate-900 leading-snug">
                      {qu.question}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedAnswerIds((prev) => ({ ...prev, [qu.id]: !prev[qu.id] }))
                      }
                      className="px-3.5 py-2 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-300 text-teal-950 text-xs font-bold flex items-center gap-1 cursor-pointer"
                    >
                      {revealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      <span>{revealed ? '정답 숨기기' : '정답·해설 바로 보기'}</span>
                    </button>
                    <Link
                      to={getLessonPath(qu.subjectId, qu.lessonId)}
                      className="px-3.5 py-2 rounded-xl bg-[#0b192c] text-amber-300 text-xs font-bold"
                    >
                      관련 강의
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleBookmark('question', qu.id)}
                      className="p-2 rounded-xl bg-slate-100 hover:bg-rose-100 text-slate-500 hover:text-rose-700 cursor-pointer"
                      title="즐겨찾기 해제"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {revealed && (
                  <div className="p-4 rounded-2xl bg-teal-50/70 border border-teal-300 space-y-1.5 text-sm animate-rise">
                    <div className="font-bold text-teal-950">
                      ✓ 정답: {qu.answerIndex + 1}번 ({qu.choices[qu.answerIndex]})
                    </div>
                    <p className="text-slate-800 leading-relaxed">{qu.explanationSummary}</p>
                  </div>
                )}

                {/* 개인 메모 영역 */}
                <div className="pt-3 border-t border-slate-100">
                  {isEditing ? (
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        value={noteDraft}
                        onChange={(e) => setNoteDraft(e.target.value)}
                        placeholder="왜 헷갈렸는지 한 줄 메모를 남겨보세요..."
                        className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm"
                      />
                      <button
                        type="button"
                        onClick={() => saveEditNote(bm.id)}
                        className="px-4 py-2 rounded-xl bg-[#0b192c] text-white text-xs font-bold flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <Save className="w-3.5 h-3.5" /> 저장
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="text-slate-600">
                        {bm.note ? (
                          <span className="inline-block bg-amber-50 text-amber-950 px-3 py-1.5 rounded-lg border border-amber-200 font-semibold">
                            📝 내 메모: {bm.note}
                          </span>
                        ) : (
                          <span className="text-slate-400">헷갈렸던 포인트를 메모해 두세요.</span>
                        )}
                      </span>
                      <button
                        type="button"
                        onClick={() => startEditNote(bm)}
                        className="inline-flex items-center gap-1 font-bold text-slate-700 hover:text-slate-950 cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>{bm.note ? '메모 수정' : '오답·복습 메모 추가'}</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
