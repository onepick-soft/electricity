import React, { useState } from 'react';
import { Printer, Search } from 'lucide-react';

interface CheatRow {
  name: string;
  formula: string;
  unit: string;
  tip: string;
}

interface CheatGroup {
  id: string;
  title: string;
  badge: string;
  rows: CheatRow[];
}

const CHEAT_GROUPS: CheatGroup[] = [
  {
    id: 'basic',
    title: '① 기초 · 직류회로 필수 공식 (10개)',
    badge: '필수 기초',
    rows: [
      { name: '옴의 법칙', formula: 'V = I × R   (I = V ÷ R, R = V ÷ I)', unit: 'V, A, Ω', tip: 'mA는 ÷1,000, kΩ은 ×1,000 먼저!' },
      { name: '전력 3쌍둥이', formula: 'P = V × I = I² × R = V² ÷ R', unit: 'W (와트)', tip: '전압 절반 연결 시 전력은 1/4!' },
      { name: '전력량 (전기요금)', formula: 'W = P(와트) × t(시간, h)', unit: 'Wh / kWh', tip: '30분 = 0.5시간, 20분 = 1/3시간' },
      { name: '발열량 (줄의 법칙)', formula: 'H = 0.24 × I² × R × t(초) = 0.24 × P × t', unit: 'cal (칼로리)', tip: '시간 t는 반드시 "초(s)" 단위!' },
      { name: '전하량과 전류', formula: 'Q = I × t(초)   (I = Q ÷ t)', unit: 'C (쿨롱)', tip: '1분 = 60초 변환 필수!' },
      { name: '전압과 일(에너지)', formula: 'W = Q × V   (V = W ÷ Q)', unit: 'J (줄), V', tip: '1볼트 = 1쿨롱이 1줄의 일을 할 때' },
      { name: '전선의 저항', formula: 'R = ρ × (L ÷ A)', unit: 'Ω (옴)', tip: '잡아당겨 길이 n배 → 저항 n²배! 지름 2배 → 1/4배' },
      { name: '직렬 · 병렬 합성저항', formula: '직렬: R1+R2  |  병렬: (R1×R2)÷(R1+R2)', unit: 'Ω (옴)', tip: '동일 n개 병렬 = R÷n (3∥6=2, 6∥12=4)' },
      { name: '전압분배 · 전류분배', formula: '직렬 V1=V×[R1÷(R1+R2)]  |  병렬 I1=I×[R2÷(R1+R2)]', unit: 'V, A', tip: '전압은 내 저항(R1), 전류는 남의 저항(R2)!' },
      { name: '배율기 · 분류기', formula: '배율기 R=(m-1)rv  |  분류기 Rs=ra÷(m-1)', unit: 'Ω (옴)', tip: '전병배(전압-병렬-배율) / 전직분(전류-직렬-분류)' },
    ],
  },
  {
    id: 'theory',
    title: '② 전기이론 핵심 공식 (정전기 · 자기 · 교류 · 3상)',
    badge: '1과목 이론',
    rows: [
      { name: '쿨롱의 법칙 (정전기력)', formula: 'F = 9×10⁹ × (Q1 × Q2) ÷ r²', unit: 'N (뉴턴)', tip: '자석 사이는 상수 6.33×10⁴ 사용' },
      { name: '콘덴서 전하량 · 에너지', formula: 'Q = C × V  |  W = ½ C V² = ½ Q V', unit: 'C, J', tip: '콘덴서 병렬=C1+C2, 직렬=합분의 곱 (저항 반대!)' },
      { name: '기자력 · 자속밀도', formula: 'F = N × I [AT]  |  B = Φ ÷ A [T]', unit: 'AT, T(테슬라)', tip: '직선도선 자계 H = I ÷ (2πr)' },
      { name: '전자력(왼손) · 유도전압(오른손)', formula: 'F = B·I·l·sinθ  |  e = B·l·v·sinθ = -N(ΔΦ/Δt)', unit: 'N, V', tip: '왼전·오발! 직각(90°) 최대, 평행(0°) 0' },
      { name: '주파수 · 주기 · 실효값', formula: 'f = 1 ÷ T  |  V(실효) = Vm ÷ √2', unit: 'Hz, s, V', tip: '한국 상용 60Hz (ω = 2πf ≈ 377)' },
      { name: '임피던스 · 역률 · 공진', formula: 'Z = √[R²+(XL-XC)²]  |  cosθ = R÷Z  |  fr = 1÷(2π√LC)', unit: 'Ω, -, Hz', tip: '3:4:5 / 6:8:10 / cos0.8 ↔ sin0.6!' },
      { name: '단상 교류 3전력', formula: '유효 P=VI cosθ [W] | 무효 Pr=VI sinθ [var] | 피상 Pa=VI [VA]', unit: 'W, var, VA', tip: '역률 개선 = 전력용 콘덴서 병렬 설치' },
      { name: '3상 교류 (Y · Δ) 전력', formula: 'P = √3 × Vl × Il × cosθ', unit: 'W (와트)', tip: 'Y: Vl=√3Vp(220→380V) / Δ: Il=√3Ip / Y→Δ 전력 3배' },
      { name: '과도현상 시정수 (τ)', formula: 'R-C 회로: τ = R × C  |  R-L 회로: τ = L ÷ R', unit: 's (초)', tip: '정상값의 63.2% 도달 시간' },
    ],
  },
  {
    id: 'machinery',
    title: '③ 전기기기 핵심 공식 (직류기 · 동기기 · 변압기 · 유도기 · 정류기)',
    badge: '2과목 기기',
    rows: [
      { name: '직류 발전기 유기기전력', formula: 'E = (p × Z × Φ × N) ÷ (60 × a)', unit: 'V (볼트)', tip: '중피파이! 중권 a = p, 파권 a = 2' },
      { name: '동기속도 (Ns)', formula: 'Ns = (120 × f) ÷ P', unit: 'rpm', tip: '60Hz: 2극=3,600 / 4극=1,800 / 6극=1,200 rpm' },
      { name: '변압기 권수비 · V결선', formula: 'a = N1/N2 = V1/V2 = I2/I1  |  V결선 Pv = √3 P1', unit: '-, kVA', tip: '전류만 역수! 최대효율 = 철손(Pi) = 동손(Pc)' },
      { name: '유도전동기 슬립 · 실제속도', formula: 's = (Ns - N) ÷ Ns  |  N = Ns(1 - s)  |  f2 = s·f1', unit: '-, rpm, Hz', tip: '역회전 = 3선 중 임의의 2선 교체' },
      { name: '정류회로 평균 직류전압', formula: '단상반파 0.45E  |  단상전파 0.9E  |  3상전파 1.35El', unit: 'V (볼트)', tip: '0.45 구구단 (×1, ×2, ×3)!' },
    ],
  },
  {
    id: 'facilities',
    title: '④ 전기설비 계산식 & 최신 KEC 필수 수치',
    badge: '3과목 설비(KEC)',
    rows: [
      { name: '가공전선 이도(처짐) · 조도', formula: '이도 D = (W × S²) ÷ (8 × T)  |  조도 E = I ÷ r²', unit: 'm, lx(럭스)', tip: '경간 S 2배 → 이도 4배! 분모는 8T' },
      { name: '최신 KEC 핵심 암기 5대 수치', formula: '저압 AC 1,000V·DC 1,500V | 절연저항 1.0MΩ(500V↓) | ELB 30mA·0.03s', unit: 'KEC 기준', tip: '색상: L1갈·L2흑·L3회 / N청 / PE녹황 · 지중매설 1.0m/0.6m' },
    ],
  },
];

