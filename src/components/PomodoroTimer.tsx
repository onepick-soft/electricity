import React, { useEffect, useRef, useState } from 'react';
import {
  Bell,
  BellOff,
  Coffee,
  Eye,
  EyeOff,
  Flame,
  GripHorizontal,
  Pause,
  Play,
  RotateCcw,
  Timer,
  X,
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';

type PomoMode = 'focus25' | 'focus50' | 'short5' | 'long15';

const MODE_CONFIG: Record<
  PomoMode,
  { label: string; shortLabel: string; minutes: number; isFocus: boolean; color: string }
> = {
  focus25: { label: '25분 집중 공부', shortLabel: '25분 집중', minutes: 25, isFocus: true, color: '#f59e0b' },
  focus50: { label: '50분 딥포커스', shortLabel: '50분 집중', minutes: 50, isFocus: true, color: '#ea580c' },
  short5: { label: '5분 짧은 휴식', shortLabel: '5분 휴식', minutes: 5, isFocus: false, color: '#0d9488' },
  long15: { label: '15분 긴 휴식', shortLabel: '15분 휴식', minutes: 15, isFocus: false, color: '#0284c7' },
};

const POS_STORAGE_KEY = 'pomo_timer_pos_v1';

// 브라우저 내장 Web Audio API로 부드러운 종료 차임벨 재생
function playGentleChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 - E5 - G5 - C6
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.15);
      gain.gain.setValueAtTime(0.15, ctx.currentTime + i * 0.15);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.15 + 0.55);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.15);
      osc.stop(ctx.currentTime + i * 0.15 + 0.6);
    });
  } catch {
    // ignore audio autoplay restrictions
  }
}

export interface PomodoroStatus {
  running: boolean;
  timeDisplay: string;
}

interface PomodoroTimerProps {
  visible: boolean;
  expanded: boolean;
  onVisibleChange: (visible: boolean) => void;
  onExpandedChange: (expanded: boolean) => void;
  onStatusChange?: (status: PomodoroStatus) => void;
}

