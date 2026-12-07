import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  Circle,
  Filter,
  RotateCcw,
  Search,
  Sparkles,
} from 'lucide-react';

interface VocabRow {
  id: string;
  word: string;
  easyMeaning: string;
  relatedWord: string;
  relatedDesc: string;
}

interface VocabSection {
  id: string;
  num: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  rows: VocabRow[];
}

const VOCAB_SECTIONS: VocabSection[] = [
  {
    id: 'machinery',
    num: '1',
    title: '발전기 · 전동기 · 변압기 관련 단어',
    shortTitle: '발전기·전동기',
    subtitle: '2과목 전기기기 문제에 가장 자주 등장하는 부품·동작 핵심 단어들입니다.',
    rows: [
      {
        id: 'v-armature',
        word: '전기자',
        easyMeaning: '전기를 받아 힘을 내거나(모터) 전기를 만들어내는(발전기) 회전·동작 핵심 코일',
        relatedWord: '계자(권선)',
        relatedDesc: '자석 힘을 만드는 코일',
      },
      {
        id: 'v-sep-excited',
        word: '타여자기',
        easyMeaning: '자석 코일 전원을 자기 자신이 아닌 외부 별도 전원에서 끌어 쓰는 직류기',
        relatedWord: '분권 / 직권 / 복권',
        relatedDesc: '자석 코일 연결 방식 차이 (자여자 방식)',
      },
      {
        id: 'v-shunt-gen',
        word: '직류 분권발전기',
        easyMeaning: '만든 직류 전기를 자석 코일과 쓰는 곳(부하)에 나란히 나눠주며 비교적 일정한 전압을 내는 발전기',
        relatedWord: '잔류자기',
        relatedDesc: '외부 전원 없이 처음 전압을 띄우는 아주 약한 남은 자석 힘',
      },
      {
        id: 'v-series-motor',
        word: '직류 직권전동기',
        easyMeaning: '처음 출발 힘(기동 토크)이 매우 세서 전철·크레인에 쓰지만, 짐 없이 돌리면 속도가 폭주하는 모터',
        relatedWord: '무부하 운전 금지',
        relatedDesc: '직권전동기는 반드시 짐(부하)을 걸고 돌려야 안전',
      },
      {
        id: 'v-neutral-zone',
        word: '중성점 (기하학적 중성축)',
        easyMeaning: '자석 힘이 0이 되어 불꽃(스파크) 없이 깔끔하게 전류를 주고받는 기준 위치',
        relatedWord: '전기자 반작용',
        relatedDesc: '부하 전류 때문에 자석 기준점이 쏠리는 현상',
      },
      {
        id: 'v-interpole',
        word: '보극',
        easyMeaning: '중성점 쏠림을 잡아 브러시 불꽃을 줄이려고 주자석 사이에 넣는 작은 보조 자석',
        relatedWord: '브러시 · 정류자',
        relatedDesc: '회전하는 쪽과 바깥 선을 잇고 교류↔직류를 바꾸는 접점 부품',
      },
      {
        id: 'v-no-load',
        word: '무부하',
        easyMeaning: '짐(일거리)을 안 실어 전류를 거의 안 쓰는 빈 상태',
        relatedWord: '전부하 / 과부하',
        relatedDesc: '정격 꽉 찬 상태 / 정격을 넘긴 과한 상태',
      },
      {
        id: 'v-sync-machine',
        word: '3상 동기기',
        easyMeaning: '3상 교류 박자에 딱 맞춰 같은 속도로 도는 전동기·발전기',
        relatedWord: '동기속도 (Ns)',
        relatedDesc: '교류 주파수(f)와 극수(P)로 정해지는 이론상 회전 속도 (120f/P)',
      },
      {
        id: 'v-damper',
        word: '제동 권선',
        easyMeaning: '속도가 흔들릴 때 브레이크처럼 잡아 출렁임을 막는 코일',
        relatedWord: '난조',
        relatedDesc: '속도가 목표 박자 주변에서 앞뒤로 흔들리는 현상',
      },
      {
        id: 'v-induction',
        word: '3상 유도 전동기',
        easyMeaning: '3상 교류로 빙글빙글 도는 자석 힘을 만들어 안쪽 축을 끌고 도는 공장용 모터',
        relatedWord: '회전자계',
        relatedDesc: '빙글빙글 돌며 회전자를 끌어당기는 자석 힘',
      },
      {
        id: 'v-slip',
        word: '슬립 (s)',
        easyMeaning: '자석 속도(동기속도)보다 실제 축이 얼마나 뒤처져 도는지 그 비율',
        relatedWord: '회전자 / 고정자',
        relatedDesc: '모터 안에서 실제로 도는 축 부분 / 바깥에 고정된 코일 부분',
      },
      {
        id: 'v-proportional-shift',
        word: '비례추이',
        easyMeaning: '2차 저항을 늘리면 슬립 등 관련 특성이 같은 비율로 따라 움직이는 성질',
        relatedWord: '2차 저항',
        relatedDesc: '권선형 유도전동기 회전자 쪽에 추가하거나 조절하는 저항',
      },
      {
        id: 'v-sync-condenser',
        word: '동기조상기',
        easyMeaning: '짐을 달지 않고(무부하) 돌면서 역률(효율 비율)을 조절하는 전용 동기 모터',
        relatedWord: '과여자 / 부족여자',
        relatedDesc: '자석 전류를 세게(콘덴서 역할) / 약하게(리액터 역할) 넣는 상태',
      },
      {
        id: 'v-reactor',
        word: '리액터',
        easyMeaning: '코일 성질처럼 작용해 전압이 너무 높을 때 낮추거나 전류를 제한하는 장치·작용',
        relatedWord: '콘덴서',
        relatedDesc: '전류 박자를 앞당겨 역률을 높이고 전압을 받쳐주는 장치',
      },
      {
        id: 'v-turns-ratio',
        word: '권수비 (a)',
        easyMeaning: '변압기 1차 코일 감은 수와 2차 코일 감은 수의 비율 (전압을 올리고 내리는 배율)',
        relatedWord: '철손 / 동손',
        relatedDesc: '전원만 켜도 생기는 철심 손실(무부하손) / 전류가 흐를 때 코일 열손실(부하손)',
      },
      {
        id: 'v-inverter',
        word: '인버터 vs 컨버터',
        easyMeaning: '인버터는 직류(DC)→교류(AC), 컨버터(정류기)는 교류(AC)→직류(DC)로 바꾸는 장치',
        relatedWord: '사이리스터 (SCR)',
        relatedDesc: '게이트(G) 신호로 전류를 켜고 끄는 전력용 반도체 스위치 (A·K·G 3단자)',
      },
    ],
  },
  {
    id: 'insulation',
    num: '2',
    title: '절연 · 변압기 관리 · 전력 효율 단어',
    shortTitle: '절연·변압기·효율',
    subtitle: '변압기 보호·열화 방지·절연 등급·역률 계산에 단골로 나오는 단어들입니다.',
    rows: [
      {
        id: 'v-insulator',
        word: '절연물',
        easyMeaning: '전기가 새거나 감전·합선되지 않게 전류를 막아주는 재료',
        relatedWord: '도선 (도체)',
        relatedDesc: '전기가 잘 통하게 길을 만들어 주는 구리·알루미늄 선',
      },
      {
        id: 'v-class-e',
        word: 'E종 절연물',
        easyMeaning: '최고 허용온도가 120℃인 절연 등급 (합성수지 계열 등)',
        relatedWord: 'Y·A·E·B·F·H·C종',
        relatedDesc: '절연 온도 등급 (90 / 105 / 120 / 130 / 155 / 180 / 180℃ 초과)',
      },
      {
        id: 'v-trans-oil',
        word: '변압기유 (절연유)',
        easyMeaning: '변압기 안에서 절연과 열 식히기(냉각)를 함께 해주는 전용 기름',
        relatedWord: '절연내력',
        relatedDesc: '절연물이 높은 전압을 뚫리지 않고 버텨내는 힘',
      },
      {
        id: 'v-deterioration',
        word: '열화',
        easyMeaning: '열·공기·수분 탓에 기름이나 절연 피복이 오래돼 늙고 변질되는 현상',
        relatedWord: '산화 · 슬러지',
        relatedDesc: '산소와 만나 기름이 변질되고 바닥에 찌꺼기가 생기는 현상',
      },
      {
        id: 'v-conservator',
        word: '콘서베이터',
        easyMeaning: '변압기 기름통 위 보조 탱크로 기름과 공기가 닿는 면적을 줄여 열화를 방지하는 장치',
        relatedWord: '브리더 (호흡기)',
        relatedDesc: '드나드는 공기 속 수분(습기)을 실리카겔로 빨아들이는 장치',
      },
      {
        id: 'v-buchholz',
        word: '부흐홀츠 계전기',
        easyMeaning: '변압기 본체와 콘서베이터 사이 파이프에 달아 내부 고장 가스를 감지해 경보·차단하는 보호장치',
        relatedWord: '방압장치',
        relatedDesc: '내부 압력이 위험하게 높아질 때 가스를 빼내 폭발을 막는 안전밸브',
      },
      {
        id: 'v-power-factor',
        word: '역률 (cosθ)',
        easyMeaning: '전체 전기 힘(피상전력) 중 실제로 일하는 진짜 힘(유효전력)이 차지하는 효율 비율',
        relatedWord: '유효전력 / 무효전력',
        relatedDesc: '진짜 일하는 힘 [W] / 자석·박자 유지에 쓰이는 힘 [Var]',
      },
      {
        id: 'v-insulation-res',
        word: '절연저항 (MΩ)',
        easyMeaning: '전선 피복이 전기가 새지 않게 얼마나 단단히 막아주는지 숫자로 잰 값 (클수록 안전)',
        relatedWord: '메거 (Megger)',
        relatedDesc: '직류 시험전압(250·500·1,000V)을 쏴서 절연저항을 재는 전용 계측기',
      },
      {
        id: 'v-max-eff',
        word: '최대효율 조건',
        easyMeaning: '변압기가 가장 알뜰하게 일하는 순간으로, 고정 손실(철손)과 변하는 손실(동손)이 같아질 때',
        relatedWord: '전일효율',
        relatedDesc: '하루 24시간 동안 변압기가 쓴 총 전력량 기준의 효율',
      },
    ],
  },
  {
    id: 'theory',
    num: '3',
    title: '전기이론 · 교류 · 자기 핵심 단어',
    shortTitle: '전기이론·자기',
    subtitle: '1과목 전기이론에서 공식보다 먼저 뜻을 알아야 문제가 읽히는 핵심 단어들입니다.',
    rows: [
      {
        id: 'v-emf',
        word: '기전력 (E)',
        easyMeaning: '건전지나 발전기 안에서 전류를 밀어내기 위해 만들어내는 원래 전기 힘',
        relatedWord: '단자전압 / 전압강하',
        relatedDesc: '바깥으로 실제 나오는 전압 / 전선·저항을 지나며 깎여 줄어든 전압',
      },
      {
        id: 'v-impedance',
        word: '임피던스 (Z)',
        easyMeaning: '교류 회로에서 저항(R)과 코일·콘덴서 방해(X)를 모두 합친 총 방해 힘 [Ω]',
        relatedWord: '리액턴스 (XL, XC)',
        relatedDesc: '교류에서 코일(XL)이나 콘덴서(XC)가 전류를 방해하는 성질',
      },
      {
        id: 'v-resonance',
        word: '공진',
        easyMeaning: '코일 방해(XL)와 콘덴서 방해(XC)가 딱 같아져 서로 상쇄되는 특별한 상태',
        relatedWord: '공진주파수 (f0)',
        relatedDesc: '공진이 일어나는 딱 맞는 주파수 (직렬공진은 전류 최대, 병렬공진은 임피던스 최대)',
      },
      {
        id: 'v-rms',
        word: '실효값',
        easyMeaning: '출렁이는 교류가 직류와 똑같은 열(일)을 낼 때의 실력 대표값 (우리 집 220V가 실효값!)',
        relatedWord: '최대값 (Vm)',
        relatedDesc: '교류 파도에서 가장 높이 올라간 꼭대기 값 (실효값 × √2)',
      },
      {
        id: 'v-phase',
        word: '위상 · 위상차',
        easyMeaning: '교류 파도가 지금 어느 박자에 와 있는지(위상), 두 파도가 몇 도 어긋났는지(위상차)',
        relatedWord: '진상 / 지상',
        relatedDesc: '전류 박자가 전압보다 앞섬(콘덴서) / 뒤처짐(코일·모터)',
      },
      {
        id: 'v-flux',
        word: '자속 (Φ) · 자속밀도 (B)',
        easyMeaning: '자석에서 나오는 보이지 않는 힘의 줄기 전체 양(자속, Wb)과 단위 넓이당 빽빽함(자속밀도, T)',
        relatedWord: '기자력 / 자기저항',
        relatedDesc: '자석 힘을 밀어주는 힘(NI) / 자속 통과를 방해하는 정도 (전기회로 V, R과 쌍둥이)',
      },
      {
        id: 'v-induction-law',
        word: '전자유도 · 렌츠의 법칙',
        easyMeaning: '자석을 코일에 가까이하거나 멀리하면 전압이 생기고(전자유도), 그 변화를 방해하는 방향으로 흐름(렌츠)',
        relatedWord: '플레밍 왼손 / 오른손',
        relatedDesc: '왼전(왼손=전동기 힘 방향) / 오발(오른손=발전기 유도전류 방향)',
      },
      {
        id: 'v-eddy',
        word: '와전류 (맴돌이전류)',
        easyMeaning: '자석이 변할 때 쇠덩어리 안에 소용돌이처럼 쓸데없이 생겨 열을 내는 전류',
        relatedWord: '성층철심 (규소강판)',
        relatedDesc: '와전류 열손실을 줄이려고 얇은 철판을 절연해 겹겹이 쌓은 철심',
      },
      {
        id: 'v-time-const',
        word: '시정수 (τ)',
        easyMeaning: '스위치를 켠 뒤 전류·전압이 목표치의 약 63.2%까지 도달하는 데 걸리는 반응 시간',
        relatedWord: 'RC / L÷R',
        relatedDesc: '콘덴서 회로는 R×C, 코일 회로는 L÷R로 시정수 계산',
      },
    ],
  },
  {
    id: 'wiring',
    num: '4',
    title: '배선 · 공구 · 옥내공사 핵심 단어',
    shortTitle: '배선·공구·공사',
    subtitle: '3과목 전기설비에서 현장 공구·스위치·전선관 시공 용어를 쉽게 풀었습니다.',
    rows: [
      {
        id: 'v-wires',
        word: '상도체 · 중성선 · 보호도체',
        easyMeaning: '전기가 들어오는 선(L1 갈·L2 흑·L3 회), 돌아가는 선(N 청), 안전 접지선(PE 녹황)',
        relatedWord: 'KEC 전선 색상',
        relatedDesc: '갈·흑·회(3상) / 청(중성선) / 녹-황 가로 줄무늬(보호도체)',
      },
      {
        id: 'v-switches',
        word: '단로 · 3로 · 4로 스위치',
        easyMeaning: '전등 1개를 1곳에서 켜고 끄면 단로, 2곳(계단 위아래)은 3로 2개, 3곳 이상은 중간에 4로 추가',
        relatedWord: '점멸 (개폐)',
        relatedDesc: '전등 불을 켜거나 끄는 동작',
      },
      {
        id: 'v-boxes',
        word: '아웃렛 박스 · 풀박스',
        easyMeaning: '전선관끼리 만나거나 전선을 이어 붙일 때 반드시 쓰는 전용 연결 상자 (관 속 접속 금지!)',
        relatedWord: '관내 접속 금지',
        relatedDesc: '파이프·몰드 안에서는 절대 전선을 잇지 않고 박스 안에서만 접속',
      },
      {
        id: 'v-pipe-tools',
        word: '리머 · 오스터 · 히키',
        easyMeaning: '금속관 자른 안쪽 다듬기(리머), 관 끝 나사 내기(오스터), 금속관 구부리기(히키·벤더)',
        relatedWord: '와이어 스트리퍼 / 토치램프',
        relatedDesc: '전선 피복 벗기기 / 합성수지관(플라스틱) 가열해 구부리기',
      },
      {
        id: 'v-bend-radius',
        word: '굴곡 반지름',
        easyMeaning: '전선관을 구부릴 때 꺾이는 곡선의 반지름 (전선이 잘 들어가게 관 안지름의 6배 이상 유지)',
        relatedWord: '굴곡 개소 3개소',
        relatedDesc: '직각에 가까운 꺾임은 3군데(합계 270°) 이하로 제한',
      },
      {
        id: 'v-concealed',
        word: '은폐 장소',
        easyMeaning: '천장 속이나 벽 안처럼 겉에서 보이지 않는 공간 (점검 가능/불가능으로 구분)',
        relatedWord: '금속관 · 합성수지관 · 케이블',
        relatedDesc: '점검할 수 없는 은폐 장소에도 시공 가능한 안전한 배선 방식',
      },
      {
        id: 'v-shunt-mult',
        word: '분류기 · 배율기',
        easyMeaning: '전류계 측정 범위를 늘려주는 병렬 저항(분류기) / 전압계 측정 범위를 늘려주는 직렬 저항(배율기)',
        relatedWord: '전직분 · 전병배',
        relatedDesc: '전류계는 직렬(분류기 짝꿍) · 전압계는 병렬(배율기 짝꿍)',
      },
      {
        id: 'v-short-ground',
        word: '단락(합선) vs 지락',
        easyMeaning: '단락은 (+)(-) 전선끼리 직접 맞닿아 엄청난 전류가 튀는 사고, 지락은 전기가 땅으로 새는 사고',
        relatedWord: '과전류',
        relatedDesc: '허용치보다 너무 큰 전류가 흘러 전선이 과열되는 위험 상태',
      },
    ],
  },
  {
    id: 'safety',
    num: '5',
    title: '접지 · 차단기 · 안전 · 배전설비 단어',
    shortTitle: '접지·차단기·안전',
    subtitle: '감전 예방, 누전차단기, 전봇대·지중선로, 조명 시험 단골 단어 총정리입니다.',
    rows: [
      {
        id: 'v-grounding-sys',
        word: '단독 · 공통 · 통합 접지',
        easyMeaning: '기기별 따로 접지(단독), 고압·저압 접지극 연결(공통), 건물 모든 접지·피뢰까지 하나로 묶기(통합)',
        relatedWord: '보호접지 (PE)',
        relatedDesc: '기기 금속 껍데기에 전기가 샐 때 땅으로 빼 감전을 막는 안전선',
      },
      {
        id: 'v-elb',
        word: '누전차단기 (ELB / RCD)',
        easyMeaning: '들어간 전류와 돌아나온 전류 차이를 감지해 0.03초 만에 전기를 끊어 사람을 살리는 차단기',
        relatedWord: '영상변류기 (ZCT)',
        relatedDesc: '누전차단기 안에서 30mA 이하의 아주 작은 누설전류를 잡아내는 센서',
      },
      {
        id: 'v-mccb',
        word: '배선용 차단기 (MCCB)',
        easyMeaning: '과부하나 합선(단락)으로 큰 전류가 흐를 때 전선을 보호하기 위해 자동으로 내려가는 차단기',
        relatedWord: '중성선 퓨즈 금지',
        relatedDesc: '중성선(N)과 보호도체(PE)에는 단독 퓨즈·차단기를 달면 절대 안 됨',
      },
      {
        id: 'v-la',
        word: '피뢰기 (LA)',
        easyMeaning: '벼락(낙뢰)으로 순간 엄청난 전압이 들어올 때 땅으로 빼내고 뒤따르는 전류(속류)를 끊어주는 장치',
        relatedWord: '컷아웃 스위치 (COS)',
        relatedDesc: '전봇대 변압기 1차 측에 달아 과부하·고장 전류를 끊어주는 퓨즈 스위치',
      },
      {
        id: 'v-guy-wire',
        word: '지선 · 수평지선',
        easyMeaning: '전봇대가 한쪽으로 넘어지지 않게 당겨 매는 와이어 줄 (도로 위를 가로지르면 수평지선, 높이 5m 이상)',
        relatedWord: '지선 안전율 2.5',
        relatedDesc: '지선이 끊어지지 않고 버텨야 하는 강도 여유 기준 (소선 3가닥 이상 꼬임)',
      },
      {
        id: 'v-sag',
        word: '이도 (처짐, D) · 경간 (S)',
        easyMeaning: '전봇대 사이 거리(경간 S)에서 전선이 아래로 축 처진 깊이(이도 D = WS² / 8T)',
        relatedWord: '전주 매설 깊이 1/6',
        relatedDesc: '15m 이하 전봇대는 전체 길이의 1/6 이상 땅속에 묻어야 안전',
      },
      {
        id: 'v-underground',
        word: '직접매설식 · 관로식 · 암거식',
        easyMeaning: '땅속 케이블 시공 3방식 (직접 묻기 / 파이프 속 넣기 / 사람이 걸어 들어가는 지하 터널)',
        relatedWord: '매설 깊이 1.0m / 0.6m',
        relatedDesc: '직접매설 시 차도(중량물) 1.0m 이상, 인도(기타) 0.6m 이상',
      },
      {
        id: 'v-lighting',
        word: '광속(lm) · 조도(lx) · 광도(cd)',
        easyMeaning: '전구에서 나오는 전체 빛 다발(광속 lm), 책상 위 밝기(조도 lx), 한 방향 빛의 세기(광도 cd)',
        relatedWord: '거리 제곱 반비례',
        relatedDesc: '전구에서 거리가 2배 멀어지면 책상 밝기(조도)는 1/4로 줄어듦 (E = I/r²)',
      },
    ],
  },
];

