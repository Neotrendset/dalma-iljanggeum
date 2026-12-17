// 달마일장금 · 당사주 핵심 계산 엔진
// 기준 문헌: 「당사주와 일장경 - OCR 통합본.md」, 「전통 일장 도설 · 命 / 左掌」

export const JIJI = [
  { idx: 0, ko: '자', hanja: '子', animal: '쥐', time: '자시 (23:30~01:30)', element: '수(水)' },
  { idx: 1, ko: '축', hanja: '丑', animal: '소', time: '축시 (01:30~03:30)', element: '토(土)' },
  { idx: 2, ko: '인', hanja: '寅', animal: '범', time: '인시 (03:30~05:30)', element: '목(木)' },
  { idx: 3, ko: '묘', hanja: '卯', animal: '토끼', time: '묘시 (05:30~07:30)', element: '목(木)' },
  { idx: 4, ko: '진', hanja: '辰', animal: '용', time: '진시 (07:30~09:30)', element: '토(土)' },
  { idx: 5, ko: '사', hanja: '巳', animal: '뱀', time: '사시 (09:30~11:30)', element: '화(火)' },
  { idx: 6, ko: '오', hanja: '午', animal: '말', time: '오시 (11:30~13:30)', element: '화(火)' },
  { idx: 7, ko: '미', hanja: '未', animal: '양', time: '미시 (13:30~15:30)', element: '토(土)' },
  { idx: 8, ko: '신', hanja: '申', animal: '원숭이', time: '신시 (15:30~17:30)', element: '금(金)' },
  { idx: 9, ko: '유', hanja: '酉', animal: '닭', time: '유시 (17:30~19:30)', element: '금(金)' },
  { idx: 10, ko: '술', hanja: '戌', animal: '개', time: '술시 (19:30~21:30)', element: '토(土)' },
  { idx: 11, ko: '해', hanja: '亥', animal: '돼지', time: '해시 (21:30~23:30)', element: '수(水)' },
];

export const YUKDO_INFO = {
  불도: {
    name: '불도',
    hanja: '佛道',
    gwanseum: '성관음보살(聖觀音)',
    samhak: '혜(慧 · 지혜)',
    desc: '자비와 복덕, 지혜를 주관하는 도. 내면의 지혜를 밝히고 베푸는 공덕이 큽니다.',
    color: '#9A6B2F',
  },
  귀도: {
    name: '귀도',
    hanja: '鬼道',
    gwanseum: '천수관음보살(千手觀音)',
    samhak: '계(戒 · 탐욕 다스림)',
    desc: '탐욕과 집착을 경계하고 계율로 마음을 닦아야 막힘이 풀리는 도입니다.',
    color: '#6B4C35',
  },
  인도: {
    name: '인도',
    hanja: '人道',
    gwanseum: '준제관음보살(準提觀音)',
    samhak: '계(戒 · 계율)',
    desc: '사람 사이의 도리와 지혜, 자립과 책임을 배우고 세우는 도입니다.',
    color: '#1E3A5F',
  },
  축도: {
    name: '축도',
    hanja: '畜道',
    gwanseum: '마두관음보살(馬頭觀音)',
    samhak: '혜(慧 · 어리석음 깨침)',
    desc: '어리석음과 고집, 집착을 내려놓고 명철한 지혜를 구해야 하는 도입니다.',
    color: '#7C2D12',
  },
  수라: {
    name: '수라',
    hanja: '修羅',
    gwanseum: '십일면관음보살(十一面觀音)',
    samhak: '정(定 · 분노 다스림)',
    desc: '치열한 재능과 승부욕이 있으나 분노와 다툼을 선정(定)으로 가라앉혀야 합니다.',
    color: '#B91C1C',
  },
  선도: {
    name: '선도',
    hanja: '仙道',
    gwanseum: '여의륜관음보살(如意輪觀音)',
    samhak: '정(定 · 선정)',
    desc: '총명함과 청한(淸閑)한 기품, 학문과 건강을 맑은 선정으로 지키는 도입니다.',
    color: '#2E5A44',
  },
};

