import {
  JIJI,
  CHEONSEONG,
  YUKDO_INFO,
  SINSAL,
  UNSEONG,
  PALM_POSITIONS,
  calculateChart,
  solarToLunar,
  timeToHourIdx,
  getYearJijiIdx,
  getGanjiYear,
} from './dangsaju-engine.js';
import { CLASSIC_DATA } from './dangsaju-data.js';
import { GLOSSARY_CATEGORIES, GLOSSARY_TERMS } from './glossary-data.js';

const ARCHIVE_DIAGRAMS = [
  { img: 'darma/img01.webp', title: '왼손 12지지 장법 기본도' },
  { img: 'darma/img13.webp', title: '전통 일장 도설 · 命 (육도·12천성)' },
  { img: 'darma/img14.webp', title: '전통 일장 도설 · 左掌 (남순·여역)' },
  { img: 'darma/img02.webp', title: '육합(六合)의 그림' },
  { img: 'darma/img03.webp', title: '지지삼합 · 오인술(午寅戌)' },
  { img: 'darma/img04.webp', title: '지지삼합 · 묘해미(卯亥未)' },
  { img: 'darma/img05.webp', title: '지지삼합 · 자신진(子申辰)' },
  { img: 'darma/img06.webp', title: '지지삼합 · 유사축(酉巳丑)' },
  { img: 'darma/img07.webp', title: '지지방합(地支方合)의 그림' },
  { img: 'darma/img08.webp', title: '상충(相沖)의 그림' },
  { img: 'darma/img09.webp', title: '육해살(六害殺)의 그림' },
  { img: 'darma/img10.webp', title: '원진살(怨嗔殺)의 그림' },
  { img: 'darma/img11.webp', title: '육파살(六破殺)의 그림' },
  { img: 'darma/img12.webp', title: '자형살·상형살·삼형살' },
];

const state = {
  birthYear: 1972,
  yearIdx: 0, // 자년
  month: 2,
  day: 21,
  hourIdx: 9, // 유시 (17:30~19:30)
  gender: 'male',
  mode: 'manseryeok', // 'manseryeok' | 'iljanggeum' | 'dangsaju'
  isLeapMonth: false,
  jasiMode: 'yajasi',
  targetYear: 2026,
  activeTab: 'stars',
  inspectedJijiIdx: 0,
  glossaryQuery: '',
  glossaryCategory: 'all',
};

const els = {
  yearSelect: document.getElementById('yearSelect'),
  monthSelect: document.getElementById('monthSelect'),
  leapMonthCheck: document.getElementById('leapMonthCheck'),
  daySelect: document.getElementById('daySelect'),
  hourSelect: document.getElementById('hourSelect'),
  jasiField: document.getElementById('jasiField'),
  jasiModeSelect: document.getElementById('jasiModeSelect'),
  genderSelect: document.getElementById('genderSelect'),
  monthModeSelect: document.getElementById('monthModeSelect'),
  targetYearInput: document.getElementById('targetYearInput'),
  solarDateInput: document.getElementById('solarDateInput'),
  solarTimeInput: document.getElementById('solarTimeInput'),
  solarConvertBtn: document.getElementById('solarConvertBtn'),
  solarFeedback: document.getElementById('solarFeedback'),
  inputSummaryText: document.getElementById('inputSummaryText'),
  toggleInputBtn: document.getElementById('toggleInputBtn'),
  inputBody: document.getElementById('inputBody'),
  modeButtons: document.querySelectorAll('.mode-btn'),
  presetButtons: document.querySelectorAll('.preset-btn'),
  palmContainer: document.getElementById('palmContainer'),
  jointInspector: document.getElementById('jointInspector'),
  palmNote: document.getElementById('palmNote'),
  pillarsGrid: document.getElementById('pillarsGrid'),
  summaryStrip: document.getElementById('summaryStrip'),
  relationsList: document.getElementById('relationsList'),
  tabButtons: document.querySelectorAll('.tab-btn'),
  tabContent: document.getElementById('tabContent'),
  lightbox: document.getElementById('lightbox'),
  lightboxImg: document.getElementById('lightboxImg'),
  lightboxCaption: document.getElementById('lightboxCaption'),
  lightboxClose: document.getElementById('lightboxClose'),
  footerGlossaryBtn: document.getElementById('footerGlossaryBtn'),
  glossaryModal: document.getElementById('glossaryModal'),
  glossaryModalCat: document.getElementById('glossaryModalCat'),
  glossaryModalTitle: document.getElementById('glossaryModalTitle'),
  glossaryModalSummary: document.getElementById('glossaryModalSummary'),
  glossaryModalDetail: document.getElementById('glossaryModalDetail'),
  glossaryModalClose: document.getElementById('glossaryModalClose'),
  glossaryModalGoTab: document.getElementById('glossaryModalGoTab'),
  saveChartBtn: document.getElementById('saveChartBtn'),
  copySummaryBtn: document.getElementById('copySummaryBtn'),
  copyShareBtn: document.getElementById('copyShareBtn'),
  actionFeedback: document.getElementById('actionFeedback'),
  savedChartsRow: document.getElementById('savedChartsRow'),
};

const STORAGE_KEY = 'dalma_saved_charts_v1';

