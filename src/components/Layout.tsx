import React, { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  BarChart3,
  BookA,
  BookMarked,
  BookOpen,
  Calculator,
  CheckSquare,
  ChevronDown,
  ChevronUp,
  Cloud,
  CloudOff,
  Compass,
  Cpu,
  Droplets,
  FileWarning,
  Home,
  LayoutDashboard,
  Menu,
  MonitorCheck,
  PlayCircle,
  Settings,
  ShieldAlert,
  Sparkles,
  Star,
  Timer,
  Wrench,
  X,
  Zap,
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';
import { CloudSyncModal } from './CloudSyncModal';
import { PomodoroStatus, PomodoroTimer } from './PomodoroTimer';
import { useHeaderScrollControl } from '../hooks/useScrollDirection';

interface NavGroup {
  groupLabel: string;
  items: {
    to: string;
    label: string;
    badge?: string;
    icon: React.ComponentType<{ className?: string }>;
  }[];
}

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [syncModalOpen, setSyncModalOpen] = useState(false);
  const [pomoVisible, setPomoVisible] = useState(false);
  const [pomoExpanded, setPomoExpanded] = useState(false);
  const [pomoStatus, setPomoStatus] = useState<PomodoroStatus>({
    running: false,
    timeDisplay: '25:00',
  });
  const {
    headerVisible,
    isManuallyRevealed,
    showRevealButton,
    revealHeader,
    hideHeader,
  } = useHeaderScrollControl(80);
  const location = useLocation();
  const navigate = useNavigate();
  const fromLabel = (location.state as { fromLabel?: string } | null)?.fromLabel;

  const handleTogglePomodoro = (closeDrawer = false) => {
    if (!pomoVisible || !pomoExpanded) {
      setPomoVisible(true);
      setPomoExpanded(true);
    } else {
      setPomoExpanded(false);
      if (!pomoStatus.running) {
        setPomoVisible(false);
      }
    }
    if (closeDrawer) setMobileOpen(false);
  };
  const {
    publishedLessons,
    progress,
    wrongAnswers,
    bookmarks,
    lastLessonId,
    examStandard,
    todayStudiedMinutes,
    dailyGoalMinutes,
    authUserEmail,
    syncStatus,
  } = useStudy();

  const unresolvedWrongCount = Object.values(wrongAnswers).filter((w) => !w.resolved).length;
  const completedCount = Object.keys(progress).length;
  const totalLessonCount = publishedLessons.length;
  const overallPct =
    totalLessonCount > 0 ? Math.round((completedCount / totalLessonCount) * 100) : 0;

  const lastLesson = publishedLessons.find((l) => l.id === lastLessonId) ?? publishedLessons[0];

  const getLessonRoute = (subjectId: string, lessonId: string) => {
    if (subjectId === 'math-basics') return `/start/math-basics?lesson=${lessonId}`;
    if (subjectId === 'electricity-basics') return `/start/electricity-basics?lesson=${lessonId}`;
    return `/study/${subjectId}?lesson=${lessonId}`;
  };

  const navGroups: NavGroup[] = [
    {
      groupLabel: '시작 및 학습 현황',
      items: [
        { to: '/', label: '서비스 홈 · 진단', icon: Home },
        { to: '/dashboard', label: '학습 대시보드', badge: `${overallPct}%`, icon: LayoutDashboard },
      ],
    },
    {
      groupLabel: 'STEP 1 · 노베이스 선행 과정',
      items: [
        { to: '/start/basic-terms', label: '전기 입문 · 물 비유 용어', badge: '필수0', icon: Droplets },
        { to: '/start/math-basics', label: '기초 수학 (8단원)', badge: '필수1', icon: Calculator },
        { to: '/start/electricity-basics', label: '전기 기초 (8단원)', badge: '필수2', icon: Zap },
        { to: '/glossary', label: '노베이스 용어 사전', badge: 'ㄱ~ㅎ', icon: BookA },
      ],
    },
    {
      groupLabel: 'STEP 2 · 정규 시험 3과목',
      items: [
        { to: '/study/theory', label: '1과목 · 전기이론', icon: Compass },
        { to: '/study/machinery', label: '2과목 · 전기기기', icon: Cpu },
        { to: '/study/facilities', label: '3과목 · 전기설비(KEC)', badge: 'KEC', icon: Wrench },
      ],
    },
    {
      groupLabel: 'STEP 3 · 공식·문제·실전 CBT',
      items: [
        { to: '/formula/basics', label: '기초 공식 집중 암기', badge: 'V=IR', icon: Sparkles },
        { to: '/formula', label: '전체 공식 사전 · 카드', icon: BookMarked },
        { to: '/quiz', label: '단원별 문제은행', icon: CheckSquare },
        { to: '/cbt', label: '실전 CBT 모의시험', badge: `${examStandard.questionCount}문항`, icon: MonitorCheck },
        {
          to: '/bookmarks',
          label: '즐겨찾기 관리실',
          badge: bookmarks.length > 0 ? `${bookmarks.length}` : undefined,
          icon: Star,
        },
        {
          to: '/wrong-notes',
          label: '오답노트 복습실',
          badge: unresolvedWrongCount > 0 ? `${unresolvedWrongCount}` : undefined,
          icon: FileWarning,
        },
        { to: '/statistics', label: '학습 통계 · 취약분석', icon: BarChart3 },
      ],
    },
    {
      groupLabel: '콘텐츠 검수 · 운영',
      items: [{ to: '/admin', label: '관리자 · 출제기준 설정', icon: Settings }],
    },
  ];

  // 실전 CBT 풀이 화면일 때 집중력을 높이는 상단 간소화 지원도 유지하면서 언제든 이동 가능
  return (
    <div className="min-h-screen flex flex-col bg-[#f5f7fb] text-slate-900">
      {/* Q-Net 기준 안내 상단 슬림 바 */}
      <div className="bg-[#081220] text-slate-200 text-xs border-b border-slate-800 px-4 py-2">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono-tech font-semibold shrink-0">
              <ShieldAlert className="w-3.5 h-3.5" />
              기준 데이터
            </span>
            <span className="truncate text-slate-300">
              {examStandard.standardVersion} · {examStandard.questionCount}문항 /{' '}
              {examStandard.durationMinutes}분 / {examStandard.passingScore}점 합격 (권장 목표{' '}
              {examStandard.recommendedTargetScore}점+)
            </span>
          </div>
          <div className="hidden md:flex items-center gap-4 shrink-0 font-mono-tech text-slate-300">
            <span>
              오늘 학습: <strong className="text-amber-300">{todayStudiedMinutes}분</strong> / 목표{' '}
              {dailyGoalMinutes}분
            </span>
            <span>
              전체 진도: <strong className="text-teal-300">{completedCount}/{totalLessonCount}강</strong>
            </span>
          </div>
        </div>
      </div>

      {/* 스크롤을 올렸을 때 상단 메뉴 대신 좌측 상단에 뜨는 반투명 펼치기 버튼 */}
      {showRevealButton && (
        <button
          type="button"
          onClick={revealHeader}
          title="상단 메뉴 내리기"
          className="fixed top-3 left-3 z-50 inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#0b192c]/60 hover:bg-[#0b192c]/90 backdrop-blur-md text-white/90 hover:text-white border border-white/20 shadow-lg text-xs font-bold transition-all cursor-pointer animate-rise"
        >
          <ChevronDown className="w-3.5 h-3.5 text-amber-300" />
          <span>상단 메뉴</span>
        </button>
      )}

      {/* 메인 헤더 (최상단이거나 좌측 상단 반투명 버튼을 눌렀을 때만 표시) */}
      <header
        className={`sticky top-0 z-40 bg-[#0b192c]/95 backdrop-blur-md text-white border-b border-slate-800 shadow-sm transition-all duration-300 ${
          headerVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="메뉴 열기"
              className="lg:hidden p-2 rounded-lg bg-slate-800 text-slate-200 hover:text-white cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center shadow-md group-hover:scale-105 transition">
                <Zap className="w-5 h-5 stroke-[2.5]" />
              </div>
              <div>
                <div className="font-display font-bold text-base sm:text-lg leading-none tracking-tight flex items-center gap-1.5">
                  <span>전기기능사 합격 연구소</span>
                  <span className="hidden sm:inline-block text-[10px] font-mono-tech px-1.5 py-0.5 rounded bg-teal-500/20 text-teal-300 border border-teal-400/30">
                    NO-BASE LAB
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5 hidden sm:block">
                  기초 수학 · 전기 기초부터 CBT 실전까지 단계별 합격 플랫폼
                </div>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {location.pathname !== '/' && (
              <button
                type="button"
                onClick={() => (window.history.length > 1 ? navigate(-1) : navigate('/dashboard'))}
                title={fromLabel ? `이전 강의로 돌아가기 (${fromLabel})` : '이전 페이지로 돌아가기'}
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-amber-400/40 text-amber-300 text-xs font-bold transition cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" />
                <span className="hidden sm:inline">{fromLabel ? '이전 강의' : '이전 페이지'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setSyncModalOpen(true)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold transition cursor-pointer ${
                authUserEmail
                  ? 'bg-teal-500/20 border-teal-400/40 text-teal-200 hover:bg-teal-500/30'
                  : 'bg-white/10 border-white/15 text-slate-200 hover:bg-white/15'
              }`}
              title="Supabase 클라우드 동기화"
            >
              {authUserEmail ? (
                <Cloud className="w-4 h-4 text-teal-300" />
              ) : (
                <CloudOff className="w-4 h-4 text-slate-300" />
              )}
              <span className="hidden md:inline">
                {authUserEmail
                  ? syncStatus === 'syncing'
                    ? '동기화 중...'
                    : '동기화됨 ✓'
                  : '클라우드 동기화'}
              </span>
            </button>

            {lastLesson && (
              <button
                type="button"
                onClick={() => navigate(getLessonRoute(lastLesson.subjectId, lastLesson.id))}
                title={`최근 학습: ${lastLesson.chapterTitle} - ${lastLesson.title}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs sm:text-sm font-bold shadow-sm transition cursor-pointer"
              >
                <PlayCircle className="w-4 h-4 shrink-0" />
                <span>진도 이어하기</span>
                <span className="hidden md:inline text-xs font-semibold text-slate-900/80 max-w-[150px] truncate">
                  · {lastLesson.chapterTitle}
                </span>
              </button>
            )}

            {isManuallyRevealed && (
              <button
                type="button"
                onClick={hideHeader}
                title="상단 메뉴 접기"
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 transition cursor-pointer"
                aria-label="상단 메뉴 접기"
              >
                <ChevronUp className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* 본문 레이아웃 (좌측 도면형 사이드바 + 우측 메인 영역) */}
      <div className="flex-1 max-w-7xl w-full mx-auto flex">
        {/* 데스크톱 사이드바 */}
        <aside className="hidden lg:block w-64 shrink-0 border-r border-slate-200/90 bg-white/80 px-3.5 py-4">
          <div
            className={`sticky transition-all duration-300 flex flex-col ${
              headerVisible
                ? 'top-20 max-h-[calc(100vh-5.5rem)]'
                : 'top-3 max-h-[calc(100vh-1.5rem)]'
            }`}
          >
            {/* 상단 항시 고정: 뽀모도로 타이머 버튼 */}
            <div className="shrink-0 pb-3 mb-3 border-b border-slate-200/80">
              <button
                type="button"
                onClick={() => handleTogglePomodoro(false)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-bold border transition cursor-pointer ${
                  pomoStatus.running
                    ? 'bg-[#0b192c] text-amber-300 border-amber-400/60 shadow-xs'
                    : pomoVisible && pomoExpanded
                      ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-xs'
                      : 'bg-amber-50 hover:bg-amber-100 text-slate-900 border-amber-200'
                }`}
              >
                <span className="flex items-center gap-2 truncate">
                  <Timer
                    className={`w-4 h-4 shrink-0 ${
                      pomoStatus.running
                        ? 'text-amber-400'
                        : pomoVisible && pomoExpanded
                          ? 'text-slate-950'
                          : 'text-amber-600'
                    }`}
                  />
                  <span className="truncate">뽀모도로 타이머</span>
                </span>
                <span
                  className={`text-[11px] font-mono-tech px-1.5 py-0.5 rounded font-bold shrink-0 ${
                    pomoStatus.running
                      ? 'bg-amber-500 text-slate-950'
                      : pomoVisible && pomoExpanded
                        ? 'bg-slate-950/15 text-slate-950'
                        : 'bg-white text-amber-700 border border-amber-200'
                  }`}
                >
                  {pomoStatus.running ? pomoStatus.timeDisplay : pomoVisible && pomoExpanded ? '열림' : '열기'}
                </span>
              </button>
            </div>

            <div className="overflow-y-auto space-y-5 pr-0.5 pb-4">
              {navGroups.map((group) => (
              <div key={group.groupLabel}>
                <div className="px-2.5 mb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {group.groupLabel}
                </div>
                <nav className="space-y-1">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        end={item.to === '/' || item.to === '/formula'}
                        className={({ isActive }) =>
                          `flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold transition ${
                            isActive
                              ? 'bg-[#0b192c] text-white shadow-xs'
                              : 'text-slate-700 hover:bg-slate-100'
                          }`
                        }
                      >
                        {({ isActive }) => (
                          <>
                            <span className="flex items-center gap-2.5 truncate">
                              <Icon
                                className={`w-4 h-4 shrink-0 ${
                                  isActive ? 'text-amber-400' : 'text-slate-500'
                                }`}
                              />
                              <span className="truncate">{item.label}</span>
                            </span>
                            {item.badge && (
                              <span
                                className={`text-[11px] font-mono-tech px-1.5 py-0.5 rounded font-bold ${
                                  isActive
                                    ? 'bg-amber-500 text-slate-950'
                                    : item.to === '/wrong-notes'
                                      ? 'bg-rose-100 text-rose-700'
                                      : 'bg-slate-100 text-slate-600'
                                }`}
                              >
                                {item.badge}
                              </span>
                            )}
                          </>
                        )}
                      </NavLink>
                    );
                  })}
                </nav>
              </div>
            ))}

            {/* 좌측 하단 학습 순서 미니 카드 */}
            <div className="p-3.5 rounded-2xl bg-[#0b192c] text-white space-y-2 border border-slate-800">
              <div className="flex items-center gap-1.5 text-xs font-bold text-amber-400">
                <BookOpen className="w-3.5 h-3.5" />
                노베이스 권장 학습 순서
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                기초 수학 → 전기 기초 → 이론·기기·설비 → 문제은행 → 실전 CBT 70점+ 달성!
              </p>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-amber-400 h-full transition-all duration-500"
                  style={{ width: `${overallPct}%` }}
                />
              </div>
              <div className="text-[11px] font-mono-tech text-slate-400 flex justify-between">
                <span>완료 {completedCount}단원</span>
                <span>{overallPct}%</span>
              </div>
            </div>
            </div>
          </div>
        </aside>

        {/* 모바일 드로어 메뉴 (좌측 슬라이딩) */}
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
              onClick={() => setMobileOpen(false)}
            />
            <div className="relative w-72 max-w-[85vw] bg-white h-full flex flex-col shadow-2xl">
              {/* 좌측 슬라이딩 메뉴 상단 항시 고정 영역 */}
              <div className="shrink-0 bg-white px-4 pt-4 pb-3 border-b border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-display font-bold text-slate-900">전체 학습 메뉴</span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    className="p-1.5 rounded-lg bg-slate-100 text-slate-600 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => handleTogglePomodoro(true)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-bold border transition cursor-pointer ${
                    pomoStatus.running
                      ? 'bg-[#0b192c] text-amber-300 border-amber-400/60 shadow-xs'
                      : pomoVisible && pomoExpanded
                        ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-xs'
                        : 'bg-amber-50 hover:bg-amber-100 text-slate-900 border-amber-200'
                  }`}
                >
                  <span className="flex items-center gap-2 truncate">
                    <Timer
                      className={`w-4 h-4 shrink-0 ${
                        pomoStatus.running
                          ? 'text-amber-400'
                          : pomoVisible && pomoExpanded
                            ? 'text-slate-950'
                            : 'text-amber-600'
                      }`}
                    />
                    <span className="truncate">뽀모도로 타이머</span>
                  </span>
                  <span
                    className={`text-[11px] font-mono-tech px-1.5 py-0.5 rounded font-bold shrink-0 ${
                      pomoStatus.running
                        ? 'bg-amber-500 text-slate-950'
                        : pomoVisible && pomoExpanded
                          ? 'bg-slate-950/15 text-slate-950'
                          : 'bg-white text-amber-700 border border-amber-200'
                    }`}
                  >
                    {pomoStatus.running ? pomoStatus.timeDisplay : pomoVisible && pomoExpanded ? '열림' : '열기'}
                  </span>
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-5">
              {navGroups.map((group) => (
                <div key={group.groupLabel}>
                  <div className="px-2 mb-1 text-[11px] font-bold uppercase text-slate-400">
                    {group.groupLabel}
                  </div>
                  <div className="space-y-1">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      const active = location.pathname === item.to;
                      return (
                        <Link
                          key={item.to}
                          to={item.to}
                          onClick={() => setMobileOpen(false)}
                          className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold ${
                            active ? 'bg-[#0b192c] text-white' : 'text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            <Icon className="w-4 h-4" />
                            <span>{item.label}</span>
                          </span>
                          {item.badge && (
                            <span className="text-xs font-mono-tech px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 font-bold">
                              {item.badge}
                            </span>
                          )}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
              </div>
            </div>
          </div>
        )}

        {/* 메인 컨텐츠 */}
        <main className="flex-1 min-w-0 px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {children}
        </main>
      </div>

      {/* 푸터 (기획서 1·15·16·17장 검수 및 출처 안내 반영) */}
      <footer className="bg-[#0b192c] text-slate-300 border-t border-slate-800 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-xs leading-relaxed">
          <div>
            <div className="font-display font-bold text-white text-sm mb-2 flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-400" />
              전기기능사 합격 연구소
            </div>
            <p className="text-slate-400">
              전기 비전공자·수학 노베이스 성인 학습자가 쉬운 비유부터 그림, 6단계 계산 풀이, 실전 CBT까지 막힘없이 완주하도록 설계된 단계별 학습 플랫폼입니다.
            </p>
          </div>
          <div>
            <div className="font-bold text-white mb-2">시험 기준 및 콘텐츠 검수 원칙</div>
            <p className="text-slate-400">
              • 시험 문항·시간·합격 기준은 한국산업인력공단(Q-Net) 최신 시행계획 공고를 기준으로 확인하세요.
              <br />• 전기설비 수치는 최신 한국전기설비규정(KEC) 기준으로 2단계 기술 검수되었습니다.
            </p>
          </div>
          <div>
            <div className="font-bold text-white mb-2">공식 확인 경로 & 개인정보 안내</div>
            <p className="text-slate-400">
              • 국가자격 시험 접수 및 출제기준:{' '}
              <a
                href="https://www.q-net.or.kr"
                target="_blank"
                rel="noreferrer"
                className="text-amber-300 underline hover:text-amber-200"
              >
                Q-Net 공식 홈페이지
              </a>
              <br />• 본 플랫폼은 별도 개인정보 서버 전송 없이 브라우저에 안전하게 학습 진도와 오답 이력을 저장합니다.
            </p>
          </div>
        </div>
      </footer>
      <CloudSyncModal open={syncModalOpen} onClose={() => setSyncModalOpen(false)} />
      <PomodoroTimer
        visible={pomoVisible}
        expanded={pomoExpanded}
        onVisibleChange={setPomoVisible}
        onExpandedChange={setPomoExpanded}
        onStatusChange={setPomoStatus}
      />
    </div>
  );
};