export const CHEONSEONG = [
  { idx: 0, name: '천귀', short: '귀', hanja: '天貴', keyword: '귀함', yukdo: '불도', outerRight: '慈悲', outerLeft: '富貴' },
  { idx: 1, name: '천액', short: '액', hanja: '天厄', keyword: '액운', yukdo: '귀도', outerRight: '慳貪', outerLeft: '疾苦' },
  { idx: 2, name: '천권', short: '권', hanja: '天權', keyword: '권세', yukdo: '인도', outerRight: '知識', outerLeft: '操持' },
  { idx: 3, name: '천파', short: '파', hanja: '天破', keyword: '깨짐', yukdo: '축도', outerRight: '貪財', outerLeft: '敗壞' },
  { idx: 4, name: '천간', short: '간', hanja: '天奸', keyword: '재주', yukdo: '수라', outerRight: '獰猙', outerLeft: '狡猾' },
  { idx: 5, name: '천문', short: '문', hanja: '天文', keyword: '학문', yukdo: '선도', outerRight: '安逸', outerLeft: '聰明' },
  { idx: 6, name: '천복', short: '복', hanja: '天福', keyword: '행복', yukdo: '불도', outerRight: '和厚', outerLeft: '榮華' },
  { idx: 7, name: '천역', short: '역', hanja: '天驛', keyword: '이동', yukdo: '귀도', outerRight: '陰晴', outerLeft: '艱辛' },
  { idx: 8, name: '천고', short: '고', hanja: '天孤', keyword: '고독', yukdo: '인도', outerRight: '明達', outerLeft: '自立' },
  { idx: 9, name: '천인', short: '인', hanja: '天刃', keyword: '사고', yukdo: '축도', outerRight: '昏濁', outerLeft: '刻害' },
  { idx: 10, name: '천예', short: '예', hanja: '天藝', keyword: '예술', yukdo: '수라', outerRight: '能爲', outerLeft: '巧便' },
  { idx: 11, name: '천수', short: '수', hanja: '天壽', keyword: '건강', yukdo: '선도', outerRight: '清閒', outerLeft: '康健' },
];

export const SINSAL = [
  { idx: 0, name: '겁살', short: '겁', hanja: '劫殺', desc: '겁탈, 실물, 사고, 관재구설 등 예상치 못한 흔들림', tone: 'caution' },
  { idx: 1, name: '재살', short: '재', hanja: '災殺', desc: '수옥살, 재앙, 재산의 손실, 갇힘 등 조심해야 할 시기', tone: 'caution' },
  { idx: 2, name: '천살', short: '천', hanja: '天殺', desc: '천형, 천재지변, 지병 등 불가항력적 시련에 대비', tone: 'caution' },
  { idx: 3, name: '지살', short: '지', hanja: '地殺', desc: '땅속에 숨은 비애, 비밀, 이동수 (2~3개 이상이면 오히려 부귀)', tone: 'neutral' },
  { idx: 4, name: '년살', short: '년', hanja: '年殺', desc: '도화살, 이성·인기·풍류, 구설과 방종 경계', tone: 'neutral' },
  { idx: 5, name: '월살', short: '월', hanja: '月殺', desc: '고갈, 허약, 중독이나 기력 저하 주의', tone: 'caution' },
  { idx: 6, name: '망신살', short: '망', hanja: '亡身殺', desc: '명예 실추, 망신수, 경솔한 언행 경계', tone: 'caution' },
  { idx: 7, name: '장성살', short: '장', hanja: '將星殺', desc: '만인의 통솔, 리더십과 권위 (여명의 경우 기운이 강함)', tone: 'good' },
  { idx: 8, name: '반안살', short: '반', hanja: '攀鞍殺', desc: '안장에 오름, 출세, 승진, 번영과 안정', tone: 'good' },
  { idx: 9, name: '역마살', short: '역', hanja: '驛馬殺', desc: '주유천하, 풍류, 변동과 이동을 통한 재복', tone: 'neutral' },
  { idx: 10, name: '육해살', short: '육', hanja: '六害殺', desc: '수술, 사고, 상해 등 몸을 다치거나 피를 보는 일 주의', tone: 'caution' },
  { idx: 11, name: '화개살', short: '화', hanja: '華蓋殺', desc: '미색, 예술, 기술, 종교·수행과 깊은 인연', tone: 'good' },
];

