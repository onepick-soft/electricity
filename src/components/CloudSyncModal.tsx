import React, { useState } from 'react';
import {
  CheckCircle2,
  Cloud,
  CloudOff,
  Copy,
  Database,
  LogIn,
  LogOut,
  RefreshCw,
  UserPlus,
  X,
} from 'lucide-react';
import { useStudy } from '../context/StudyContext';

interface CloudSyncModalProps {
  open: boolean;
  onClose: () => void;
}

const QUICK_SQL = `create table if not exists public.user_study_states (
  user_id uuid primary key references auth.users(id) on delete cascade,
  state_json jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.user_study_states enable row level security;
create policy "own_select" on public.user_study_states for select using (auth.uid() = user_id);
create policy "own_insert" on public.user_study_states for insert with check (auth.uid() = user_id);
create policy "own_update" on public.user_study_states for update using (auth.uid() = user_id) with check (auth.uid() = user_id);`;

export const CloudSyncModal: React.FC<CloudSyncModalProps> = ({ open, onClose }) => {
  const {
    isCloudEnabled,
    authUserEmail,
    syncStatus,
    lastSyncedAt,
    syncError,
    signInWithEmail,
    signUpWithEmail,
    signInWithGoogle,
    signOut,
    syncNow,
  } = useStudy();

  const [authTab, setAuthTab] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null);
  const [copiedSql, setCopiedSql] = useState(false);

  if (!open) return null;

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || password.length < 6) {
      setFeedback({ type: 'err', msg: '이메일과 6자 이상의 비밀번호를 입력해 주세요.' });
      return;
    }
    setSubmitting(true);
    setFeedback(null);

    const res =
      authTab === 'signin'
        ? await signInWithEmail(email.trim(), password)
        : await signUpWithEmail(email.trim(), password);

    setSubmitting(false);
    if (res.error) {
      setFeedback({ type: 'err', msg: res.error });
    } else {
      setFeedback({
        type: 'ok',
        msg:
          res.message ??
          (authTab === 'signin'
            ? '로그인 및 클라우드 동기화가 완료되었습니다!'
            : '회원가입 완료! 이메일 인증 또는 로그인 후 동기화됩니다.'),
      });
      setPassword('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-slate-950/65 backdrop-blur-xs" onClick={onClose} />

      <div className="relative w-full max-w-lg rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden animate-rise">
        {/* 헤더 */}
        <div className="bg-[#0b192c] text-white px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            {isCloudEnabled ? (
              <Cloud className="w-5 h-5 text-teal-400" />
            ) : (
              <CloudOff className="w-5 h-5 text-amber-400" />
            )}
            <div>
              <h2 className="font-display font-bold text-lg leading-tight">
                Supabase 클라우드 동기화
              </h2>
              <p className="text-xs text-slate-300 mt-0.5">
                PC ↔ 스마트폰 간 진도·오답·즐겨찾기·CBT 기록 자동 동기화
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          {/* 케이스 1: 아직 Supabase 환경변수 미설정 */}
          {!isCloudEnabled ? (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 text-xs sm:text-sm text-amber-950 space-y-1">
                <strong className="flex items-center gap-1.5">
                  <Database className="w-4 h-4 text-amber-600" />
                  현재는 브라우저 로컬 저장 모드로 동작 중입니다
                </strong>
                <p className="text-amber-900">
                  Supabase 무료 프로젝트 키만 연결하면 PC와 휴대폰의 학습 기록이 자동으로 동기화됩니다.
                </p>
              </div>

              <ol className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                <li className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <strong className="text-slate-900 block">1. Supabase 무료 프로젝트 생성</strong>
                  <span>supabase.com 로그인 → New Project 생성</span>
                </li>
                <li className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <strong className="text-slate-900">2. SQL Editor에서 테이블 생성 (1회)</strong>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(QUICK_SQL);
                        setCopiedSql(true);
                        setTimeout(() => setCopiedSql(false), 2000);
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0b192c] text-amber-300 text-[11px] font-bold cursor-pointer"
                    >
                      <Copy className="w-3 h-3" />
                      {copiedSql ? '복사됨 ✓' : 'SQL 복사'}
                    </button>
                  </div>
                  <p className="text-xs text-slate-500">
                    프로젝트의 <code className="font-mono-tech">supabase/schema.sql</code> 내용을 붙여넣고 Run 클릭
                  </p>
                </li>
                <li className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <strong className="text-slate-900 block">3. API 키 등록</strong>
                  <span className="text-xs text-slate-600">
                    • 로컬 실행: <code className="font-mono-tech">.env.local</code> 파일에{' '}
                    <code className="font-mono-tech">VITE_SUPABASE_URL</code>,{' '}
                    <code className="font-mono-tech">VITE_SUPABASE_ANON_KEY</code> 입력
                    <br />• GitHub Pages: 저장소 Settings → Secrets → Actions에 동일 이름으로 등록 후 재배포
                  </span>
                </li>
              </ol>
            </div>
          ) : authUserEmail ? (
            /* 케이스 2: 로그인 완료 & 동기화 활성 상태 */
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-teal-50 border border-teal-300 flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-bold text-teal-800 flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" />
                    클라우드 자동 동기화 연결됨
                  </div>
                  <div className="font-mono-tech text-sm font-bold text-slate-900 mt-0.5">
                    {authUserEmail}
                  </div>
                  <div className="text-xs text-slate-600 mt-1">
                    상태:{' '}
                    <strong>
                      {syncStatus === 'syncing'
                        ? '동기화 중...'
                        : syncStatus === 'error'
                          ? '오류 발생'
                          : '최신 상태 동기화됨'}
                    </strong>
                    {lastSyncedAt && ` · 최근 동기화: ${lastSyncedAt.slice(11, 19)}`}
                  </div>
                </div>
              </div>

              {syncError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800">
                  동기화 오류: {syncError} (supabase/schema.sql이 실행되었는지 확인해 주세요)
                </div>
              )}

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => syncNow()}
                  disabled={syncStatus === 'syncing'}
                  className="flex-1 py-3 rounded-xl bg-[#0b192c] hover:bg-slate-800 text-amber-300 font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  <RefreshCw className={`w-4 h-4 ${syncStatus === 'syncing' ? 'animate-spin' : ''}`} />
                  <span>지금 즉시 동기화</span>
                </button>

                <button
                  type="button"
                  onClick={async () => {
                    await signOut();
                    onClose();
                  }}
                  className="px-4 py-3 rounded-xl bg-slate-100 hover:bg-rose-100 text-slate-700 hover:text-rose-800 font-bold text-xs sm:text-sm flex items-center gap-1.5 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>로그아웃</span>
                </button>
              </div>
            </div>
          ) : (
            /* 케이스 3: Supabase 연결됨 · 로그인/회원가입 폼 */
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-1.5 bg-slate-100 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => {
                    setAuthTab('signin');
                    setFeedback(null);
                  }}
                  className={`py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
                    authTab === 'signin' ? 'bg-[#0b192c] text-white' : 'text-slate-600'
                  }`}
                >
                  <LogIn className="w-3.5 h-3.5" /> 로그인
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthTab('signup');
                    setFeedback(null);
                  }}
                  className={`py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
                    authTab === 'signup' ? 'bg-[#0b192c] text-white' : 'text-slate-600'
                  }`}
                >
                  <UserPlus className="w-3.5 h-3.5" /> 회원가입
                </button>
              </div>

              <form onSubmit={handleAuthSubmit} className="space-y-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">이메일</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="example@email.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    비밀번호 (6자 이상)
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                {feedback && (
                  <div
                    className={`p-3 rounded-xl text-xs font-semibold border ${
                      feedback.type === 'ok'
                        ? 'bg-teal-50 border-teal-300 text-teal-900'
                        : 'bg-rose-50 border-rose-300 text-rose-900'
                    }`}
                  >
                    {feedback.msg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-display font-bold text-sm cursor-pointer disabled:opacity-50"
                >
                  {submitting
                    ? '처리 중...'
                    : authTab === 'signin'
                      ? '이메일로 로그인하고 동기화 시작'
                      : '무료 계정 만들고 동기화 시작'}
                </button>
              </form>

              <div className="relative text-center text-xs text-slate-400">
                <span className="bg-white px-2 relative z-10">또는 간편 로그인</span>
                <div className="absolute inset-x-0 top-1/2 h-px bg-slate-200" />
              </div>

              <button
                type="button"
                onClick={async () => {
                  const res = await signInWithGoogle();
                  if (res.error) setFeedback({ type: 'err', msg: res.error });
                }}
                className="w-full py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-800 font-bold text-xs sm:text-sm cursor-pointer"
              >
                Google 계정으로 계속하기
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
