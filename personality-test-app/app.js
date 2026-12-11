import {
  AXES,
  QUESTIONS,
  CHARACTERS,
  getAdventureBadge,
  getCharacterSvg,
} from './data.js';

// 앱 상태
const state = {
  userName: '',
  currentIndex: 0,
  answers: new Array(QUESTIONS.length).fill(null), // { axis, side }
  lastResult: null,
};

// DOM 참조
const els = {
  startScreen: document.getElementById('startScreen'),
  quizScreen: document.getElementById('quizScreen'),
  resultScreen: document.getElementById('resultScreen'),
  brandHomeBtn: document.getElementById('brandHomeBtn'),
  heroPreviewStrip: document.getElementById('heroPreviewStrip'),
  userNameInput: document.getElementById('userNameInput'),
  startTestBtn: document.getElementById('startTestBtn'),

  quizStepText: document.getElementById('quizStepText'),
  quizPercentText: document.getElementById('quizPercentText'),
  progressBar: document.getElementById('progressBar'),
  progressFill: document.getElementById('progressFill'),
  episodeChapter: document.getElementById('episodeChapter'),
  episodeEmoji: document.getElementById('episodeEmoji'),
  episodeSituation: document.getElementById('episodeSituation'),
  optionsList: document.getElementById('optionsList'),
  prevQuestionBtn: document.getElementById('prevQuestionBtn'),
  quitQuizBtn: document.getElementById('quitQuizBtn'),

  printReportBtn: document.getElementById('printReportBtn'),
  copySummaryBtn: document.getElementById('copySummaryBtn'),
  retakeBtn: document.getElementById('retakeBtn'),

  reportSheet: document.getElementById('reportSheet'),
  reportUserName: document.getElementById('reportUserName'),
  reportDate: document.getElementById('reportDate'),
  reportCode: document.getElementById('reportCode'),
  resultCharacterSvg: document.getElementById('resultCharacterSvg'),
  resultTypePill: document.getElementById('resultTypePill'),
  resultCharacterName: document.getElementById('resultCharacterName'),
  resultCharacterEng: document.getElementById('resultCharacterEng'),
  resultTagline: document.getElementById('resultTagline'),
  resultKeywords: document.getElementById('resultKeywords'),
  resultSummary: document.getElementById('resultSummary'),
  adventureBadgeIcon: document.getElementById('adventureBadgeIcon'),
  adventureBadgeTitle: document.getElementById('adventureBadgeTitle'),
  adventureBadgeDesc: document.getElementById('adventureBadgeDesc'),
  resultAxesGrid: document.getElementById('resultAxesGrid'),
  behaviorWork: document.getElementById('behaviorWork'),
  behaviorSocial: document.getElementById('behaviorSocial'),
  behaviorStress: document.getElementById('behaviorStress'),

  bestMatchCard: document.getElementById('bestMatchCard'),
  bestMatchSvg: document.getElementById('bestMatchSvg'),
  bestMatchName: document.getElementById('bestMatchName'),
  bestMatchCode: document.getElementById('bestMatchCode'),
  cautionMatchCard: document.getElementById('cautionMatchCard'),
  cautionMatchSvg: document.getElementById('cautionMatchSvg'),
  cautionMatchName: document.getElementById('cautionMatchName'),
  cautionMatchCode: document.getElementById('cautionMatchCode'),
  resultPrescription: document.getElementById('resultPrescription'),
  resultLuckyItem: document.getElementById('resultLuckyItem'),
  reportIdText: document.getElementById('reportIdText'),

  openCatalogBtn: document.getElementById('openCatalogBtn'),
  closeCatalogBtn: document.getElementById('closeCatalogBtn'),
  catalogModal: document.getElementById('catalogModal'),
  catalogGrid: document.getElementById('catalogGrid'),
  toast: document.getElementById('toast'),
};

let toastTimer = null;

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.classList.remove('show');
  }, 2400);
}