export const UNSEONG = [
  { idx: 0, name: '절', full: '절(絶)', desc: '사라져 잊혀짐, 한 주기가 끝나고 새로이 기틀을 잡는 전환점', ancestor: '임종 시 남긴 한(조상 액운)' },
  { idx: 1, name: '태', full: '태(胎)', desc: '아기가 처음으로 잉태됨, 운명의 태동기이자 미약하나 새 기운', ancestor: '태(胎) · 조상의 가호를 살필 때' },
  { idx: 2, name: '양', full: '양(養)', desc: '태아가 모태에서 자라남, 운명의 힘이 서서히 길러지는 시기', ancestor: '조상이 이끄는 가호(진신수)' },
  { idx: 3, name: '생', full: '생(生)', desc: '탄생과 출산의 진통을 거쳐 새 출발을 여는 시기', ancestor: '조상이 이끄는 가호(진신수)' },
  { idx: 4, name: '욕', full: '욕(浴)', desc: '목욕 · 세속의 물결, 매력과 변동이 있으나 방종을 경계', ancestor: '목욕 · 문란·구설 경계' },
  { idx: 5, name: '대', full: '대(帶)', desc: '관대 · 관례를 치르고 성인이 되어 운명이 꽃피어나는 발전기', ancestor: '조상이 이끄는 가호(진신수)' },
  { idx: 6, name: '관', full: '관(官)', desc: '임관 · 입신양명하여 뜻과 역량이 밖으로 뻗어나가는 시기', ancestor: '조상이 이끄는 가호(진신수)' },
  { idx: 7, name: '왕', full: '왕(旺)', desc: '제왕 · 운명이 최고조에 이르러 뜻을 펼치는 전성기', ancestor: '조상이 이끄는 가호(진신수)' },
  { idx: 8, name: '쇠', full: '쇠(衰)', desc: '운명이 쇠퇴기로 접어들어 무리하지 않고 내실을 다질 시기', ancestor: '살아있을 때의 한(조상 액운)' },
  { idx: 9, name: '병', full: '병(病)', desc: '기운이 수그러들고 건강과 마음을 돌봐야 하는 시기', ancestor: '살아있을 때의 한(조상 액운)' },
  { idx: 10, name: '사', full: '사(死)', desc: '한 흐름의 종말기, 움직임을 줄이고 비우며 다음을 준비', ancestor: '임종 시 남긴 한(조상 액운)' },
  { idx: 11, name: '묘', full: '묘(墓)', desc: '모든 일을 덮고 갈무리하여 내면에 저장하는 시기', ancestor: '묘자리·선영을 살필 때' },
];

// 삼합 그룹: [생지, 왕지, 묘지], 시작지(겁살/절 시작) = (묘지 + 1) % 12
const SAMHAP_GROUPS = [
  { name: '신자진 수국(水局)', members: [8, 0, 4], startIdx: 5 }, // 사(巳)부터
  { name: '해묘미 목국(木局)', members: [11, 3, 7], startIdx: 8 }, // 신(申)부터
  { name: '인오술 화국(火局)', members: [2, 6, 10], startIdx: 11 }, // 해(亥)부터
  { name: '사유축 금국(金局)', members: [5, 9, 1], startIdx: 2 }, // 인(寅)부터
];

export function getSamhapGroup(jijiIdx) {
  return SAMHAP_GROUPS.find((g) => g.members.includes(jijiIdx));
}

// 왼손 장법 좌표 (검지/중지/약지/소지 마디)
export const PALM_POSITIONS = [
  { idx: 0, finger: '약지', row: 3, col: 2 }, // 子
  { idx: 1, finger: '중지', row: 3, col: 1 }, // 丑
  { idx: 2, finger: '검지', row: 3, col: 0 }, // 寅
  { idx: 3, finger: '검지', row: 2, col: 0 }, // 卯
  { idx: 4, finger: '검지', row: 1, col: 0 }, // 辰
  { idx: 5, finger: '검지', row: 0, col: 0 }, // 巳
  { idx: 6, finger: '중지', row: 0, col: 1 }, // 午
  { idx: 7, finger: '약지', row: 0, col: 2 }, // 未
  { idx: 8, finger: '새끼', row: 0, col: 3 }, // 申
  { idx: 9, finger: '새끼', row: 1, col: 3 }, // 酉
  { idx: 10, finger: '새끼', row: 2, col: 3 }, // 戌
  { idx: 11, finger: '새끼', row: 3, col: 3 }, // 亥
];

function stepBranch(startIdx, stepsOneBased, reverse) {
  const offset = stepsOneBased - 1;
  if (reverse) {
    return (((startIdx - offset) % 12) + 12) % 12;
  }
  return (startIdx + offset) % 12;
}