function loadStateFromURL() {
  const params = new URLSearchParams(window.location.search);
  const y = parseInt(params.get('y'), 10);
  const m = parseInt(params.get('m'), 10);
  const d = parseInt(params.get('d'), 10);
  const h = parseInt(params.get('h'), 10);
  const ty = parseInt(params.get('ty'), 10);
  const g = params.get('g');
  const mode = params.get('mode');
  const leap = params.get('leap');
  const jasi = params.get('jasi');
  const tab = params.get('tab');

  if (y >= 1930 && y <= 2030) {
    state.birthYear = y;
    state.yearIdx = getYearJijiIdx(y);
    state.inspectedJijiIdx = state.yearIdx;
  }
  if (m >= 1 && m <= 12) state.month = m;
  if (d >= 1 && d <= 30) state.day = d;
  if (h >= 0 && h <= 11) state.hourIdx = h;
  if (ty >= 1900 && ty <= 2100) state.targetYear = ty;
  if (g === 'male' || g === 'female') state.gender = g;
  if (mode === 'manseryeok' || mode === 'iljanggeum' || mode === 'dangsaju') state.mode = mode;
  if (leap === '1') state.isLeapMonth = true;
  if (jasi === 'yajasi' || jasi === 'jojasi') state.jasiMode = jasi;
  if (['stars', 'pastlife', 'fortune', 'practice', 'archive', 'glossary'].includes(tab)) {
    state.activeTab = tab;
  }
}

function syncURLFromState() {
  const params = new URLSearchParams({
    y: String(state.birthYear),
    m: String(state.month),
    d: String(state.day),
    h: String(state.hourIdx),
    g: state.gender,
    mode: state.mode,
    leap: state.isLeapMonth ? '1' : '0',
    jasi: state.jasiMode,
    ty: String(state.targetYear),
  });
  const nextUrl = `${window.location.pathname}?${params.toString()}`;
  window.history.replaceState(null, '', nextUrl);
}

function getSavedCharts() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

function renderSavedCharts() {
  if (!els.savedChartsRow) return;
  const list = getSavedCharts();
  if (list.length === 0) {
    els.savedChartsRow.hidden = true;
    els.savedChartsRow.innerHTML = '';
    return;
  }
  els.savedChartsRow.hidden = false;
  els.savedChartsRow.innerHTML = `<span class="panel-note">저장된 명식:</span>` + list
    .map(
      (item, idx) => `
      <span class="saved-chip">
        <button type="button" class="saved-chip-load" data-load-idx="${idx}">${item.label}</button>
        <button type="button" class="saved-chip-del" data-del-idx="${idx}" aria-label="${item.label} 삭제">×</button>
      </span>
    `
    )
    .join('');

  els.savedChartsRow.querySelectorAll('[data-load-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = getSavedCharts()[Number(btn.dataset.loadIdx)];
      if (!item) return;
      Object.assign(state, item.data);
      state.inspectedJijiIdx = state.yearIdx;
      renderAll();
    });
  });
  els.savedChartsRow.querySelectorAll('[data-del-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = getSavedCharts().filter((_, i) => i !== Number(btn.dataset.delIdx));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      renderSavedCharts();
    });
  });
}

function termBtn(termId, label) {
  return `<button type="button" class="term-link" data-term="${termId}">${label}</button>`;
}

function findGlossaryEntry(key) {
  const clean = (key || '').replace(/\(.*\)/g, '').trim();
  return (
    GLOSSARY_TERMS.find((t) => t.id === key || t.id === clean) ||
    GLOSSARY_TERMS.find((t) => t.term === clean || t.term.includes(clean))
  );
}

function openGlossaryModal(key) {
  const entry = findGlossaryEntry(key);
  if (!entry) return;
  const cat = GLOSSARY_CATEGORIES.find((c) => c.id === entry.category);
  els.glossaryModalCat.textContent = cat ? cat.label : '용어사전';
  els.glossaryModalTitle.textContent = entry.hanja ? `${entry.term} (${entry.hanja})` : entry.term;
  els.glossaryModalSummary.textContent = entry.summary;
  els.glossaryModalDetail.textContent = entry.detail;
  els.glossaryModal.classList.add('open');
}

function populateSelects() {
  const years = [];
  for (let y = 2030; y >= 1930; y--) {
    const z = JIJI[getYearJijiIdx(y)];
    years.push(`<option value="${y}">${y}년 (${z.animal}띠 · ${getGanjiYear(y).slice(0, 2)})</option>`);
  }
  els.yearSelect.innerHTML = years.join('');
  els.monthSelect.innerHTML = Array.from({ length: 12 }, (_, i) => i + 1)
    .map((m) => `<option value="${m}">음력 ${m}월</option>`)
    .join('');
  els.daySelect.innerHTML = Array.from({ length: 30 }, (_, i) => i + 1)
    .map((d) => `<option value="${d}">음력 ${d}일</option>`)
    .join('');
  els.hourSelect.innerHTML = JIJI.map(
    (z) => `<option value="${z.idx}">${z.time}</option>`
  ).join('');
}

function syncControls() {
  els.yearSelect.value = String(state.birthYear);
  els.monthSelect.value = String(state.month);
  if (els.leapMonthCheck) els.leapMonthCheck.checked = state.isLeapMonth;
  els.daySelect.value = String(state.day);
  els.hourSelect.value = String(state.hourIdx);
  if (els.jasiModeSelect) els.jasiModeSelect.value = state.jasiMode;
  if (els.jasiField) els.jasiField.hidden = !(state.hourIdx === 0 && state.mode === 'manseryeok');
  els.genderSelect.value = state.gender;
  els.targetYearInput.value = String(state.targetYear);

  els.modeButtons.forEach((btn) => {
    btn.setAttribute('aria-pressed', btn.dataset.mode === state.mode ? 'true' : 'false');
  });

  if (els.inputSummaryText) {
    const z = JIJI[state.yearIdx];
    const h = JIJI[state.hourIdx];
    const gLabel = state.gender === 'male' ? '남명' : '여명';
    els.inputSummaryText.textContent = `${state.birthYear}년(${z.animal}) · 음 ${state.month}/${state.day} · ${h.ko}시 · ${gLabel}`;
  }
}

