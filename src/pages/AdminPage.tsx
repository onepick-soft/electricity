import React, { useState } from 'react';
import {
  CheckSquare,
  Database,
  Eye,
  EyeOff,
  FilePlus2,
  RefreshCcw,
  Save,
  Settings,
  ShieldCheck,
} from 'lucide-react';
import { Difficulty, SubjectSlug } from '../types';
import { SUBJECTS } from '../data';
import { useStudy } from '../context/StudyContext';

// 기획서 1장·10장·15장·16장 완벽 구현: Q-Net 시험기준/KEC 버전 관리, 강의·문제 공개 및 등록, 오류 신고 처리, 출시 전 체크리스트
export const AdminPage: React.FC = () => {
  const {
    examStandard,
    updateExamStandard,
    lessons,
    toggleLessonPublished,
    questions,
    addCustomQuestion,
    toggleQuestionPublished,
    errorReports,
    toggleErrorReportStatus,
    checklist,
    toggleChecklistItem,
    loadDemoProgressData,
    resetLearnerProgress,
  } = useStudy();

  const [tab, setTab] = useState<'standard' | 'content' | 'quality'>('standard');
  const [formStd, setFormStd] = useState(examStandard);
  const [savedBanner, setSavedBanner] = useState(false);

  // 신규 자체 제작 문항 등록 폼 상태
  const [newQSub, setNewQSub] = useState<SubjectSlug>('theory');
  const [newQDiff, setNewQDiff] = useState<Difficulty>('표준');
  const [newQStem, setNewQStem] = useState('');
  const [c1, setC1] = useState('');
  const [c2, setC2] = useState('');
  const [c3, setC3] = useState('');
  const [c4, setC4] = useState('');
  const [ansIdx, setAnsIdx] = useState<0 | 1 | 2 | 3>(0);
  const [newQExp, setNewQExp] = useState('');
  const [addedMsg, setAddedMsg] = useState(false);

  const handleSaveStandard = (e: React.FormEvent) => {
    e.preventDefault();
    updateExamStandard(formStd);
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 2500);
  };

  const handleAddQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQStem.trim() || !c1.trim() || !c2.trim() || !c3.trim() || !c4.trim()) return;
    const targetLesson = lessons.find((l) => l.subjectId === newQSub) ?? lessons[0];

    addCustomQuestion({
      subjectId: newQSub,
      lessonId: targetLesson.id,
      chapterTitle: targetLesson.chapterTitle,
      difficulty: newQDiff,
      question: newQStem.trim(),
      choices: [c1.trim(), c2.trim(), c3.trim(), c4.trim()],
      answerIndex: ansIdx,
      explanationSummary: newQExp.trim() || '관리자 등록 자체 제작 해설입니다.',
      sourceTag: '관리자 자체 제작 등록',
      yearTag: '2026',
      copyrightCleared: true,
      reviewStatus: '2단계 기술검수 완료',
      isPublished: true,
    });

    setNewQStem('');
    setC1('');
    setC2('');
    setC3('');
    setC4('');
    setNewQExp('');
    setAddedMsg(true);
    setTimeout(() => setAddedMsg(false), 2500);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-[#0b192c] text-white p-6 sm:p-8 border border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs font-mono-tech font-bold px-2.5 py-0.5 rounded bg-amber-500 text-slate-950">
              ADMINISTRATION & KEC GOVERNANCE
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-bold mt-2">
              관리자 콘솔 · 출제기준 및 콘텐츠 검수 관리
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Q-Net 시행계획 변경 시 문항 수·제한시간·KEC 개정 이력을 즉시 반영하고 강의·문제를 검수 운영합니다.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={loadDemoProgressData}
              className="px-3.5 py-2 rounded-xl bg-teal-500/20 border border-teal-400/40 text-teal-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Database className="w-3.5 h-3.5" />
              <span>시연 학습데이터 주입</span>
            </button>
            <button
              type="button"
              onClick={() => {
                if (window.confirm('학습자의 진도·오답·모의고사 기록을 초기화하시겠습니까?')) {
                  resetLearnerProgress();
                }
              }}
              className="px-3.5 py-2 rounded-xl bg-rose-500/20 border border-rose-400/40 text-rose-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCcw className="w-3.5 h-3.5" />
              <span>학습 기록 초기화</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          <button
            type="button"
            onClick={() => setTab('standard')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
              tab === 'standard' ? 'bg-amber-500 text-slate-950' : 'bg-white/10 text-slate-200'
            }`}
          >
            <Settings className="w-3.5 h-3.5" />
            <span>1. Q-Net 시험기준 · 공지 관리</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('content')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
              tab === 'content' ? 'bg-amber-500 text-slate-950' : 'bg-white/10 text-slate-200'
            }`}
          >
            <FilePlus2 className="w-3.5 h-3.5" />
            <span>2. 강의·문제은행 등록 및 공개 관리</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('quality')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
              tab === 'quality' ? 'bg-amber-500 text-slate-950' : 'bg-white/10 text-slate-200'
            }`}
          >
            <CheckSquare className="w-3.5 h-3.5" />
            <span>3. 오류 신고 · 출시 전 체크리스트(16장)</span>
          </button>
        </div>
      </div>

      {/* 탭 1: Q-Net 시험기준 편집 */}
      {tab === 'standard' && (
        <form
          onSubmit={handleSaveStandard}
          className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-5"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-slate-900">
              Q-Net 시험 세부 수치 & KEC 버전 설정 (사이트 전체 실시간 연동)
            </h2>
            {savedBanner && (
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-teal-100 text-teal-900">
                ✓ 기준 정보가 저장되어 상단 배너 및 CBT에 즉시 반영되었습니다!
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1">CBT 문항 수</label>
              <input
                type="number"
                value={formStd.questionCount}
                onChange={(e) =>
                  setFormStd({ ...formStd, questionCount: Number(e.target.value) })
                }
                className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono-tech font-bold"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1">시험 제한 시간(분)</label>
              <input
                type="number"
                value={formStd.durationMinutes}
                onChange={(e) =>
                  setFormStd({ ...formStd, durationMinutes: Number(e.target.value) })
                }
                className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono-tech font-bold"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1">필기 합격 기준(점)</label>
              <input
                type="number"
                value={formStd.passingScore}
                onChange={(e) =>
                  setFormStd({ ...formStd, passingScore: Number(e.target.value) })
                }
                className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono-tech font-bold"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1">권장 안정권 목표(점)</label>
              <input
                type="number"
                value={formStd.recommendedTargetScore}
                onChange={(e) =>
                  setFormStd({ ...formStd, recommendedTargetScore: Number(e.target.value) })
                }
                className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono-tech font-bold"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1">출제기준 버전 표기</label>
              <input
                type="text"
                value={formStd.standardVersion}
                onChange={(e) => setFormStd({ ...formStd, standardVersion: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1">KEC 적용 기준 표기</label>
              <input
                type="text"
                value={formStd.kecVersion}
                onChange={(e) => setFormStd({ ...formStd, kecVersion: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-600 block mb-1">전역 공지 및 검수 안내 문구</label>
            <textarea
              rows={2}
              value={formStd.noticeBanner}
              onChange={(e) => setFormStd({ ...formStd, noticeBanner: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-[#0b192c] hover:bg-slate-800 text-amber-300 font-bold text-sm flex items-center gap-2 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>시험 기준 변경사항 저장 및 반영</span>
          </button>
        </form>
      )}

      {/* 탭 2: 콘텐츠 등록 및 공개 관리 */}
      {tab === 'content' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* 신규 문제 등록 */}
          <form
            onSubmit={handleAddQuestion}
            className="lg:col-span-6 bg-white rounded-3xl border border-slate-200 p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-slate-900">
                자체 제작 신규 문제 등록 (저작권 클린)
              </h2>
              {addedMsg && (
                <span className="text-xs font-bold text-teal-700">✓ 문제은행에 즉시 추가됨!</span>
              )}
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">과목</label>
                <select
                  value={newQSub}
                  onChange={(e) => setNewQSub(e.target.value as SubjectSlug)}
                  className="w-full px-2.5 py-2 rounded-lg border border-slate-300 text-xs font-bold"
                >
                  {SUBJECTS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">난이도</label>
                <select
                  value={newQDiff}
                  onChange={(e) => setNewQDiff(e.target.value as Difficulty)}
                  className="w-full px-2.5 py-2 rounded-lg border border-slate-300 text-xs font-bold"
                >
                  <option value="기초">기초</option>
                  <option value="표준">표준</option>
                  <option value="실전">실전</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">정답 번호</label>
                <select
                  value={ansIdx}
                  onChange={(e) => setAnsIdx(Number(e.target.value) as 0 | 1 | 2 | 3)}
                  className="w-full px-2.5 py-2 rounded-lg border border-slate-300 text-xs font-bold"
                >
                  <option value={0}>1번 정답</option>
                  <option value={1}>2번 정답</option>
                  <option value={2}>3번 정답</option>
                  <option value={3}>4번 정답</option>
                </select>
              </div>
            </div>

            <input
              type="text"
              required
              placeholder="문제 지문을 입력하세요..."
              value={newQStem}
              onChange={(e) => setNewQStem(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm"
            />

            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                required
                placeholder="보기 1"
                value={c1}
                onChange={(e) => setC1(e.target.value)}
                className="px-3 py-2 rounded-lg border border-slate-300 text-xs"
              />
              <input
                type="text"
                required
                placeholder="보기 2"
                value={c2}
                onChange={(e) => setC2(e.target.value)}
                className="px-3 py-2 rounded-lg border border-slate-300 text-xs"
              />
              <input
                type="text"
                required
                placeholder="보기 3"
                value={c3}
                onChange={(e) => setC3(e.target.value)}
                className="px-3 py-2 rounded-lg border border-slate-300 text-xs"
              />
              <input
                type="text"
                required
                placeholder="보기 4"
                value={c4}
                onChange={(e) => setC4(e.target.value)}
                className="px-3 py-2 rounded-lg border border-slate-300 text-xs"
              />
            </div>

            <textarea
              rows={2}
              placeholder="단계별 해설 요약 입력..."
              value={newQExp}
              onChange={(e) => setNewQExp(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
            />

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#0b192c] text-white font-bold text-xs cursor-pointer"
            >
              + 2단계 검수 완료 상태로 문제은행에 등록
            </button>
          </form>

          {/* 강의 및 문제 공개/비공개 목록 */}
          <div className="lg:col-span-6 bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-900">
              전체 단원 강의 공개 상태 관리 (총 {lessons.length}강 / 문제 {questions.length}문항)
            </h2>
            <div className="max-h-[380px] overflow-y-auto space-y-2 pr-1">
              {lessons.map((l) => (
                <div
                  key={l.id}
                  className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2 text-xs"
                >
                  <div className="min-w-0">
                    <span className="font-bold text-slate-900">{l.chapterTitle}</span>
                    <span className="text-slate-500 ml-2 truncate">{l.title}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleLessonPublished(l.id)}
                    className={`shrink-0 px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 cursor-pointer ${
                      l.isPublished
                        ? 'bg-teal-100 text-teal-900'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {l.isPublished ? (
                      <>
                        <Eye className="w-3.5 h-3.5" /> 공개중
                      </>
                    ) : (
                      <>
                        <EyeOff className="w-3.5 h-3.5" /> 비공개
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-slate-100 text-xs text-slate-500 flex items-center justify-between">
              <span>최근 등록 문항 공개 토글: {questions[0]?.question.slice(0, 26)}...</span>
              {questions[0] && (
                <button
                  type="button"
                  onClick={() => toggleQuestionPublished(questions[0].id)}
                  className="font-bold underline text-slate-800 cursor-pointer"
                >
                  {questions[0].isPublished ? '비공개 전환' : '공개 전환'}
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 탭 3: 오류 신고 처리 & 기획서 16장 출시 전 체크리스트 */}
      {tab === 'quality' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-teal-600" />
              출시 전 필수 검수 체크리스트 (기획서 16장)
            </h2>
            <div className="space-y-2">
              {checklist.map((item) => (
                <label
                  key={item.id}
                  className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm font-semibold text-slate-800 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={item.checked}
                    onChange={() => toggleChecklistItem(item.id)}
                    className="w-4 h-4 accent-teal-600"
                  />
                  <span className={item.checked ? 'text-slate-900' : 'text-slate-500'}>
                    {item.label}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-slate-900">
              학습자 콘텐츠 오류 신고 및 정정 기록
            </h2>
            <div className="space-y-3">
              {errorReports.map((rep) => (
                <div
                  key={rep.id}
                  className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <strong className="text-slate-900">{rep.targetTitle}</strong>
                    <button
                      type="button"
                      onClick={() => toggleErrorReportStatus(rep.id)}
                      className={`px-2.5 py-0.5 rounded font-bold cursor-pointer ${
                        rep.status === '검토완료·반영'
                          ? 'bg-teal-100 text-teal-900'
                          : 'bg-amber-100 text-amber-900'
                      }`}
                    >
                      {rep.status}
                    </button>
                  </div>
                  <p className="text-slate-700">{rep.reporterNote}</p>
                  <div className="text-slate-400 font-mono-tech">접수일: {rep.createdAt}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
