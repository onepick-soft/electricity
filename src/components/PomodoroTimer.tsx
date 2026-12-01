import React, { useEffect, useRef, useState } from 'react';
import {
  Bell,
  BellOff,
  Coffee,
  Flame,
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

// 브라우저 내장 Web Audio API로 부드러운 종료 차임벨 재생
function playGentleChime() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [523.25, 659.25, 783.99]; // C5 - E5 - G5
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.16);
      gain.gain.setValueAtTime(0.14, ctx.currentTime + i * 0.16);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.16 + 0.55);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.16);
      osc.stop(ctx.currentTime + i * 0.16 + 0.6);
    });
  } catch {
    // ignore audio autoplay restrictions
  }
}

export const PomodoroTimer: React.FC = () => {
  const { addStudyMinutes } = useStudy();
  const [expanded, setExpanded] = useState(false);
  const [mode, setMode] = useState<PomoMode>('focus25');
  const [remainingSec, setRemainingSec] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [completedSessions, setCompletedSessions] = useState(0);
  const [finishedBanner, setFinishedBanner] = useState<string | null>(null);

  const cfg = MODE_CONFIG[mode];
  const totalSec = cfg.minutes * 60;
  const progressRatio = Math.max(0, Math.min(1, (totalSec - remainingSec) / totalSec));

  const soundRef = useRef(soundOn);
  soundRef.current = soundOn;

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

  // 0초 도달 시 완료 처리 (집중 세션이면 오늘의 학습 시간에 자동 적립!)
  useEffect(() => {
    if (remainingSec === 0 && running) {
      setRunning(false);
      if (soundRef.current) playGentleChime();
      if (cfg.isFocus) {
        addStudyMinutes(cfg.minutes);
        setCompletedSessions((c) => c + 1);
        setFinishedBanner(`🎉 ${cfg.minutes}분 집중 완료! 오늘 학습 시간에 +${cfg.minutes}분이 자동 기록되었습니다. 5분 휴식하세요!`);
      } else {
        setFinishedBanner('☕ 휴식 완료! 다시 25분 집중 공부 시작해 볼까요?');
      }
      setExpanded(true);
    }
  }, [remainingSec, running, cfg, addStudyMinutes]);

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

  const mins = Math.floor(remainingSec / 60);
  const secs = remainingSec % 60;
  const timeDisplay = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  // SVG 원형 링 계산
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progressRatio);

  return (
    <div className="fixed bottom-4 right-4 z-40">
      {!expanded ? (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          title="뽀모도로 집중 타이머 열기"
          className={`flex items-center gap-2 px-4 py-2.5 rounded-full shadow-xl border-2 font-mono-tech font-bold text-xs sm:text-sm transition hover:scale-105 cursor-pointer ${
            running
              ? 'bg-[#0b192c] text-amber-300 border-amber-400'
              : 'bg-[#0b192c]/95 text-white border-slate-700 hover:border-amber-400'
          }`}
        >
          <span className="text-base leading-none">🍅</span>
          <span>{running ? timeDisplay : '뽀모도로'}</span>
          {running && (
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          )}
        </button>
      ) : (
        <div className="w-[310px] sm:w-[330px] rounded-3xl bg-[#0b192c] text-white border border-slate-700 shadow-2xl overflow-hidden animate-rise">
          {/* 헤더 */}
          <div className="px-4 py-3 bg-black/30 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Timer className="w-4 h-4 text-amber-400" />
              <span className="font-display font-bold text-sm">🍅 뽀모도로 집중 타이머</span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSoundOn((s) => !s)}
                title={soundOn ? '알림음 끄기' : '알림음 켜기'}
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 cursor-pointer"
              >
                {soundOn ? <Bell className="w-3.5 h-3.5 text-amber-300" /> : <BellOff className="w-3.5 h-3.5 text-slate-400" />}
              </button>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                title="최소화"
                className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="p-4 space-y-4">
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
            <div className="flex flex-col items-center py-1">
              <div className="relative w-36 h-36 flex items-center justify-center">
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
                  <span className="text-[11px] font-bold text-slate-300 flex items-center gap-1">
                    {cfg.isFocus ? (
                      <Flame className="w-3.5 h-3.5 text-amber-400" />
                    ) : (
                      <Coffee className="w-3.5 h-3.5 text-teal-400" />
                    )}
                    {cfg.label}
                  </span>
                  <span className="font-mono-tech text-3xl font-bold text-white tracking-tight mt-0.5">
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

            {/* 컨트롤 버튼 */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setFinishedBanner(null);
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

            {/* 하단 완료 세션 안내 */}
            <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
              <span>오늘 집중 완료: <strong className="text-amber-300">{completedSessions}세션 🍅</strong></span>
              <span>완료 시 학습시간 자동 적립</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
