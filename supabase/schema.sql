-- 전기기능사 합격 연구소: 사용자별 학습 진도·오답·즐겨찾기·CBT 기록 클라우드 동기화 테이블
-- Supabase 대시보드 → SQL Editor → New query 에 그대로 붙여넣고 Run 하세요.

create table if not exists public.user_study_states (
  user_id uuid primary key references auth.users(id) on delete cascade,
  state_json jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- authenticated 역할에 테이블 접근 권한 명시 부여 (permission denied 오류 해결)
grant usage on schema public to authenticated;
grant select, insert, update, delete on table public.user_study_states to authenticated;

-- Row Level Security (RLS) 활성화: 로그인한 본인 데이터만 읽기/쓰기 가능
alter table public.user_study_states enable row level security;

drop policy if exists "Users can view own study state" on public.user_study_states;
create policy "Users can view own study state"
  on public.user_study_states
  for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own study state" on public.user_study_states;
create policy "Users can insert own study state"
  on public.user_study_states
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own study state" on public.user_study_states;
create policy "Users can update own study state"
  on public.user_study_states
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete own study state" on public.user_study_states;
create policy "Users can delete own study state"
  on public.user_study_states
  for delete
  to authenticated
  using (auth.uid() = user_id);