function showScreen(screenName) {
  els.startScreen.classList.toggle('active', screenName === 'start');
  els.quizScreen.classList.toggle('active', screenName === 'quiz');
  els.resultScreen.classList.toggle('active', screenName === 'result');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderHeroPreview() {
  const codes = Object.keys(CHARACTERS);
  els.heroPreviewStrip.innerHTML = codes
    .map(
      (code) =>
        `<div class="preview-avatar" title="${CHARACTERS[code].name}">${getCharacterSvg(code)}</div>`
    )
    .join('');
}

function renderCatalog() {
  const list = Object.values(CHARACTERS);
  els.catalogGrid.innerHTML = list
    .map(
      (char) => `
      <div class="catalog-item">
        <div class="catalog-item-art">${getCharacterSvg(char.code)}</div>
        <div>
          <span class="catalog-item-code" style="background:${char.accent}">${char.code}</span>
          <div class="catalog-item-name">${char.name}</div>
          <div class="catalog-item-tag">${char.tagline}</div>
        </div>
      </div>
    `
    )
    .join('');
}

function openCatalogModal() {
  els.catalogModal.classList.add('open');
  els.catalogModal.setAttribute('aria-hidden', 'false');
}

function closeCatalogModal() {
  els.catalogModal.classList.remove('open');
  els.catalogModal.setAttribute('aria-hidden', 'true');
}

function startQuiz() {
  const inputName = els.userNameInput.value.trim();
  state.userName = inputName || '탐험가';
  state.currentIndex = 0;
  state.answers = new Array(QUESTIONS.length).fill(null);
  showScreen('quiz');
  renderQuestion();
}

function renderQuestion() {
  const q = QUESTIONS[state.currentIndex];
  const total = QUESTIONS.length;
  const currentNum = state.currentIndex + 1;
  const pct = Math.round((currentNum / total) * 100);

  els.quizStepText.textContent = `${currentNum} / ${total}`;
  els.quizPercentText.textContent = `${pct}%`;
  els.progressBar.setAttribute('aria-valuenow', String(pct));
  els.progressFill.style.width = `${pct}%`;

  els.episodeChapter.textContent = q.chapter;
  els.episodeEmoji.textContent = q.emoji;
  els.episodeSituation.textContent = q.situation;

  const savedAnswer = state.answers[state.currentIndex];

  els.optionsList.innerHTML = '';
  q.options.forEach((opt) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'option-btn';
    if (savedAnswer && savedAnswer.side === opt.side) {
      btn.classList.add('selected');
    }
    btn.innerHTML = `
      <span class="option-badge">${opt.label}</span>
      <span>${opt.text}</span>
    `;
    btn.addEventListener('click', () => handleSelectOption(opt));
    els.optionsList.appendChild(btn);
  });

  els.prevQuestionBtn.disabled = state.currentIndex === 0;
}

function handleSelectOption(option) {
  state.answers[state.currentIndex] = {
    axis: option.axis,
    side: option.side,
  };

  if (state.currentIndex < QUESTIONS.length - 1) {
    state.currentIndex += 1;
    renderQuestion();
  } else {
    finishQuiz();
  }
}

function calculateResults() {
  const counts = {
    E: 0,
    I: 0,
    F: 0,
    T: 0,
    P: 0,
    J: 0,
    A: 0,
    S: 0,
  };

  state.answers.forEach((ans) => {
    if (ans && counts[ans.side] !== undefined) {
      counts[ans.side] += 1;
    }
  });

  const axisResults = AXES.map((axis) => {
    const leftCount = counts[axis.leftKey];
    const rightCount = counts[axis.rightKey];
    const total = leftCount + rightCount || 1;
    const leftPct = Math.round((leftCount / total) * 100);
    const rightPct = 100 - leftPct;
    const dominantSide = leftCount >= rightCount ? axis.leftKey : axis.rightKey;
    return {
      ...axis,
      leftCount,
      rightCount,
      leftPct,
      rightPct,
      dominantSide,
    };
  });

  const code = `${axisResults[0].dominantSide}${axisResults[1].dominantSide}${axisResults[2].dominantSide}`;
  const adventureAxis = axisResults[3];
  const adventurePct =
    adventureAxis.dominantSide === 'A'
      ? adventureAxis.leftPct
      : adventureAxis.rightPct;

  const character = CHARACTERS[code];
  const adventureBadge = getAdventureBadge(adventureAxis.dominantSide, adventurePct);

  return {
    code,
    fullCode: `${code}-${adventureAxis.dominantSide}`,
    character,
    axisResults,
    adventureBadge,
  };
}

function formatDateKorean(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}.${m}.${d}`;
}

function generateReportId(code) {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `REPORT #SCT-${code}-${num}`;
}

function finishQuiz() {
  const result = calculateResults();
  state.lastResult = result;
  renderResult(result);
  showScreen('result');
}