const MEMORIZED_KEY = 'core_vocab_memorized_v1';

export const CoreVocabPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSectionId, setSelectedSectionId] = useState<string>('all');
  const [onlyUnmemorized, setOnlyUnmemorized] = useState(false);
  const [memorizedIds, setMemorizedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(MEMORIZED_KEY);
      if (saved) return JSON.parse(saved) as string[];
    } catch {
      // ignore
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(MEMORIZED_KEY, JSON.stringify(memorizedIds));
    } catch {
      // ignore
    }
  }, [memorizedIds]);

  const totalCount = useMemo(
    () => VOCAB_SECTIONS.reduce((sum, sec) => sum + sec.rows.length, 0),
    []
  );

  const toggleMemorized = (id: string) => {
    setMemorizedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredSections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return VOCAB_SECTIONS.filter((sec) => selectedSectionId === 'all' || sec.id === selectedSectionId)
      .map((sec) => ({
        ...sec,
        rows: sec.rows.filter((row) => {
          if (onlyUnmemorized && memorizedIds.includes(row.id)) return false;
          if (!q) return true;
          return (
            row.word.toLowerCase().includes(q) ||
            row.easyMeaning.toLowerCase().includes(q) ||
            row.relatedWord.toLowerCase().includes(q) ||
            row.relatedDesc.toLowerCase().includes(q)
          );
        }),
      }))
      .filter((sec) => sec.rows.length > 0);
  }, [searchQuery, selectedSectionId, onlyUnmemorized, memorizedIds]);

  const visibleWordCount = filteredSections.reduce((sum, sec) => sum + sec.rows.length, 0);
  const pct = totalCount > 0 ? Math.round((memorizedIds.length / totalCount) * 100) : 0;

  return (
    <div className="space-y-6 pb-10">
      {/* 상단 히어로 배너 */}
      <section className="rounded-3xl blueprint-grid text-white p-6 sm:p-8 border border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono-tech font-bold px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 border border-amber-400/35">
            <BookOpenCheck className="w-3.5 h-3.5" />
            NO-BASE VOCAB TABLE · 기출 핵심 단어 총정리 ({totalCount}개)
          </span>
          <span className="text-xs font-mono-tech text-teal-300 font-bold">
            암기 체크: {memorizedIds.length}/{totalCount} ({pct}%)
          </span>
        </div>

        <h1 className="font-display text-2xl sm:text-3xl font-bold leading-snug">
          시험에 자주 나오는 <span className="text-amber-300">전기 기초 · 기출 핵심 단어장</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl">
          전기자·보극·슬립·콘서베이터·역률처럼 시험 문제를 읽을 때 뜻이 막혀서 못 푸는 핵심 단어들을
          <strong> 초보자 눈높이 쉬운 뜻</strong>과 <strong>함께 알아둘 짝꿍 단어</strong>로 한눈에 표로 정리했습니다.
          외운 단어는 왼쪽 체크 표시를 눌러 걸러내며 반복 암기해 보세요!
        </p>

        {/* 암기 진도 게이지 */}
        <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-amber-400 transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
      </section>

      {/* 검색 + 카테고리 필터 + 안 외운 단어만 보기 */}
      <section className="rounded-2xl bg-white border border-slate-200 p-4 shadow-2xs space-y-3">
        <div className="flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="모르는 단어를 검색하세요 (예: 전기자, 보극, 슬립, 콘서베이터, 역률, 브리더...)"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setOnlyUnmemorized((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                onlyUnmemorized
                  ? 'bg-[#0b192c] text-amber-300 border-[#0b192c]'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <Filter className="w-3.5 h-3.5" />
              <span>안 외운 단어만</span>
            </button>

            {memorizedIds.length > 0 && (
              <button
                type="button"
                onClick={() => setMemorizedIds([])}
                title="암기 체크 전체 초기화"
                className="inline-flex items-center gap-1 px-2.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold transition cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">초기화</span>
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedSectionId('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
              selectedSectionId === 'all'
                ? 'bg-amber-500 text-slate-950 border-amber-400'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            전체 ({totalCount})
          </button>
          {VOCAB_SECTIONS.map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => setSelectedSectionId(sec.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                selectedSectionId === sec.id
                  ? 'bg-[#0b192c] text-white border-[#0b192c]'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {sec.num}. {sec.shortTitle} ({sec.rows.length})
            </button>
          ))}
        </div>
      </section>

      {/* 주제별 단어표 */}
      {filteredSections.length === 0 ? (
        <div className="rounded-2xl bg-white border border-slate-200 p-10 text-center space-y-2">
          <Sparkles className="w-8 h-8 text-amber-500 mx-auto" />
          <div className="font-display font-bold text-slate-900">
            {onlyUnmemorized && memorizedIds.length === totalCount
              ? '축하합니다! 모든 핵심 단어를 다 외우셨습니다 🎉'
              : '검색 조건에 맞는 단어가 없습니다.'}
          </div>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedSectionId('all');
              setOnlyUnmemorized(false);
            }}
            className="mt-2 px-4 py-2 rounded-xl bg-[#0b192c] text-amber-300 text-xs font-bold cursor-pointer"
          >
            전체 단어 다시 보기
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="text-xs font-mono-tech text-slate-500 px-1">
            현재 표시 중: <strong>{visibleWordCount}개</strong> 단어 (체크 박스를 눌러 암기 완료 표시)
          </div>

          {filteredSections.map((sec) => (
            <section key={sec.id} className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-xl bg-[#0b192c] text-amber-400 font-mono-tech font-bold text-sm flex items-center justify-center shrink-0">
                    {sec.num}
                  </span>
                  <div>
                    <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                      {sec.title}
                    </h2>
                    <p className="text-xs text-slate-500">{sec.subtitle}</p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200 shadow-2xs overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[660px]">
                  <thead>
                    <tr className="bg-[#0b192c] text-white text-xs sm:text-sm">
                      <th className="py-3 px-3 font-bold w-12 text-center">암기</th>
                      <th className="py-3 px-4 font-bold w-40 sm:w-44 text-amber-300">단어</th>
                      <th className="py-3 px-4 font-bold">초보자 기준 쉬운 뜻</th>
                      <th className="py-3 px-4 font-bold w-64 sm:w-72 text-teal-300">
                        함께 알아둘 비슷한 급 단어
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-xs sm:text-sm text-slate-700">
                    {sec.rows.map((row) => {
                      const done = memorizedIds.includes(row.id);
                      return (
                        <tr
                          key={row.id}
                          className={`transition ${
                            done ? 'bg-teal-50/50 text-slate-500' : 'hover:bg-amber-50/40'
                          }`}
                        >
                          <td className="py-3.5 px-3 text-center align-top">
                            <button
                              type="button"
                              onClick={() => toggleMemorized(row.id)}
                              title={done ? '암기 완료 해제' : '외웠음 체크'}
                              className="p-1 rounded-lg hover:bg-slate-100 cursor-pointer"
                            >
                              {done ? (
                                <CheckCircle2 className="w-5 h-5 text-teal-600" />
                              ) : (
                                <Circle className="w-5 h-5 text-slate-300 hover:text-amber-500" />
                              )}
                            </button>
                          </td>
                          <td className="py-3.5 px-4 align-top">
                            <span
                              className={`font-display font-bold text-sm ${
                                done ? 'line-through text-slate-400' : 'text-slate-900'
                              }`}
                            >
                              {row.word}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 align-top leading-relaxed">
                            {row.easyMeaning}
                          </td>
                          <td className="py-3.5 px-4 align-top leading-relaxed">
                            <span className="inline-block font-bold text-teal-900 bg-teal-50 border border-teal-200 px-2 py-0.5 rounded-md text-xs mr-1.5">
                              {row.relatedWord}
                            </span>
                            <span className="text-xs text-slate-600">{row.relatedDesc}</span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          ))}
        </div>
      )}

      {/* 다음 단계 연결 */}
      <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#0b192c] text-white p-5 border border-slate-800">
        <div>
          <div className="text-xs font-mono-tech text-amber-300 font-bold">NEXT STEP</div>
          <div className="font-display font-bold text-base sm:text-lg mt-0.5">
            단어 뜻이 눈에 익었다면, 바로 단원별 문제은행이나 실전 CBT에서 확인해 보세요!
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            to="/glossary"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-bold transition"
          >
            <span>ㄱ~ㅎ 전체 용어 사전</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/quiz"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs sm:text-sm font-bold transition"
          >
            <span>단원별 문제은행 풀기</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};