export function getYearJijiIdx(gregorianYear) {
  // 1984 = 甲子(0), 2020 = 庚子(0)
  return (((gregorianYear - 4) % 12) + 12) % 12;
}

export function getSamjaeYears(yearJijiIdx) {
  const group = getSamhapGroup(yearJijiIdx);
  const firstMember = group.members[0]; // 생지
  const clashOfFirst = (firstMember + 6) % 12; // 상충하는 글자 = 들삼재 시작
  const deul = clashOfFirst;
  const nul = (clashOfFirst + 1) % 12;
  const nal = (clashOfFirst + 2) % 12;
  const posInGroup = group.members.indexOf(yearJijiIdx); // 0=생, 1=왕, 2=묘
  // 악삼재: 삼합 중 같은 순번(생-생, 왕-왕, 묘-묘)의 해
  const badList = [deul, nul, nal].filter((z) => {
    const zg = getSamhapGroup(z);
    return zg.members.indexOf(z) === posInGroup;
  });
  return { deul, nul, nal, bad: badList[0] };
}

export function findPairRelations(indicesWithLabels) {
  const YUKHAP = [[2, 11], [1, 0], [3, 10], [4, 9], [5, 8], [6, 7]];
  const CHUNG = [[0, 6], [1, 7], [2, 8], [3, 9], [4, 10], [5, 11]];
  const YUKHAE = [[2, 5], [3, 4], [1, 6], [0, 7], [11, 8], [10, 9]];
  const WONJIN = [[0, 7], [1, 6], [2, 9], [3, 8], [4, 11], [5, 10]];
  const YUKPA = [[5, 8], [2, 11], [3, 6], [4, 1], [0, 9], [10, 7]];
  const JAHYUNG = [4, 6, 9, 11]; // 진진, 오오, 유유, 해해

  const hasPair = (pairs, a, b) =>
    pairs.some(([x, y]) => (x === a && y === b) || (x === b && y === a));

  const findings = [];
  for (let i = 0; i < indicesWithLabels.length; i++) {
    for (let j = i + 1; j < indicesWithLabels.length; j++) {
      const A = indicesWithLabels[i];
      const B = indicesWithLabels[j];
      const pairTitle = `${A.label}(${JIJI[A.idx].ko}) · ${B.label}(${JIJI[B.idx].ko})`;
      if (A.idx === B.idx) {
        findings.push({ type: '동착살(同着殺)', tone: 'warn', title: pairTitle, desc: '같은 지지가 겹쳐 기운이 중복되므로 변화를 조심합니다.' });
        if (JAHYUNG.includes(A.idx)) {
          findings.push({ type: '자형살(自刑殺)', tone: 'warn', title: pairTitle, desc: '스스로 부딪혀 갈등하기 쉬운 자형이 성립합니다.' });
        }
      } else {
        if (hasPair(YUKHAP, A.idx, B.idx)) findings.push({ type: '육합(六合)', tone: 'good', title: pairTitle, desc: '서로 끌어당기며 조화를 이루는 합입니다.' });
        if (hasPair(CHUNG, A.idx, B.idx)) findings.push({ type: '상충(相沖)', tone: 'warn', title: pairTitle, desc: '마주 보고 부딪히는 강한 충돌이므로 변동·다툼을 주의합니다.' });
        if (hasPair(YUKHAE, A.idx, B.idx)) findings.push({ type: '육해살(六害殺)', tone: 'warn', title: pairTitle, desc: '은근히 방해하거나 상처가 나기 쉬운 육해 관계입니다.' });
        if (hasPair(WONJIN, A.idx, B.idx)) findings.push({ type: '원진살(怨嗔殺)', tone: 'warn', title: pairTitle, desc: '이유 없이 미워하거나 어긋나기 쉬운 원진 관계입니다.' });
        if (hasPair(YUKPA, A.idx, B.idx)) findings.push({ type: '육파살(六破殺)', tone: 'warn', title: pairTitle, desc: '맺힌 것이 깨지거나 흐트러지기 쉬운 육파 관계입니다.' });
        if ((A.idx === 0 && B.idx === 3) || (A.idx === 3 && B.idx === 0)) {
          findings.push({ type: '상형살(相刑殺)', tone: 'warn', title: pairTitle, desc: '자묘(子卯) 무례지형으로 대인 마찰을 경계합니다.' });
        }
      }
    }
  }
  const uniqueSet = new Set(indicesWithLabels.map((x) => x.idx));
  if ([2, 5, 8].every((x) => uniqueSet.has(x))) {
    findings.push({ type: '삼형살(三刑殺)', tone: 'warn', title: '인·사·신(寅巳申)', desc: '세 글자가 모여 강한 시련과 결단을 부르는 삼형입니다.' });
  }
  if ([1, 10, 7].every((x) => uniqueSet.has(x))) {
    findings.push({ type: '삼형살(三刑殺)', tone: 'warn', title: '축·술·미(丑戌未)', desc: '세 글자가 모여 고집과 마찰을 경계해야 하는 삼형입니다.' });
  }
  return findings;
}