function renderPalmSVG(chart) {
  const pillarMarks = new Map();
  chart.pillars.forEach((p) => {
    const shortLabel = p.title[0]; // 년, 월, 일, 시
    const existing = pillarMarks.get(p.jiji.idx) || [];
    existing.push(shortLabel);
    pillarMarks.set(p.jiji.idx, existing);
  });

  // 4 fingers columns x=26, 108, 190, 272; width=74; rows y=24, 92, 160, 228
  const colX = [24, 108, 192, 276];
  const rowY = [26, 94, 162, 230];

  const fingerLabels = [
    { x: colX[0] + 36, y: 16, text: '검지' },
    { x: colX[1] + 36, y: 16, text: '중지' },
    { x: colX[2] + 36, y: 16, text: '약지' },
    { x: colX[3] + 36, y: 16, text: '새끼' },
  ];

  // Finger outlines behind joints
  const fingerBackdrops = [
    { x: colX[0] - 4, y: 20, w: 80, h: 274, rx: 18 },
    { x: colX[1] - 4, y: 20, w: 80, h: 274, rx: 18 },
    { x: colX[2] - 4, y: 20, w: 80, h: 274, rx: 18 },
    { x: colX[3] - 4, y: 20, w: 80, h: 274, rx: 18 },
  ];

  const jointsMarkup = PALM_POSITIONS.map((pos) => {
    const z = JIJI[pos.idx];
    const star = CHEONSEONG[pos.idx];
    const sinsalIdx = (((pos.idx - chart.sinsalStart) % 12) + 12) % 12;
    const sinsal = SINSAL[sinsalIdx];
    const marks = pillarMarks.get(pos.idx) || [];
    const isHit = marks.length > 0;
    const isInspected = state.inspectedJijiIdx === pos.idx;

    const x = colX[pos.col];
    const y = rowY[pos.row];
    const fill = isHit ? '#FDF3F2' : isInspected ? '#EEF3F8' : '#FBF9F3';
    const stroke = isHit ? '#B91C1C' : isInspected ? '#1E3A5F' : '#C6BFA9';
    const strokeW = isHit || isInspected ? 2.2 : 1;

    const badgeText = marks.join('·');
    const badgeW = badgeText.length * 11 + 10;

    return `
      <g class="joint-node" data-jiji="${pos.idx}" role="button" tabindex="0" aria-label="${z.ko}(${z.hanja}) ${star.name}">
        <rect x="${x}" y="${y}" width="72" height="58" rx="7" fill="${fill}" stroke="${stroke}" stroke-width="${strokeW}" />
        <text x="${x + 9}" y="${y + 21}" font-family="Noto Serif KR, serif" font-size="14" font-weight="700" fill="#1C1917">${z.hanja} ${z.ko}</text>
        <text x="${x + 9}" y="${y + 37}" font-size="11.5" font-weight="600" fill="#1E3A5F">${star.name} · ${star.yukdo}</text>
        <text x="${x + 9}" y="${y + 51}" font-size="10.5" fill="#57534E">${sinsal.short}살 · ${UNSEONG[sinsalIdx].name}</text>
        ${
          isHit
            ? `<rect x="${x + 70 - badgeW}" y="${y - 8}" width="${badgeW}" height="17" rx="3" fill="#B91C1C" />
               <text x="${x + 70 - badgeW / 2}" y="${y + 4}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#FFFFFF">${badgeText}</text>`
            : ''
        }
      </g>
    `;
  }).join('');

  const directionLabel =
    state.mode === 'manseryeok'
      ? chart.manseryeokNote || '만세력 60갑자 명식 기준'
      : chart.reverse
        ? '여명 역행 (女逆 · 반시계 방향)'
        : state.mode === 'iljanggeum'
          ? '남명 순행 (男順 · 시계 방향)'
          : '당사주 순행 (시계 방향)';

  els.palmNote.textContent = directionLabel;

  els.palmContainer.innerHTML = `
    <svg class="palm-svg" viewBox="0 0 372 348" aria-label="달마일장금 왼손 장법">
      ${fingerLabels
        .map(
          (f) =>
            `<text x="${f.x}" y="${f.y}" text-anchor="middle" font-size="11.5" font-weight="600" fill="#57534E">${f.text}</text>`
        )
        .join('')}
      ${fingerBackdrops
        .map(
          (b) =>
            `<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="${b.rx}" fill="#EDE7D9" stroke="#D6CEBE" stroke-width="1" />`
        )
        .join('')}
      <!-- 손바닥 중앙 命 -->
      <rect x="108" y="102" width="156" height="114" rx="14" fill="#F6F2E9" stroke="#C6BFA9" stroke-width="1.2" stroke-dasharray="4 3" />
      <text x="186" y="152" text-anchor="middle" font-family="Noto Serif KR, serif" font-size="26" font-weight="700" fill="#9A6B2F">命</text>
      <text x="186" y="176" text-anchor="middle" font-size="11.5" fill="#57534E">${chart.reverse ? '← 역행(女逆)' : '순행(順行) →'}</text>
      <text x="186" y="195" text-anchor="middle" font-size="10.5" fill="#57534E">${chart.samhap.name}</text>
      ${jointsMarkup}
      <text x="186" y="324" text-anchor="middle" font-size="11.5" fill="#57534E">마디를 누르면 해당 지지·천성·신살 상세를 확인합니다</text>
    </svg>
  `;

  els.palmContainer.querySelectorAll('.joint-node').forEach((node) => {
    const pick = () => {
      state.inspectedJijiIdx = Number(node.dataset.jiji);
      renderPalmSVG(chart);
      renderJointInspector(chart);
    };
    node.addEventListener('click', pick);
    node.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        pick();
      }
    });
  });
}