function renderResult(result) {
  const { character, fullCode, axisResults, adventureBadge } = result;

  // 테마 색상 적용
  document.documentElement.style.setProperty('--char-accent', character.accent);
  document.documentElement.style.setProperty('--char-bg', character.bgSoft);
  document.documentElement.style.setProperty('--char-border', character.borderSoft);

  // 문서 헤더 메타
  els.reportUserName.textContent = state.userName;
  els.reportDate.textContent = formatDateKorean(new Date());
  els.reportCode.textContent = fullCode;
  els.reportIdText.textContent = generateReportId(character.code);

  // 캐릭터 히어로
  els.resultCharacterSvg.innerHTML = getCharacterSvg(character.code);
  els.resultTypePill.textContent = `영혼 유형 · ${fullCode}`;
  els.resultCharacterName.textContent = character.name;
  els.resultCharacterEng.textContent = character.englishName;
  els.resultTagline.textContent = character.tagline;
  els.resultKeywords.innerHTML = character.keywords
    .map((kw) => `<span class="keyword-tag">${kw}</span>`)
    .join('');

  // 요약 & 부캐 뱃지
  els.resultSummary.textContent = character.summary;
  els.adventureBadgeIcon.textContent = adventureBadge.icon;
  els.adventureBadgeTitle.textContent = adventureBadge.title;
  els.adventureBadgeDesc.textContent = adventureBadge.desc;

  // 4대 성향 밸런스 차트
  els.resultAxesGrid.innerHTML = axisResults
    .map((ax) => {
      const leftDom = ax.dominantSide === ax.leftKey;
      return `
        <div class="axis-row">
          <div class="axis-labels">
            <span class="${leftDom ? 'dominant' : ''}">${ax.leftLabel}</span>
            <span class="${!leftDom ? 'dominant' : ''}">${ax.rightLabel}</span>
          </div>
          <div class="axis-bar-track">
            <div class="axis-bar-left" style="width:${ax.leftPct}%; background:${ax.color};"></div>
            <div class="axis-bar-right"></div>
          </div>
          <div class="axis-pct-row">
            <span>${ax.leftShort} ${ax.leftPct}%</span>
            <span>${ax.rightPct}% ${ax.rightShort}</span>
          </div>
        </div>
      `;
    })
    .join('');

  // 상황별 행동 패턴
  els.behaviorWork.textContent = character.behaviors.work;
  els.behaviorSocial.textContent = character.behaviors.social;
  els.behaviorStress.textContent = character.behaviors.stress;

  // 케미 캐릭터
  const best = CHARACTERS[character.bestMatch];
  const caution = CHARACTERS[character.cautionMatch];

  els.bestMatchSvg.innerHTML = getCharacterSvg(best.code);
  els.bestMatchName.textContent = best.name;
  els.bestMatchCode.textContent = `유형 ${best.code}`;

  els.cautionMatchSvg.innerHTML = getCharacterSvg(caution.code);
  els.cautionMatchName.textContent = caution.name;
  els.cautionMatchCode.textContent = `유형 ${caution.code}`;

  // 처방전 & 행운의 아이템
  els.resultPrescription.textContent = character.prescription;
  els.resultLuckyItem.textContent = character.luckyItem;

  // 인쇄 시 PDF 기본 파일명이 깔끔하게 나오도록 문서 제목 갱신
  document.title = `${state.userName}님의 성격리포트 - ${character.name}`;
}

async function copyResultSummary() {
  if (!state.lastResult) return;
  const { character, fullCode, adventureBadge } = state.lastResult;
  const text = [
    `[나의 영혼 캐릭터 성격테스트 결과]`,
    `응시자: ${state.userName}`,
    `캐릭터: ${character.name} (${fullCode})`,
    `한 줄 평: ${character.tagline}`,
    `부캐 성향: ${adventureBadge.icon} ${adventureBadge.title}`,
    `키워드: ${character.keywords.join(' ')}`,
    `오늘의 처방전: ${character.prescription}`,
    `생활정보와 교육이야기: https://gold000.tistory.com/m`,
  ].join('\n');

  try {
    await navigator.clipboard.writeText(text);
    showToast('결과 요약이 클립보드에 복사되었습니다!');
  } catch {
    showToast('복사에 실패했습니다. 인쇄/PDF 저장을 이용해 주세요.');
  }
}

function bindEvents() {
  els.startTestBtn.addEventListener('click', startQuiz);

  els.userNameInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') startQuiz();
  });

  els.prevQuestionBtn.addEventListener('click', () => {
    if (state.currentIndex > 0) {
      state.currentIndex -= 1;
      renderQuestion();
    }
  });

  els.quitQuizBtn.addEventListener('click', () => {
    document.title = '나의 영혼 캐릭터 성격테스트 | 상황극 성격검사지';
    showScreen('start');
  });

  els.brandHomeBtn.addEventListener('click', () => {
    document.title = '나의 영혼 캐릭터 성격테스트 | 상황극 성격검사지';
    showScreen('start');
  });

  els.brandHomeBtn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      document.title = '나의 영혼 캐릭터 성격테스트 | 상황극 성격검사지';
      showScreen('start');
    }
  });

  els.printReportBtn.addEventListener('click', () => {
    window.print();
  });

  els.copySummaryBtn.addEventListener('click', copyResultSummary);

  els.retakeBtn.addEventListener('click', () => {
    document.title = '나의 영혼 캐릭터 성격테스트 | 상황극 성격검사지';
    showScreen('start');
  });

  els.openCatalogBtn.addEventListener('click', openCatalogModal);
  els.closeCatalogBtn.addEventListener('click', closeCatalogModal);
  els.bestMatchCard.addEventListener('click', openCatalogModal);
  els.cautionMatchCard.addEventListener('click', openCatalogModal);

  els.catalogModal.addEventListener('click', (e) => {
    if (e.target === els.catalogModal) closeCatalogModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && els.catalogModal.classList.contains('open')) {
      closeCatalogModal();
    }
  });
}

// 초기화
renderHeroPreview();
renderCatalog();
bindEvents();