// 24절기(태양 황경) 계산: KST 기준 특정 시각의 태양 황경(0~360도)
export function getSolarLongitudeKST(y, m, d, hourKST = 12) {
  const utcMs = Date.UTC(y, m - 1, d, hourKST - 9, 0, 0);
  const jd = utcMs / 86400000 + 2440587.5;
  const T = (jd - 2451545.0) / 36525.0;
  const L0 = 280.46646 + 36000.76983 * T + 0.0003032 * T * T;
  const M = 357.52911 + 35999.05029 * T - 0.0001537 * T * T;
  const Mrad = (M * Math.PI) / 180;
  const C =
    (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(Mrad) +
    (0.019993 - 0.000101 * T) * Math.sin(2 * Mrad) +
    0.000289 * Math.sin(3 * Mrad);
  return (((L0 + C) % 360) + 360) % 360;
}

export function getSolarTermYearMonth(y, m, d, hourIdx = 6) {
  // 시진 대략 시각(KST): 자시(0)->0시, 축시(1)->2시 ... 유시(9)->18시
  const approxHour = hourIdx * 2;
  const lon = getSolarLongitudeKST(y, m, d, approxHour);
  const monthIdx = (Math.floor(((lon - 315 + 360) % 360) / 30) + 2) % 12;
  // 1~2월 초 입춘(315도) 이전이면 전년도로 판정
  const termYear = m <= 2 && lon >= 255 && lon < 315 ? y - 1 : y;
  return { termYear, monthIdx, lon };
}

export function calculateChart({
  birthYear = 1972,
  yearIdx,
  month,
  day,
  hourIdx,
  gender,
  mode = 'manseryeok',
  isLeapMonth = false,
  jasiMode = 'yajasi', // 'yajasi' (당일 일주) | 'jojasi' (익일 일주)
  targetYear = 2026,
}) {
  const effectiveYearIdx = birthYear ? getYearJijiIdx(birthYear) : yearIdx;
  const reverse = mode === 'iljanggeum' && gender === 'female';

  let yearPillarIdx = effectiveYearIdx;
  let monthPillarIdx;
  let dayPillarIdx;
  let hourPillarIdx;
  let ganjis = { year: '', month: '', day: '', hour: '' };
  let manseryeokNote = '';

  if (mode === 'manseryeok') {
    const sol = lunarToSolar(birthYear, month, day, isLeapMonth);
    if (sol) {
      const { termYear, monthIdx } = getSolarTermYearMonth(sol.y, sol.m, sol.d, hourIdx);
      const yearGanIdx = (((termYear - 4) % 10) + 10) % 10;
      yearPillarIdx = getYearJijiIdx(termYear);
      monthPillarIdx = monthIdx;
      const monthOffsetFromIn = (((monthIdx - 2) % 12) + 12) % 12;
      const monthGanIdx = (((yearGanIdx % 5) * 2 + 2 + monthOffsetFromIn) % 10 + 10) % 10;

      // 조자시(익일 일주) 선택 시 자시(0)는 다음 날 일진 사용
      let dayY = sol.y, dayM = sol.m, dayD = sol.d;
      if (hourIdx === 0 && jasiMode === 'jojasi') {
        const nextDt = new Date(Date.UTC(sol.y, sol.m - 1, sol.d + 1));
        dayY = nextDt.getUTCFullYear();
        dayM = nextDt.getUTCMonth() + 1;
        dayD = nextDt.getUTCDate();
      }
      const dg = getDayGanji(dayY, dayM, dayD);
      dayPillarIdx = dg.jiIdx;
      const hourGanIdx = (((dg.ganIdx % 5) * 2 + hourIdx) % 10 + 10) % 10;
      hourPillarIdx = hourIdx;
      ganjis = {
        year: `${CHEONGAN_KO[yearGanIdx]}${JIJI[yearPillarIdx].ko}`,
        month: `${CHEONGAN_KO[monthGanIdx]}${JIJI[monthPillarIdx].ko}`,
        day: `${CHEONGAN_KO[dg.ganIdx]}${JIJI[dayPillarIdx].ko}`,
        hour: `${CHEONGAN_KO[hourGanIdx]}${JIJI[hourPillarIdx].ko}`,
      };
      manseryeokNote = `양력 ${sol.y}.${sol.m}.${sol.d} · 절기 기준 ${termYear}년`;
    } else {
      monthPillarIdx = (month + 1) % 12;
      dayPillarIdx = stepBranch(monthPillarIdx, day, false);
      hourPillarIdx = hourIdx;
    }
  } else {
    monthPillarIdx = stepBranch(yearPillarIdx, month, reverse);
    dayPillarIdx = stepBranch(monthPillarIdx, day, reverse);
    hourPillarIdx = stepBranch(dayPillarIdx, hourIdx + 1, reverse); // 자시=1 .. 해시=12
  }

  const samhap = getSamhapGroup(yearPillarIdx);
  const sinsalStart = samhap.startIdx;

  const makePillar = (key, title, period, role, jijiIdx, ganji) => {
    const cheonseong = CHEONSEONG[jijiIdx];
    const yukdo = YUKDO_INFO[cheonseong.yukdo];
    const sinsalIdx = (((jijiIdx - sinsalStart) % 12) + 12) % 12;
    const unseongIdx = sinsalIdx;
    return {
      key,
      title,
      period,
      role,
      ganji,
      jiji: JIJI[jijiIdx],
      cheonseong,
      yukdo,
      sinsal: SINSAL[sinsalIdx],
      unseong: UNSEONG[unseongIdx],
    };
  };

  const pillars = [
    makePillar('hour', '시주(時柱)', '말년·총운', '자손연', hourPillarIdx, ganjis.hour),
    makePillar('day', '일주(日柱)', '장년·말년운', '부부연', dayPillarIdx, ganjis.day),
    makePillar('month', '월주(月柱)', '중년운', '부모덕', monthPillarIdx, ganjis.month),
    makePillar('year', '년주(年柱)', '초년운', '조상덕', yearPillarIdx, ganjis.year),
  ];

  // 전생록 (십이금수) & 인명골격논 공식
  const jeonsaengIdx = (((month - yearPillarIdx - 7) % 12) + 12) % 12;
  const golgyeokIdx = (((month - 1 - yearPillarIdx) % 12) + 12) % 12;

  // 세운 (targetYear 기준) & 12년 순환
  const samjae = getSamjaeYears(yearPillarIdx);
  const targetJijiIdx = getYearJijiIdx(targetYear);
  const makeYearFortune = (yr) => {
    const zIdx = getYearJijiIdx(yr);
    const offset = (((zIdx - sinsalStart) % 12) + 12) % 12;
    let samjaeLabel = null;
    if (zIdx === samjae.deul) samjaeLabel = '들삼재';
    else if (zIdx === samjae.nul) samjaeLabel = '눌삼재';
    else if (zIdx === samjae.nal) samjaeLabel = '날삼재';
    const isBadSamjae = zIdx === samjae.bad;
    return {
      year: yr,
      jiji: JIJI[zIdx],
      cheonseong: CHEONSEONG[zIdx],
      sinsal: SINSAL[offset],
      unseong: UNSEONG[offset],
      samjaeLabel,
      isBadSamjae,
    };
  };

  const yearFortune = makeYearFortune(targetYear);
  const cycle12 = Array.from({ length: 12 }, (_, i) => makeYearFortune(targetYear - 2 + i));

  const pillarRelations = findPairRelations([
    { label: '년주', idx: yearPillarIdx },
    { label: '월주', idx: monthPillarIdx },
    { label: '일주', idx: dayPillarIdx },
    { label: '시주', idx: hourPillarIdx },
  ]);

  const yearRelations = findPairRelations([
    { label: `${targetYear}년`, idx: targetJijiIdx },
    { label: '년주', idx: yearPillarIdx },
    { label: '월주', idx: monthPillarIdx },
    { label: '일주', idx: dayPillarIdx },
    { label: '시주', idx: hourPillarIdx },
  ]).filter((r) => r.title.startsWith(`${targetYear}년`));

  return {
    reverse,
    manseryeokNote,
    samhap,
    sinsalStart,
    pillars,
    jeonsaengIdx,
    golgyeokIdx,
    samjae,
    yearFortune,
    cycle12,
    pillarRelations,
    yearRelations,
  };
}

const CHEONGAN_KO = ['갑', '을', '병', '정', '무', '기', '경', '신', '임', '계'];
const CHEONGAN = ['갑(甲)', '을(乙)', '병(丙)', '정(丁)', '무(戊)', '기(己)', '경(庚)', '신(辛)', '임(壬)', '계(癸)'];
const JIJI_HANJA = ['자(子)', '축(丑)', '인(寅)', '묘(卯)', '진(辰)', '사(巳)', '오(午)', '미(未)', '신(申)', '유(酉)', '술(戌)', '해(亥)'];

export function getDayGanji(y, m, d) {
  const anchor = Date.UTC(2000, 0, 1); // 2000-01-01 = 戊午 (gan=4, ji=6)
  const target = Date.UTC(y, m - 1, d);
  const diff = Math.round((target - anchor) / 86400000);
  const ganIdx = (((4 + diff) % 10) + 10) % 10;
  const jiIdx = (((6 + diff) % 12) + 12) % 12;
  return { ganIdx, jiIdx };
}

export function lunarToSolar(ly, lm, ld, isLeap = false) {
  const approx = new Date(Date.UTC(ly, 0, 20 + (lm - 1) * 29.5 + ld, 12, 0, 0));
  for (let offset = -45; offset <= 45; offset++) {
    const dt = new Date(approx.getTime() + offset * 86400000);
    const y = dt.getUTCFullYear();
    const m = dt.getUTCMonth() + 1;
    const d = dt.getUTCDate();
    const dateStr = `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const res = solarToLunar(dateStr);
    if (res && res.lunarYear === ly && res.lunarMonth === lm && res.lunarDay === ld && res.isLeapMonth === isLeap) {
      return { y, m, d };
    }
  }
  return null;
}

export function getGanjiYear(year) {
  const gan = CHEONGAN[(((year - 4) % 10) + 10) % 10];
  const ji = JIJI_HANJA[(((year - 4) % 12) + 12) % 12];
  return `${gan[0]}${ji[0]}년(${gan.slice(2, 3)}${ji.slice(2, 3)})`;
}

export function timeToHourIdx(timeStr) {
  if (!timeStr || !timeStr.includes(':')) return null;
  const [hh, mm] = timeStr.split(':').map(Number);
  if (Number.isNaN(hh) || Number.isNaN(mm)) return null;
  const mins = hh * 60 + mm;
  // 한국 표준시(동경 135도) 30분 보정: 23:30~01:30 자시(0), 01:30~03:30 축시(1), ...
  const shifted = (mins + 30) % (24 * 60);
  return Math.floor(shifted / 120);
}

// 양력 -> 음력(만세력) 변환 (KST 기준 브라우저 내장 Intl 중국 음력 캘린더 활용)
export function solarToLunar(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  if (!y || !m || !d) return null;
  const dt = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  const fmt = new Intl.DateTimeFormat('en-US-u-ca-chinese', {
    timeZone: 'Asia/Seoul',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
  });
  const parts = fmt.formatToParts(dt);
  const getPart = (type) => parts.find((p) => p.type === type)?.value || '';
  const rawYear = getPart('relatedYear') || getPart('year');
  const rawMonthStr = getPart('month');
  const isLeapMonth = /bis/i.test(rawMonthStr);
  const rawMonth = rawMonthStr.replace(/\D/g, '');
  const rawDay = getPart('day').replace(/\D/g, '');
  const lunarYear = parseInt(rawYear, 10);
  const lunarMonth = parseInt(rawMonth, 10);
  const lunarDay = parseInt(rawDay, 10);
  if (!lunarYear || !lunarMonth || !lunarDay) return null;
  return {
    lunarYear,
    lunarMonth: Math.min(12, Math.max(1, lunarMonth)),
    lunarDay: Math.min(30, Math.max(1, lunarDay)),
    isLeapMonth,
    yearIdx: getYearJijiIdx(lunarYear),
    ganjiYear: getGanjiYear(lunarYear),
  };
}