function renderJointInspector(chart) {
  const idx = state.inspectedJijiIdx;
  const z = JIJI[idx];
  const star = CHEONSEONG[idx];
  const yukdo = YUKDO_INFO[star.yukdo];
  const offset = (((idx - chart.sinsalStart) % 12) + 12) % 12;
  const sinsal = SINSAL[offset];
  const unseong = UNSEONG[offset];

  els.jointInspector.innerHTML = `
    <div class="joint-inspector-title">${z.ko}(${z.hanja} · ${z.animal}) — ${termBtn(star.name, `${star.name}성`)}(${star.hanja} · ${star.keyword})</div>
    <div>
      <strong>${termBtn('yukdo', '육도')}:</strong> ${yukdo.name}(${yukdo.hanja}) · <strong>주관 관음:</strong> ${termBtn('관음기도', yukdo.gwanseum)} (${termBtn('samhak', yukdo.samhak)})
    </div>
    <div>
      <strong>도설 병기:</strong> ${star.outerRight} · ${star.outerLeft} &nbsp;|&nbsp; <strong>현재 명조 기준:</strong> ${termBtn(sinsal.name, sinsal.name)}(${termBtn('12운성', unseong.name)})
    </div>
  `;
}

function renderChartSummary(chart) {
  els.pillarsGrid.innerHTML = chart.pillars
    .map((p) => {
      const sinsalToneClass =
        p.sinsal.tone === 'good'
          ? 'badge-good'
          : p.sinsal.tone === 'caution'
            ? 'badge-caution'
            : 'badge-neutral';
      const isActive = state.inspectedJijiIdx === p.jiji.idx;
      return `
        <article class="pillar-card ${isActive ? 'is-active' : ''}" data-jiji="${p.jiji.idx}" role="button" tabindex="0">
          <div class="pillar-top">
            <strong>${p.title}</strong>
            <span>${p.role}</span>
          </div>
          <div class="pillar-jiji">${p.jiji.hanja} <small style="font-size:0.9rem;font-weight:500;">${p.ganji ? `${p.ganji} · ` : ''}${p.jiji.ko}(${p.jiji.animal})</small></div>
          <div class="pillar-star">${termBtn(p.cheonseong.name, `${p.cheonseong.name}성`)} <small style="font-weight:400;color:#57534E;">(${p.cheonseong.keyword})</small></div>
          <div class="badge-row">
            <span class="badge badge-yukdo">${termBtn('yukdo', p.yukdo.name)}</span>
            <span class="badge ${sinsalToneClass}">${termBtn(p.sinsal.name, p.sinsal.name)}</span>
            <span class="badge badge-neutral">${termBtn('12운성', p.unseong.full)}</span>
          </div>
          <div class="pillar-meta">
            <div>시기: ${p.period}</div>
            <div>관음: ${p.yukdo.gwanseum.split('(')[0]}</div>
          </div>
        </article>
      `;
    })
    .join('');

  els.pillarsGrid.querySelectorAll('.pillar-card').forEach((card) => {
    const selectPillar = (e) => {
      if (e.target && e.target.closest('.term-link')) return;
      state.inspectedJijiIdx = Number(card.dataset.jiji);
      renderPalmSVG(chart);
      renderJointInspector(chart);
      renderChartSummary(chart);
    };
    card.addEventListener('click', selectPillar);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectPillar(e);
      }
    });
  });

  const animal = CLASSIC_DATA.jeonsaeng[chart.jeonsaengIdx];
  const bone = CLASSIC_DATA.golgyeok[chart.golgyeokIdx];
  const yf = chart.yearFortune;
  const samjaeText = yf.samjaeLabel
    ? `${yf.samjaeLabel}${yf.isBadSamjae ? ' (악삼재 주의)' : ''}`
    : '삼재 아님';

  els.summaryStrip.innerHTML = `
    <div class="summary-box">
      <div class="summary-box-label">${termBtn('전생록', '전생록 (십이금수)')}</div>
      <div class="summary-box-val">${animal.name} (${animal.hanja})</div>
    </div>
    <div class="summary-box">
      <div class="summary-box-label">${termBtn('인명골격논', '인명골격논')}</div>
      <div class="summary-box-val">${bone.name} (${bone.hanja})</div>
    </div>
    <div class="summary-box">
      <div class="summary-box-label">${yf.year}년(${yf.jiji.ko}년) 세운</div>
      <div class="summary-box-val">${termBtn(yf.sinsal.name, yf.sinsal.name)} · ${termBtn('12운성', yf.unseong.full)}</div>
    </div>
    <div class="summary-box">
      <div class="summary-box-label">${yf.year}년 ${termBtn('삼재', '삼재 여부')}</div>
      <div class="summary-box-val" style="color:${yf.samjaeLabel ? 'var(--vermilion)' : 'var(--pine)'}">${samjaeText}</div>
    </div>
  `;

  if (chart.pillarRelations.length === 0) {
    els.relationsList.innerHTML = `<div class="relation-item good">사주 내 지지끼리 두드러진 형·충·파·해·${termBtn('동착살', '동착살')}이 보이지 않습니다.</div>`;
  } else {
    els.relationsList.innerHTML = chart.pillarRelations
      .map((r) => {
        const termKey = r.type.includes('형살') ? '형살' : r.type.split('(')[0];
        return `<div class="relation-item ${r.tone}"><strong>${termBtn(termKey, r.type)}</strong> · ${r.title} — ${r.desc}</div>`;
      })
      .join('');
  }
}