export const FormulaCheatSheet: React.FC = () => {
  const [filterText, setFilterText] = useState('');

  const q = filterText.trim().toLowerCase();
  const visibleGroups = CHEAT_GROUPS.map((g) => ({
    ...g,
    rows: g.rows.filter(
      (r) =>
        !q ||
        r.name.toLowerCase().includes(q) ||
        r.formula.toLowerCase().includes(q) ||
        r.tip.toLowerCase().includes(q) ||
        r.unit.toLowerCase().includes(q)
    ),
  })).filter((g) => g.rows.length > 0);

  return (
    <div className="space-y-6">
      {/* 상단 검색 & 인쇄 바 */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder="전체 26개 공식 중 빠르게 찾기 (예: 전력량, 발열량, 슬립, KEC, 권수비...)"
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-slate-500"
          />
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="px-4 py-2.5 rounded-xl bg-[#0b192c] hover:bg-slate-800 text-amber-300 text-xs font-bold flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          <span>요약표 인쇄 / PDF 저장</span>
        </button>
      </div>

      {/* 과목별 압축 요약표 */}
      {visibleGroups.map((group) => (
        <section
          key={group.id}
          className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-2xs"
        >
          <div className="bg-[#0b192c] text-white px-5 py-3.5 flex items-center justify-between gap-2">
            <h2 className="font-display font-bold text-base sm:text-lg">{group.title}</h2>
            <span className="text-[11px] font-mono-tech font-bold px-2.5 py-0.5 rounded bg-amber-500 text-slate-950 shrink-0">
              {group.badge}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold">
                  <th className="py-3 px-4 w-[22%] min-w-[130px]">공식명</th>
                  <th className="py-3 px-4 w-[38%] min-w-[230px]">핵심 공식</th>
                  <th className="py-3 px-4 w-[12%] min-w-[85px]">단위</th>
                  <th className="py-3 px-4 w-[28%] min-w-[200px]">시험장 1초 암기 팁</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {group.rows.map((row) => (
                  <tr key={row.name} className="hover:bg-amber-50/40 transition">
                    <td className="py-3 px-4 font-bold text-slate-900">{row.name}</td>
                    <td className="py-3 px-4 font-mono-tech font-bold text-[#0b192c]">
                      {row.formula}
                    </td>
                    <td className="py-3 px-4 font-mono-tech text-teal-800 font-semibold">
                      {row.unit}
                    </td>
                    <td className="py-3 px-4 text-slate-600">{row.tip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </div>
  );
};