export const PomodoroTimer: React.FC<PomodoroTimerProps> = ({
  visible,
  expanded,
  onVisibleChange,
  onExpandedChange,
  onStatusChange,
}) => {
  const { addStudyMinutes } = useStudy();
  const [stealthAlarmOnly, setStealthAlarmOnly] = useState(false); // 시간 다 됐을 때만 알람 받기 모드
  const [opacityLevel, setOpacityLevel] = useState<100 | 65 | 35>(100); // 투명도 3단계
  const [mode, setMode] = useState<PomoMode>('focus25');
  const [remainingSec, setRemainingSec] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [completedSessions, setCompletedSessions] = useState(0);
  const [finishedBanner, setFinishedBanner] = useState<string | null>(null);

  // 드래그 위치 상태 (화면 좌상단 기준 px, null이면 기본 우측 하단)
  const [pos, setPos] = useState<{ x: number; y: number } | null>(() => {
    try {
      const saved = localStorage.getItem(POS_STORAGE_KEY);
      if (saved) return JSON.parse(saved) as { x: number; y: number };
    } catch {
      // ignore
    }
    return null;
  });

  const dragRef = useRef<{
    dragging: boolean;
    moved: boolean;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  }>({ dragging: false, moved: false, startX: 0, startY: 0, origX: 0, origY: 0 });
  const containerRef = useRef<HTMLDivElement | null>(null);

  const cfg = MODE_CONFIG[mode];
  const totalSec = cfg.minutes * 60;
  const progressRatio = Math.max(0, Math.min(1, (totalSec - remainingSec) / totalSec));

  const soundRef = useRef(soundOn);
  soundRef.current = soundOn;

  // 드래그 시작 핸들러 (마우스 + 터치 통합 Pointer Events)
  const handlePointerDown = (e: React.PointerEvent) => {
    const target = e.target as HTMLElement;
    // 펼쳐진 상태에서 투명도·알람음·닫기 등 어떤 버튼이든 누르면 절대 드래그/포인터 캡처하지 않음
    if (expanded && target.closest('button')) {
      return;
    }

    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;

    dragRef.current = {
      dragging: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      origX: rect.left,
      origY: rect.top,
    };
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
  };

  // 타이머 펼칠 때 화면 밖으로 잘리지 않도록 위치 자동 보정
  const openExpanded = () => {
    setStealthAlarmOnly(false);
    onVisibleChange(true);
    onExpandedChange(true);
  };

  useEffect(() => {
    if (!expanded) return;
    setStealthAlarmOnly(false);
    setPos((prev) => {
      if (!prev) return null;
      return {
        x: Math.max(8, Math.min(window.innerWidth - 340, prev.x)),
        y: Math.max(8, Math.min(window.innerHeight - 430, prev.y)),
      };
    });
  }, [expanded]);

  // 닫기(X) 버튼: 진행 중이면 숫자만 보이게 접기, 진행 중이 아니면 화면에서 완전히 숨김
  const handleClose = () => {
    onExpandedChange(false);
    if (!running) {
      setStealthAlarmOnly(false);
      onVisibleChange(false);
    }
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragRef.current.dragging) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      dragRef.current.moved = true;
    }
    if (!dragRef.current.moved) return;

    const rect = containerRef.current?.getBoundingClientRect();
    const w = rect?.width ?? 140;
    const h = rect?.height ?? 48;
    const nextX = Math.max(8, Math.min(window.innerWidth - w - 8, dragRef.current.origX + dx));
    const nextY = Math.max(8, Math.min(window.innerHeight - h - 8, dragRef.current.origY + dy));
    setPos({ x: nextX, y: nextY });
  };

  const handlePointerUp = () => {
    if (dragRef.current.dragging && dragRef.current.moved && pos) {
      try {
        localStorage.setItem(POS_STORAGE_KEY, JSON.stringify(pos));
      } catch {
        // ignore
      }
    }
    dragRef.current.dragging = false;
  };

  // 브라우저 리사이즈 시 화면 밖으로 나가지 않도록 보정
  useEffect(() => {
    const onResize = () => {
      setPos((prev) => {
        if (!prev) return null;
        return {
          x: Math.max(8, Math.min(window.innerWidth - 140, prev.x)),
          y: Math.max(8, Math.min(window.innerHeight - 60, prev.y)),
        };
      });
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // 타이머 카운트다운
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setRemainingSec((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  // 브라우저 탭 제목에도 남은 시간 표시 (숨김 모드에서도 다른 탭 볼 때 확인 가능)
  const mins = Math.floor(remainingSec / 60);
  const secs = remainingSec % 60;
  const timeDisplay = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  useEffect(() => {
    onStatusChange?.({ running, timeDisplay });
  }, [running, timeDisplay, onStatusChange]);

  useEffect(() => {
    const defaultTitle = '전기기능사 합격 연구소 | 완전 노베이스 필기 합격 플랫폼';
    if (running) {
      document.title = `🍅 ${timeDisplay} · ${cfg.shortLabel} | 전기기능사 합격 연구소`;
    } else {
      document.title = defaultTitle;
    }
    return () => {
      document.title = defaultTitle;
    };
  }, [running, timeDisplay, cfg.shortLabel]);

  // 0초 도달 시 완료 알림 (차임벨 + 브라우저 데스크톱 알림 + 자동 펼쳐짐!)
  useEffect(() => {
    if (remainingSec === 0 && running) {
      setRunning(false);
      setStealthAlarmOnly(false);
      onVisibleChange(true);
      onExpandedChange(true);
      if (soundRef.current) playGentleChime();

      const msg = cfg.isFocus
        ? `🎉 ${cfg.minutes}분 집중 완료! 오늘 학습 시간에 +${cfg.minutes}분이 자동 기록되었습니다. 잠시 휴식하세요!`
        : '☕ 휴식 완료! 다시 25분 집중 공부 시작해 볼까요?';

      if (cfg.isFocus) {
        addStudyMinutes(cfg.minutes);
        setCompletedSessions((c) => c + 1);
      }
      setFinishedBanner(msg);

      if ('Notification' in window && Notification.permission === 'granted') {
        try {
          new Notification('🍅 전기기능사 합격 연구소 뽀모도로 알람', { body: msg });
        } catch {
          // ignore
        }
      }
    }
  }, [remainingSec, running, cfg, addStudyMinutes, onVisibleChange, onExpandedChange]);

  const requestDesktopAlarm = () => {
    if ('Notification' in window && Notification.permission === 'default') {
      void Notification.requestPermission();
    }
  };

  const switchMode = (nextMode: PomoMode) => {
    setRunning(false);
    setMode(nextMode);
    setRemainingSec(MODE_CONFIG[nextMode].minutes * 60);
    setFinishedBanner(null);
  };

  const resetTimer = () => {
    setRunning(false);
    setRemainingSec(cfg.minutes * 60);
    setFinishedBanner(null);
  };

  const cycleOpacity = () => {
    setOpacityLevel((prev) => (prev === 100 ? 65 : prev === 65 ? 35 : 100));
  };

  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progressRatio);

  const positionStyle: React.CSSProperties = pos
    ? { left: pos.x, top: pos.y }
    : { right: 16, bottom: 16 };

  const bodyOpacity = opacityLevel / 100;

  // 닫기 상태이고 진행 중이 아닐 때는 화면에서 완전히 숨김
  if (!visible && !running) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      style={positionStyle}
      className="fixed z-40 touch-none select-none"
    >
      {/* 1. 알람만 받기 초미니 숨김 모드 */}
      {stealthAlarmOnly && !expanded ? (
        <button
          type="button"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onClick={() => {
            if (dragRef.current.moved) return;
            openExpanded();
          }}
          style={{ opacity: bodyOpacity }}
          title="알람 대기 중 (드래그 이동 / 클릭해서 열기)"
          className="px-3 py-1.5 rounded-full bg-[#0b192c]/80 hover:bg-[#0b192c] text-slate-200 border border-slate-600 shadow-md text-[11px] font-mono-tech font-bold cursor-grab active:cursor-grabbing transition-opacity"
        >
          알람 대기
        </button>
      ) : !expanded ? (
        /* 2. 최소화 상태: 토마토·깜빡임 없이 깔끔하게 숫자만 표시 */
        <button
          type="button"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onClick={() => {
            if (dragRef.current.moved) return;
            openExpanded();
          }}
          style={{ opacity: bodyOpacity }}
          title="드래그해서 위치 이동 / 클릭해서 타이머 열기"
          className={`px-3.5 py-2 rounded-full shadow-lg border font-mono-tech font-bold text-sm tracking-tight transition cursor-grab active:cursor-grabbing ${
            running
              ? 'bg-[#0b192c]/90 text-amber-300 border-amber-400/70'
              : 'bg-[#0b192c]/85 text-white border-slate-600 hover:border-slate-400'
          }`}
        >
          {timeDisplay}
        </button>
      ) : (
        /* 3. 펼쳐진 타이머 카드: 상단 메뉴바는 항상 선명(opacity 1), 본문 배경/내용만 투명도 적용 */
        <div
          style={{
            backgroundColor: `rgba(11, 25, 44, ${Math.max(0.25, bodyOpacity * 0.96)})`,
          }}
          className="w-[310px] sm:w-[330px] rounded-3xl backdrop-blur-md text-white border border-slate-700/80 shadow-2xl overflow-hidden animate-rise"
        >
          {/* 상단 메뉴바는 투명도와 무관하게 항상 선명하게 유지 */}
          <div className="px-4 py-3 bg-[#0b192c] border-b border-white/15 flex items-center justify-between gap-2">
            {/* 좌측: 드래그 전용 핸들 */}
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              className="flex-1 flex items-center gap-1.5 py-0.5 cursor-grab active:cursor-grabbing"
              title="여기를 잡고 화면 어디든 드래그하세요"
            >
              <GripHorizontal className="w-4 h-4 text-slate-400" />
              <Timer className="w-4 h-4 text-amber-400" />
              <span className="font-display font-bold text-sm">뽀모도로</span>
            </div>
            {/* 우측: 클릭 전용 액션 버튼 (항상 선명) */}
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={cycleOpacity}
                title={`투명도 조절 (현재 ${opacityLevel}%)`}
                className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[10px] font-mono-tech font-bold text-amber-300 flex items-center gap-1 cursor-pointer"
              >
                {opacityLevel < 100 ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                <span>{opacityLevel}%</span>
              </button>
              <button
                type="button"
                onClick={() => setSoundOn((s) => !s)}
                title={soundOn ? '종료 알람음 끄기' : '종료 알람음 켜기'}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 cursor-pointer"
              >
                {soundOn ? (
                  <Bell className="w-3.5 h-3.5 text-amber-300" />
                ) : (
                  <BellOff className="w-3.5 h-3.5 text-slate-400" />
                )}
              </button>
              <button
                type="button"
                onClick={handleClose}
                title={running ? '숫자만 보이게 접기' : '타이머 닫기'}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div
            style={{ opacity: bodyOpacity }}
            className="p-4 space-y-3.5 transition-opacity duration-200"
          >
            {/* 모드 선택 버튼 4개 */}
            <div className="grid grid-cols-4 gap-1.5 text-[11px]">
              {(Object.keys(MODE_CONFIG) as PomoMode[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => switchMode(k)}
                  className={`py-1.5 px-1 rounded-xl font-bold border transition cursor-pointer ${
                    mode === k
                      ? 'bg-amber-500 text-slate-950 border-amber-300'
                      : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
                  }`}
                >
                  {MODE_CONFIG[k].shortLabel}
                </button>
              ))}
            </div>

            {/* 원형 타이머 디스플레이 */}
            <div className="flex flex-col items-center py-0.5">
              <div className="relative w-32 h-32 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 128 128">
                  <circle
                    cx="64"
                    cy="64"
                    r={radius}
                    fill="none"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="8"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r={radius}
                    fill="none"
                    stroke={cfg.color}
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={dashOffset}
                    className="transition-all duration-500"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-[10px] font-bold text-slate-300 flex items-center gap-1">
                    {cfg.isFocus ? (
                      <Flame className="w-3 h-3 text-amber-400" />
                    ) : (
                      <Coffee className="w-3 h-3 text-teal-400" />
                    )}
                    {cfg.shortLabel}
                  </span>
                  <span className="font-mono-tech text-2xl sm:text-3xl font-bold text-white tracking-tight mt-0.5">
                    {timeDisplay}
                  </span>
                </div>
              </div>
            </div>

            {finishedBanner && (
              <div className="p-3 rounded-xl bg-teal-500/20 border border-teal-400/40 text-xs text-teal-100 leading-relaxed">
                {finishedBanner}
              </div>
            )}

            {/* 시작/일시정지/초기화 */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setFinishedBanner(null);
                  if (!running) requestDesktopAlarm();
                  setRunning((r) => !r);
                }}
                className={`flex-1 py-2.5 rounded-xl font-display font-bold text-sm flex items-center justify-center gap-1.5 transition cursor-pointer ${
                  running
                    ? 'bg-rose-500 hover:bg-rose-400 text-white'
                    : 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                }`}
              >
                {running ? (
                  <>
                    <Pause className="w-4 h-4" /> 일시정지
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current" /> 시작하기
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={resetTimer}
                title="시간 초기화"
                className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            {/* 방해 없이 끝날 때만 알람 받기 버튼 */}
            <button
              type="button"
              onClick={() => {
                requestDesktopAlarm();
                if (!running) setRunning(true);
                setStealthAlarmOnly(true);
                onVisibleChange(true);
                onExpandedChange(false);
              }}
              className="w-full py-2 px-3 rounded-xl bg-white/5 hover:bg-white/15 border border-white/15 text-xs font-bold text-teal-300 flex items-center justify-center gap-1.5 transition cursor-pointer"
            >
              <Bell className="w-3.5 h-3.5" />
              <span>창 숨기고 시간 끝날 때만 알람 받기</span>
            </button>

            <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
              <span>
                완료: <strong className="text-amber-300">{completedSessions}세션 🍅</strong>
              </span>
              <span>상단 잡고 드래그 이동</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