function renderTabContent(chart) {
  const tab = state.activeTab;
  els.tabButtons.forEach((b) =>
    b.setAttribute('aria-selected', b.dataset.tab === tab ? 'true' : 'false')
  );

  if (tab === 'stars') {
    const datasetMap = {
      year: CLASSIC_DATA.yearStars,
      month: CLASSIC_DATA.monthStars,
      day: CLASSIC_DATA.dayStars,
      hour: CLASSIC_DATA.hourStars,
    };
    const order = ['year', 'month', 'day', 'hour'];
    const orderedPillars = [...chart.pillars].sort(
      (a, b) => order.indexOf(a.key) - order.indexOf(b.key)
    );
    els.tabContent.innerHTML = `
      <div class="reading-grid">
        ${orderedPillars
          .map((p) => {
            const entry = datasetMap[p.key][p.cheonseong.name];
            return `
              <article class="reading-card">
                <div class="reading-head">
                  <div>
                    <h3>${p.title} · ${termBtn(p.cheonseong.name, `${p.cheonseong.name}성`)} (${p.cheonseong.hanja})</h3>
                    <div class="panel-note">${p.period} · ${p.role} · ${termBtn('yukdo', p.yukdo.name)}(${termBtn('관음기도', p.yukdo.gwanseum)})</div>
                  </div>
                  <span class="badge badge-neutral">${termBtn(p.sinsal.name, p.sinsal.name)} · ${termBtn('12운성', p.unseong.name)}</span>
                </div>
                <div class="reading-body">
                  <img class="woodblock-thumb" src="${entry.img}" alt="${p.title} ${p.cheonseong.name} 목판 삽화" data-zoom="${entry.img}" data-caption="${p.title} · ${entry.title}" />
                  <div>
                    <p class="classical-prose">${entry.text}</p>
                    <p class="panel-note" style="margin-top:0.55rem;"><strong>${termBtn(p.sinsal.name, `12신살(${p.sinsal.name})`)}:</strong> ${p.sinsal.desc}<br><strong>${termBtn('12운성', `12운성(${p.unseong.full})`)}:</strong> ${p.unseong.desc}</p>
                  </div>
                </div>
              </article>
            `;
          })
          .join('')}
      </div>
    `;
  } else if (tab === 'pastlife') {
    const animal = CLASSIC_DATA.jeonsaeng[chart.jeonsaengIdx];
    const bone = CLASSIC_DATA.golgyeok[chart.golgyeokIdx];
    els.tabContent.innerHTML = `
      <div class="reading-grid">
        <article class="reading-card">
          <div class="reading-head">
            <div>
              <h3>${termBtn('전생록', '전생록(前生錄)')} · ${animal.name} (${animal.hanja})</h3>
              <div class="panel-note">띠(${JIJI[state.yearIdx].animal})와 생월(음력 ${state.month}월)로 본 십이금수 심성궁</div>
            </div>
          </div>
          <div class="reading-body">
            <img class="woodblock-thumb" src="${animal.img}" alt="${animal.name} 삽화" data-zoom="${animal.img}" data-caption="전생록 · ${animal.name}(${animal.hanja})" />
            <p class="classical-prose">${animal.text}</p>
          </div>
        </article>
        <article class="reading-card">
          <div class="reading-head">
            <div>
              <h3>${termBtn('인명골격논', '인명골격논(人命骨格論)')} · ${bone.name} (${bone.hanja})</h3>
              <div class="panel-note">띠(${JIJI[state.yearIdx].animal})와 생월(음력 ${state.month}월)로 본 타고난 골격과 기질</div>
            </div>
          </div>
          <div class="reading-body">
            <img class="woodblock-thumb" src="${bone.img}" alt="${bone.name} 삽화" data-zoom="${bone.img}" data-caption="인명골격논 · ${bone.name}(${bone.hanja})" />
            <p class="classical-prose">${bone.text}</p>
          </div>
        </article>
      </div>
    `;
  } else if (tab === 'fortune') {
    const yf = chart.yearFortune;
    const samjaeInfo = `${JIJI[chart.samjae.deul].ko}년(들삼재) · ${JIJI[chart.samjae.nul].ko}년(눌삼재) · ${JIJI[chart.samjae.nal].ko}년(날삼재) / 악삼재: ${JIJI[chart.samjae.bad].ko}년`;
    els.tabContent.innerHTML = `
      <div class="panel">
        <div class="panel-head">
          <h2>${yf.year}년 (${yf.jiji.hanja} · ${yf.jiji.animal}의 해) 세운 및 12년 순환</h2>
          <span class="panel-note">${termBtn('삼재', '삼재띠')}: ${samjaeInfo}</span>
        </div>
        <div class="summary-strip" style="margin-top:0;margin-bottom:1rem;">
          <div class="summary-box">
            <div class="summary-box-label">세운 12천성</div>
            <div class="summary-box-val">${termBtn(yf.cheonseong.name, `${yf.cheonseong.name}성`)} (${yf.cheonseong.keyword})</div>
          </div>
          <div class="summary-box">
            <div class="summary-box-label">세운 12신살</div>
            <div class="summary-box-val">${termBtn(yf.sinsal.name, yf.sinsal.name)}</div>
            <div class="panel-note">${yf.sinsal.desc}</div>
          </div>
          <div class="summary-box">
            <div class="summary-box-label">세운 ${termBtn('12운성', '12운성')}</div>
            <div class="summary-box-val">${yf.unseong.full}</div>
            <div class="panel-note">${yf.unseong.desc}</div>
          </div>
        </div>
        ${
          chart.yearRelations.length > 0
            ? `<div class="relations-list" style="margin-bottom:1rem;">
                ${chart.yearRelations
                  .map(
                    (r) =>
                      `<div class="relation-item ${r.tone}"><strong>${r.type}</strong> · ${r.title} — ${r.desc}</div>`
                  )
                  .join('')}
              </div>`
            : ''
        }
        <div class="cycle-table-wrap">
          <table class="cycle-table">
            <thead>
              <tr>
                <th>연도</th>
                <th>지지(띠)</th>
                <th>12천성</th>
                <th>12신살</th>
                <th>12운성</th>
                <th>삼재</th>
              </tr>
            </thead>
            <tbody>
              ${chart.cycle12
                .map(
                  (row) => `
                  <tr class="${row.year === state.targetYear ? 'is-target' : ''}">
                    <td>${row.year}년</td>
                    <td>${row.jiji.ko}(${row.jiji.hanja}·${row.jiji.animal})</td>
                    <td>${row.cheonseong.name} (${row.cheonseong.keyword})</td>
                    <td>${row.sinsal.name}</td>
                    <td>${row.unseong.full}</td>
                    <td>${row.samjaeLabel ? `${row.samjaeLabel}${row.isBadSamjae ? ' · 악삼재' : ''}` : '—'}</td>
                  </tr>
                `
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else if (tab === 'practice') {
    const order = ['year', 'month', 'day', 'hour'];
    const orderedPillars = [...chart.pillars].sort(
      (a, b) => order.indexOf(a.key) - order.indexOf(b.key)
    );
    const uniqueStars = [];
    const seen = new Set();
    orderedPillars.forEach((p) => {
      if (!seen.has(p.cheonseong.name)) {
        seen.add(p.cheonseong.name);
        uniqueStars.push(p);
      }
    });

    els.tabContent.innerHTML = `
      <div class="panel" style="margin-bottom:1rem;">
        <div class="panel-head">
          <h2>당사주 응용 · 12신살 정화와 12천성 관음기도</h2>
          <span class="panel-note">먼저 내면의 충동·장애(12신살)를 정화한 뒤, 복덕의 별(12천성)을 주관하는 관음보살께 발원합니다.</span>
        </div>
        <div class="practice-grid">
          <div class="practice-card">
            <h3>1단계 · 정화 대상 (나의 12신살)</h3>
            <p class="panel-note" style="margin-top:0;">명식에 자리한 12신살은 다스리고 정화해야 할 습기와 트라우마입니다.</p>
            <ul style="padding-left:1.15rem;margin:0.5rem 0 0;font-size:0.9rem;">
              ${orderedPillars
                .map(
                  (p) =>
                    `<li style="margin-bottom:0.4rem;"><strong>${p.title} ${termBtn(p.sinsal.name, p.sinsal.name)}:</strong> ${p.sinsal.desc}</li>`
                )
                .join('')}
            </ul>
          </div>
          <div class="practice-card">
            <h3>2단계 · 기도 대상 (${termBtn('관음기도', '육도별 관음보살')})</h3>
            <p class="panel-note" style="margin-top:0;">명식의 12천성이 속한 ${termBtn('yukdo', '육도(六道)')}에 따라 주관 관음보살과 ${termBtn('samhak', '삼학(계·정·혜)')}을 닦습니다.</p>
            <ul style="padding-left:1.15rem;margin:0.5rem 0 0;font-size:0.9rem;">
              ${uniqueStars
                .map(
                  (p) =>
                    `<li style="margin-bottom:0.45rem;"><strong>${termBtn(p.cheonseong.name, `${p.cheonseong.name}성`)} (${termBtn('yukdo', p.yukdo.name)}):</strong> ${termBtn('관음기도', p.yukdo.gwanseum)} · ${termBtn('samhak', p.yukdo.samhak)}<br><span class="panel-note">${p.yukdo.desc}</span></li>`
                )
                .join('')}
            </ul>
          </div>
        </div>
      </div>
    `;
  } else if (tab === 'archive') {
    els.tabContent.innerHTML = `
      <div class="panel">
        <div class="panel-head">
          <h2>전통 일장 도설 및 합·충·형·파·해 원문 그림</h2>
          <span class="panel-note">그림을 클릭하면 크게 볼 수 있습니다.</span>
        </div>
        <div class="archive-grid">
          ${ARCHIVE_DIAGRAMS.map(
            (d) => `
            <figure class="archive-card">
              <img src="${d.img}" alt="${d.title}" data-zoom="${d.img}" data-caption="${d.title}" />
              <figcaption>${d.title}</figcaption>
            </figure>
          `
          ).join('')}
        </div>
      </div>
    `;
  } else if (tab === 'glossary') {
    const q = state.glossaryQuery.trim().toLowerCase();
    const filtered = GLOSSARY_TERMS.filter((item) => {
      const catMatch = state.glossaryCategory === 'all' || item.category === state.glossaryCategory;
      const textMatch =
        !q ||
        item.term.toLowerCase().includes(q) ||
        item.hanja.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.detail.toLowerCase().includes(q);
      return catMatch && textMatch;
    });

    els.tabContent.innerHTML = `
      <div class="panel">
        <div class="panel-head">
          <h2>달마일장금 · 당사주 용어사전</h2>
          <span class="panel-note">본문 속 밑줄 친 용어를 누르면 바로 풀이를 볼 수 있습니다. (${filtered.length}개)</span>
        </div>
        <div class="glossary-toolbar">
          <input
            type="search"
            id="glossarySearchInput"
            class="glossary-search"
            placeholder="용어, 한자, 설명으로 검색 (예: 천귀, 삼재, 육도, 역마살)"
            value="${state.glossaryQuery.replace(/"/g, '&quot;')}"
          />
          <div class="glossary-cats" role="group" aria-label="용어 카테고리">
            ${GLOSSARY_CATEGORIES.map(
              (c) =>
                `<button type="button" class="glossary-cat-btn" data-cat="${c.id}" aria-pressed="${state.glossaryCategory === c.id}">${c.label}</button>`
            ).join('')}
          </div>
        </div>
        <div class="glossary-grid">
          ${
            filtered.length === 0
              ? `<p class="panel-note">검색 조건에 맞는 용어가 없습니다.</p>`
              : filtered
                  .map(
                    (item) => `
                  <article class="glossary-card">
                    <div class="glossary-card-head">
                      <h3 class="glossary-card-title">${item.term}</h3>
                      <span class="glossary-card-hanja">${item.hanja}</span>
                    </div>
                    <p class="glossary-card-summary">${item.summary}</p>
                    <p class="glossary-card-detail">${item.detail}</p>
                  </article>
                `
                  )
                  .join('')
          }
        </div>
      </div>
    `;

    const searchInput = document.getElementById('glossarySearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.glossaryQuery = e.target.value;
        const pos = e.target.selectionStart;
        renderTabContent(chart);
        const nextInput = document.getElementById('glossarySearchInput');
        if (nextInput) {
          nextInput.focus();
          nextInput.setSelectionRange(pos, pos);
        }
      });
    }

    els.tabContent.querySelectorAll('.glossary-cat-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.glossaryCategory = btn.dataset.cat;
        renderTabContent(chart);
      });
    });
  }

  // Bind zoomable images
  els.tabContent.querySelectorAll('[data-zoom]').forEach((imgEl) => {
    imgEl.addEventListener('click', () => {
      els.lightboxImg.src = imgEl.dataset.zoom;
      els.lightboxImg.alt = imgEl.dataset.caption || '';
      els.lightboxCaption.textContent = imgEl.dataset.caption || '';
      els.lightbox.classList.add('open');
    });
  });
}

function renderAll() {
  syncControls();
  syncURLFromState();
  const chart = calculateChart(state);
  renderPalmSVG(chart);
  renderJointInspector(chart);
  renderChartSummary(chart);
  renderTabContent(chart);
  renderSavedCharts();
}

function attachEvents() {
  els.yearSelect.addEventListener('change', (e) => {
    state.birthYear = Number(e.target.value);
    state.yearIdx = getYearJijiIdx(state.birthYear);
    state.isLeapMonth = false;
    state.inspectedJijiIdx = state.yearIdx;
    renderAll();
  });
  els.monthSelect.addEventListener('change', (e) => {
    state.month = Number(e.target.value);
    state.isLeapMonth = false;
    renderAll();
  });
  if (els.leapMonthCheck) {
    els.leapMonthCheck.addEventListener('change', (e) => {
      state.isLeapMonth = e.target.checked;
      renderAll();
    });
  }
  els.daySelect.addEventListener('change', (e) => {
    state.day = Number(e.target.value);
    renderAll();
  });
  els.hourSelect.addEventListener('change', (e) => {
    state.hourIdx = Number(e.target.value);
    renderAll();
  });
  if (els.jasiModeSelect) {
    els.jasiModeSelect.addEventListener('change', (e) => {
      state.jasiMode = e.target.value;
      renderAll();
    });
  }
  els.genderSelect.addEventListener('change', (e) => {
    state.gender = e.target.value;
    renderAll();
  });
  els.targetYearInput.addEventListener('change', (e) => {
    const val = Number(e.target.value);
    if (val >= 1900 && val <= 2100) {
      state.targetYear = val;
      renderAll();
    }
  });

  els.modeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.mode = btn.dataset.mode;
      renderAll();
    });
  });

  els.tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeTab = btn.dataset.tab;
      const chart = calculateChart(state);
      renderTabContent(chart);
    });
  });

  const applySolarConversion = () => {
    const val = els.solarDateInput.value;
    if (!val) {
      els.solarFeedback.textContent = '양력 생년월일을 먼저 선택해 주세요.';
      return;
    }
    const res = solarToLunar(val);
    if (!res) {
      els.solarFeedback.textContent = '만세력 변환에 실패했습니다. 음력을 직접 선택해 주세요.';
      return;
    }
    state.birthYear = res.lunarYear;
    state.yearIdx = res.yearIdx;
    state.month = res.lunarMonth;
    state.day = res.lunarDay;
    state.isLeapMonth = res.isLeapMonth;
    state.inspectedJijiIdx = res.yearIdx;

    const timeVal = els.solarTimeInput?.value;
    const hIdx = timeToHourIdx(timeVal);
    if (hIdx !== null) {
      state.hourIdx = hIdx;
    }

    const leapTag = res.isLeapMonth ? ' (윤달)' : '';
    const hourTag = hIdx !== null ? ` · ${JIJI[hIdx].ko}시` : '';
    els.solarFeedback.textContent = `만세력: 음력 ${res.lunarYear}년 ${res.ganjiYear} · ${JIJI[res.yearIdx].animal}띠 ${res.lunarMonth}월${leapTag} ${res.lunarDay}일${hourTag}`;
    renderAll();
  };

  els.solarConvertBtn.addEventListener('click', applySolarConversion);
  els.solarDateInput.addEventListener('change', applySolarConversion);
  if (els.solarTimeInput) {
    els.solarTimeInput.addEventListener('change', () => {
      if (els.solarDateInput.value) applySolarConversion();
    });
  }

  els.presetButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = btn.dataset.preset;
      if (p === 'rooster') {
        Object.assign(state, { birthYear: 1993, yearIdx: 9, month: 3, day: 4, hourIdx: 2, gender: 'male', mode: 'dangsaju', isLeapMonth: false, targetYear: 2020 });
      } else if (p === 'tiger') {
        Object.assign(state, { birthYear: 1986, yearIdx: 2, month: 6, day: 4, hourIdx: 6, gender: 'male', mode: 'dangsaju', isLeapMonth: false, targetYear: 2026 });
      } else if (p === 'female') {
        Object.assign(state, { birthYear: 1972, yearIdx: 0, month: 2, day: 21, hourIdx: 9, gender: 'male', mode: 'manseryeok', isLeapMonth: false, targetYear: 2026 });
      }
      state.inspectedJijiIdx = state.yearIdx;
      els.solarFeedback.textContent = '';
      renderAll();
    });
  });

  if (els.toggleInputBtn && els.inputBody) {
    if (window.innerWidth <= 720) {
      els.inputBody.classList.add('is-collapsed');
      els.toggleInputBtn.setAttribute('aria-expanded', 'false');
      els.toggleInputBtn.textContent = '입력 펼치기';
    }
    els.toggleInputBtn.addEventListener('click', () => {
      const collapsed = els.inputBody.classList.toggle('is-collapsed');
      els.toggleInputBtn.setAttribute('aria-expanded', String(!collapsed));
      els.toggleInputBtn.textContent = collapsed ? '입력 펼치기' : '입력 접기';
    });
  }

  const closeLightbox = () => els.lightbox.classList.remove('open');
  const closeGlossary = () => els.glossaryModal.classList.remove('open');

  els.lightboxClose.addEventListener('click', closeLightbox);
  els.lightbox.addEventListener('click', (e) => {
    if (e.target === els.lightbox) closeLightbox();
  });

  if (els.glossaryModalClose) {
    els.glossaryModalClose.addEventListener('click', closeGlossary);
  }
  if (els.glossaryModal) {
    els.glossaryModal.addEventListener('click', (e) => {
      if (e.target === els.glossaryModal) closeGlossary();
    });
  }
  if (els.glossaryModalGoTab) {
    els.glossaryModalGoTab.addEventListener('click', () => {
      closeGlossary();
      state.activeTab = 'glossary';
      renderTabContent(calculateChart(state));
      document.querySelector('.tabs-nav')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
  if (els.footerGlossaryBtn) {
    els.footerGlossaryBtn.addEventListener('click', () => {
      state.activeTab = 'glossary';
      renderTabContent(calculateChart(state));
      document.querySelector('.tabs-nav')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  document.addEventListener('click', (e) => {
    const termTrigger = e.target.closest('[data-term]');
    if (termTrigger) {
      e.stopPropagation();
      openGlossaryModal(termTrigger.dataset.term);
    }
  });

  if (els.saveChartBtn) {
    els.saveChartBtn.addEventListener('click', () => {
      const z = JIJI[state.yearIdx];
      const h = JIJI[state.hourIdx];
      const leapStr = state.isLeapMonth ? '윤' : '';
      const label = `${state.birthYear}(${z.animal}) ${leapStr}${state.month}/${state.day} ${h.ko}시`;
      const data = {
        birthYear: state.birthYear,
        yearIdx: state.yearIdx,
        month: state.month,
        day: state.day,
        hourIdx: state.hourIdx,
        gender: state.gender,
        mode: state.mode,
        isLeapMonth: state.isLeapMonth,
        jasiMode: state.jasiMode,
        targetYear: state.targetYear,
      };
      const existing = getSavedCharts().filter((x) => x.label !== label);
      const next = [{ label, data }, ...existing].slice(0, 6);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      renderSavedCharts();
      if (els.actionFeedback) els.actionFeedback.textContent = '명식을 저장했습니다.';
    });
  }

  if (els.copySummaryBtn) {
    els.copySummaryBtn.addEventListener('click', async () => {
      const chart = calculateChart(state);
      const animal = CLASSIC_DATA.jeonsaeng[chart.jeonsaengIdx];
      const bone = CLASSIC_DATA.golgyeok[chart.golgyeokIdx];
      const pillarsText = chart.pillars
        .map((p) => `${p.title}: ${p.ganji || p.jiji.ko}(${p.jiji.hanja}) · ${p.cheonseong.name}성(${p.yukdo.name}) · ${p.sinsal.name}/${p.unseong.name}`)
        .join('\n');
      const text = `[달마일장금 · 당사주 명반]\n${state.birthYear}년 음력 ${state.isLeapMonth ? '윤' : ''}${state.month}월 ${state.day}일 ${JIJI[state.hourIdx].ko}시 (${state.gender === 'male' ? '남명' : '여명'})\n\n${pillarsText}\n전생록: ${animal.name}(${animal.hanja}) / 골격: ${bone.name}(${bone.hanja})\n${chart.yearFortune.year}년 세운: ${chart.yearFortune.sinsal.name} · ${chart.yearFortune.unseong.full} (${chart.yearFortune.samjaeLabel || '삼재 아님'})`;
      try {
        await navigator.clipboard.writeText(text);
        if (els.actionFeedback) els.actionFeedback.textContent = '명식 요약을 복사했습니다.';
      } catch {
        if (els.actionFeedback) els.actionFeedback.textContent = '클립보드 복사에 실패했습니다.';
      }
    });
  }

  if (els.copyShareBtn) {
    els.copyShareBtn.addEventListener('click', async () => {
      syncURLFromState();
      try {
        await navigator.clipboard.writeText(window.location.href);
        if (els.actionFeedback) els.actionFeedback.textContent = '공유 링크를 복사했습니다.';
      } catch {
        if (els.actionFeedback) els.actionFeedback.textContent = '링크 복사에 실패했습니다.';
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      closeGlossary();
    }
  });
}

loadStateFromURL();
populateSelects();
attachEvents();
renderAll();
