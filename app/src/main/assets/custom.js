window.addEventListener("DOMContentLoaded",()=>{const t=document.createElement("script");t.src="https://www.googletagmanager.com/gtag/js?id=G-W5GKHM0893",t.async=!0,document.head.appendChild(t);const n=document.createElement("script");n.textContent="window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-W5GKHM0893');",document.body.appendChild(n)});<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
<title>彩环解环排序 · 挑战三关</title>
<style>
  * {
    box-sizing: border-box;
    -webkit-tap-highlight-color: transparent;
    user-select: none;
  }
  html, body {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100%;
    background: #ffffff;
    overflow: hidden;
    font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif;
    touch-action: none;
  }
  #app {
    position: relative;
    width: 100%;
    height: 100vh;
    height: 100dvh;
    display: flex;
    flex-direction: column;
    background: #ffffff;
  }
  .top-bar {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 5px;
    padding: 8px 8px 2px;
    z-index: 10;
  }
  .title {
    font-size: 13px;
    font-weight: 700;
    color: #1a2a3a;
    white-space: nowrap;
  }
  .diff-group {
    display: flex;
    gap: 2px;
    background: #f1f5f9;
    padding: 2px;
    border-radius: 10px;
  }
  .diff-btn {
    border: none;
    background: transparent;
    color: #64748b;
    font-size: 11px;
    font-weight: 700;
    padding: 5px 6px;
    border-radius: 8px;
    cursor: pointer;
    white-space: nowrap;
  }
  .diff-btn.active {
    background: #0e88bd;
    color: #ffffff;
  }
  .sound-btn {
    border: none;
    background: #f1f5f9;
    color: #334155;
    width: 29px;
    height: 29px;
    border-radius: 9px;
    font-size: 14px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  .sound-btn:active {
    transform: scale(0.92);
  }
  .info-bar {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    padding: 3px 10px 1px;
    font-size: 12px;
    color: #64748b;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    flex-wrap: wrap;
    z-index: 10;
  }
  .info-bar b {
    color: #0e88bd;
  }
  .challenge-bar {
    flex-shrink: 0;
    display: none;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 3px 10px 2px;
    z-index: 10;
  }
  .ch-btn {
    border: 1px solid #e2e8f0;
    background: #ffffff;
    color: #64748b;
    font-size: 11px;
    font-weight: 700;
    padding: 4px 8px;
    border-radius: 999px;
    cursor: pointer;
    white-space: nowrap;
  }
  .ch-btn.active {
    background: #e0f2fe;
    border-color: #7dd3fc;
    color: #0369a1;
  }
  .canvas-wrap {
    position: relative;
    flex: 1;
    width: 100%;
    min-height: 0;
  }
  canvas {
    position: absolute;
    inset: 0;
    display: block;
    width: 100%;
    height: 100%;
  }
  .mode-badge {
    position: absolute;
    top: 4px;
    left: 50%;
    transform: translateX(-50%);
    background: #f0f9ff;
    border: 1px solid #bae6fd;
    color: #0284c7;
    font-size: 10px;
    font-weight: 600;
    padding: 3px 9px;
    border-radius: 999px;
    pointer-events: none;
    white-space: nowrap;
    z-index: 5;
    transition: opacity 0.25s;
    max-width: 96%;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .mode-badge.hidden {
    opacity: 0;
  }
  .win-overlay {
    position: absolute;
    inset: 0;
    background: rgba(255,255,255,0.92);
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.3s;
    z-index: 20;
  }
  .win-overlay.show {
    opacity: 1;
    pointer-events: auto;
  }
  .win-card {
    background: #ffffff;
    border: 2px solid #e2e8f0;
    border-radius: 20px;
    padding: 20px 24px;
    text-align: center;
    box-shadow: 0 12px 32px rgba(14, 136, 189, 0.15);
    max-width: 86vw;
  }
  .win-card h2 {
    margin: 0 0 8px;
    color: #0e88bd;
    font-size: 20px;
  }
  .win-card p {
    margin: 0 0 8px;
    color: #475569;
    font-size: 13px;
    line-height: 1.5;
  }
  .win-record {
    color: #059669;
    font-weight: 700;
    font-size: 13px;
    margin-bottom: 14px;
  }
  .bottom-bar {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 6px 10px 12px;
    z-index: 10;
  }
  .btn {
    flex: 1;
    max-width: 110px;
    height: 40px;
    border: none;
    border-radius: 12px;
    font-size: 13px;
    font-weight: 700;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .btn:active {
    transform: scale(0.95);
  }
  .btn-primary {
    background: #0e88bd;
    color: #ffffff;
  }
  .btn-secondary {
    background: #f1f5f9;
    color: #334155;
  }
</style>
</head>
<body>
<div id="app">
  <div class="top-bar">
    <div class="title">彩环解环</div>
    <div class="diff-group" id="diffGroup">
      <button class="diff-btn active" data-diff="easy">简单</button>
      <button class="diff-btn" data-diff="medium">中等</button>
      <button class="diff-btn" data-diff="hard">困难</button>
      <button class="diff-btn" data-diff="challenge">挑战</button>
    </div>
    <button class="sound-btn" id="soundBtn" onclick="toggleSound()" title="音效开关">🔊</button>
  </div>

  <div class="info-bar">
    <span>步数 <b id="moveCount">0</b></span>
    <span>时间 <b id="timeDisplay">00:00</b></span>
    <span>最佳 <b id="bestDisplay">--</b></span>
  </div>

  <div class="challenge-bar" id="challengeBar">
    <button class="ch-btn active" data-ch="challenge_sandwich">五圈夹心环</button>
    <button class="ch-btn" data-ch="challenge_cycle">九色轮回</button>
    <button class="ch-btn" data-ch="challenge_9grid">九宫乱序</button>
  </div>

  <div class="canvas-wrap">
    <div id="modeBadge" class="mode-badge">简单模式 · 完成态展示</div>
    <canvas id="gameCanvas"></canvas>
    <div id="winOverlay" class="win-overlay">
      <div class="win-card">
        <h2>解环完成！</h2>
        <p id="winMsg">所有颜色已归位</p>
        <div class="win-record" id="winRecord"></div>
        <button class="btn btn-primary" style="max-width:140px;margin:0 auto;" onclick="startShuffleGame()">再来一局</button>
      </div>
    </div>
  </div>

  <div class="bottom-bar">
    <button class="btn btn-secondary" onclick="undoMove()">撤销</button>
    <button class="btn btn-primary" id="shuffleBtn" onclick="startShuffleGame()">打乱开始</button>
    <button class="btn btn-secondary" onclick="resetToSolved()">完成态</button>
  </div>
</div>

<script>
// ==========================================
// 9 种颜色：0 黄Y, 1 绿G, 2 青C, 3 橙O, 4 蓝B, 5 紫P, 6 红R, 7 黑K, 8 白W
// ==========================================
const COLORS = [
  { id: 0, name: '黄', type: 'normal', main: '#F5D616', light: '#FFF06A', dark: '#C6AB00', border: null },
  { id: 1, name: '绿', type: 'normal', main: '#9BD41D', light: '#C6F065', dark: '#6D9E08', border: null },
  { id: 2, name: '青', type: 'normal', main: '#15B69E', light: '#5CE0C9', dark: '#0A8572', border: null },
  { id: 3, name: '橙', type: 'normal', main: '#F26B12', light: '#FF9B54', dark: '#BD4900', border: null },
  { id: 4, name: '蓝', type: 'normal', main: '#0B70BA', light: '#4DA3E0', dark: '#064D85', border: null },
  { id: 5, name: '紫', type: 'normal', main: '#6D3EA6', light: '#9B6FD4', dark: '#4A247A', border: null },
  { id: 6, name: '红', type: 'normal', main: '#E53935', light: '#FF8A80', dark: '#9E1C1C', border: null },
  { id: 7, name: '黑', type: 'black', main: '#23262C', light: '#4B5563', dark: '#0B0D10', border: '#111827' },
  { id: 8, name: '白', type: 'white', main: '#FFFFFF', light: '#FFFFFF', dark: '#E2E8F0', border: '#94A3B8' }
];

const LETTER_TO_COLOR = {
  R: 6, O: 3, Y: 0, G: 1, C: 2, B: 4, P: 5, K: 7, W: 8
};

// 三个挑战关卡（每行按“底→顶”顺序）
const CHALLENGE_LEVELS = [
  {
    key: 'challenge_sandwich',
    name: '五圈夹心环',
    rows: [
      'R R R R R O O O O O R R R R R',
      'G G G G G Y Y Y Y Y Y Y Y Y Y',
      'C C C C C B B B B B C C C C C',
      'K K K K K P P P P P P P P P P',
      'O O O O O Y Y Y Y Y O O O O O',
      'W W W W W K K K K K K K K K K',
      'G G G G G C C C C C G G G G G',
      'R R R R R W W W W W W W W W W',
      'B B B B B P P P P P B B B B B'
    ]
  },
  {
    key: 'challenge_cycle',
    name: '九色轮回',
    rows: [
      'R O Y G C B P K W R O Y G C B',
      'O Y G C B P K W R O Y G C B P',
      'Y G C B P K W R O Y G C B P K',
      'G C B P K W R O Y G C B P K W',
      'C B P K W R O Y G C B P K W R',
      'B P K W R O Y G C B P K W R O',
      'P K W R O Y G C B P K W R O Y',
      'K W R O Y G C B P K W R O Y G',
      'W R O Y G C B P K W R O Y G C'
    ]
  },
  {
    key: 'challenge_9grid',
    name: '九宫乱序',
    rows: [
      'W O Y C G R B K P W O Y C G R',
      'R G P B K C W Y O B R G K P Y',
      'B W K R O Y P G C K G C O W B',
      'K C O W P G R B Y C W P R K O',
      'Y R G P B K O W R P C K B O G',
      'P B W O Y O C R G Y K O W B P',
      'C K R G W B Y P K O B R G C W',
      'O Y B K R P G C W R Y W P R C',
      'G P C Y C W K O B G P B Y Y K'
    ]
  }
];

const CHALLENGE_MAP = {};
CHALLENGE_LEVELS.forEach(l => { CHALLENGE_MAP[l.key] = l; });

const DIFFICULTIES = {
  easy: {
    key: 'easy',
    name: '简单',
    colorIds: [0, 1, 2, 3, 4, 5],
    capacity: 10,
    ringsPerTube: 9,
    tubeCount: 7,
    specialRules: false,
    isChallenge: false,
    desc: '简单：6色 · 7柱 · 每柱10空位（9环/柱）'
  },
  medium: {
    key: 'medium',
    name: '中等',
    colorIds: [0, 1, 2, 3, 4, 5, 7, 8],
    capacity: 10,
    ringsPerTube: 9,
    tubeCount: 9,
    specialRules: true,
    isChallenge: false,
    desc: '中等：8色(含黑白) · 9柱 · 10空位（9环/柱）'
  },
  hard: {
    key: 'hard',
    name: '困难',
    colorIds: [0, 1, 2, 3, 4, 5, 6, 7, 8],
    capacity: 15,
    ringsPerTube: 14,
    tubeCount: 10,
    specialRules: true,
    isChallenge: false,
    desc: '困难：9色(含红黑白) · 10柱 · 15空位（14环/柱）'
  },
  challenge: {
    key: 'challenge',
    name: '挑战',
    colorIds: [0, 1, 2, 3, 4, 5, 6, 7, 8],
    capacity: 15,
    ringsPerTube: 15,
    tubeCount: 10,
    specialRules: true,
    isChallenge: true,
    desc: '挑战：9色各15环 · 固定关卡'
  }
};

const PEG_COLOR = '#27B5AA';
const PEG_LIGHT = '#62D8CE';
const PEG_DARK = '#16857C';
const BASE_COLOR = '#0F88BD';
const BASE_DARK = '#0A6996';
const BASE_TOP = '#27A4D8';

const STORAGE_KEY = 'ring_sort_records_v4';

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const moveCountEl = document.getElementById('moveCount');
const timeDisplayEl = document.getElementById('timeDisplay');
const bestDisplayEl = document.getElementById('bestDisplay');
const modeBadge = document.getElementById('modeBadge');
const winOverlay = document.getElementById('winOverlay');
const winMsg = document.getElementById('winMsg');
const winRecord = document.getElementById('winRecord');
const soundBtn = document.getElementById('soundBtn');
const diffGroup = document.getElementById('diffGroup');
const challengeBar = document.getElementById('challengeBar');
const shuffleBtn = document.getElementById('shuffleBtn');

let currentDiff = DIFFICULTIES.easy;
let currentChallengeKey = 'challenge_sandwich';

let tubes = [];
let selectedTube = -1;
let historyStack = [];
let moves = 0;
let isDemoMode = true;

let animatingRings = [];
let animBatch = null;
let isAnimating = false;

let elapsedMs = 0;
let timerRunning = false;
let timerStartTimestamp = 0;
let timerInterval = null;

let records = {
  easy: null,
  medium: null,
  hard: null,
  challenge_sandwich: null,
  challenge_cycle: null,
  challenge_9grid: null
};

let W = 375, H = 600, DPR = 1;
let baseX = 0, baseY = 0, baseW = 0, baseH = 0;
let tubePositions = [];
let tubeSpacing = 0;
let ringW = 24, ringH = 28;
let rodW = 9;
let capH = 16;
let floorY = 0;

let soundEnabled = true;
let audioCtx = null;

function isFiniteNum(...nums) {
  return nums.every(n => typeof n === 'number' && Number.isFinite(n));
}
function getColor(id) {
  return COLORS[id] || COLORS[0];
}
function getColorType(id) {
  return getColor(id).type;
}
function getRecordKey() {
  return currentDiff.isChallenge ? currentChallengeKey : currentDiff.key;
}

// ==========================================
// 记录存取
// ==========================================
function loadRecords() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        records = {
          easy: parsed.easy || null,
          medium: parsed.medium || null,
          hard: parsed.hard || null,
          challenge_sandwich: parsed.challenge_sandwich || null,
          challenge_cycle: parsed.challenge_cycle || null,
          challenge_9grid: parsed.challenge_9grid || null
        };
      }
    }
  } catch (e) {}
}

function saveRecords() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch (e) {}
}

function formatTime(ms) {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function updateBestDisplay() {
  const rec = records[getRecordKey()];
  if (!rec) {
    bestDisplayEl.textContent = '--';
  } else {
    bestDisplayEl.textContent = `${rec.moves}步/${formatTime(rec.ms)}`;
  }
}

// ==========================================
// 计时器
// ==========================================
function updateTimeDisplay() {
  const current = timerRunning
    ? elapsedMs + (performance.now() - timerStartTimestamp)
    : elapsedMs;
  timeDisplayEl.textContent = formatTime(current);
}

function startTimer() {
  stopTimer(false);
  elapsedMs = 0;
  timerStartTimestamp = performance.now();
  timerRunning = true;
  updateTimeDisplay();
  timerInterval = setInterval(updateTimeDisplay, 200);
}

function stopTimer(keepElapsed = true) {
  if (timerRunning) {
    elapsedMs += performance.now() - timerStartTimestamp;
    timerRunning = false;
  }
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  if (!keepElapsed) elapsedMs = 0;
  updateTimeDisplay();
}

function resumeTimer() {
  if (!timerRunning && !isDemoMode) {
    timerStartTimestamp = performance.now();
    timerRunning = true;
    if (!timerInterval) {
      timerInterval = setInterval(updateTimeDisplay, 200);
    }
  }
}

// ==========================================
// 音效
// ==========================================
function ensureAudio() {
  try {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  } catch (e) {}
}

function toggleSound() {
  soundEnabled = !soundEnabled;
  soundBtn.textContent = soundEnabled ? '🔊' : '🔇';
  if (soundEnabled) {
    ensureAudio();
    playTone(520, 0.06, 'sine');
  }
}

function playTone(freq, duration, type = 'sine', volume = 0.09, delay = 0) {
  if (!soundEnabled) return;
  try {
    ensureAudio();
    if (!audioCtx) return;
    const start = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(volume, start + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  } catch (e) {}
}

function playSelectSound() {
  playTone(480, 0.06, 'sine', 0.09, 0);
  playTone(640, 0.07, 'sine', 0.07, 0.035);
}
function playDeselectSound() {
  playTone(350, 0.05, 'sine', 0.07);
}
function playErrorSound() {
  playTone(220, 0.09, 'triangle', 0.11, 0);
  playTone(180, 0.11, 'triangle', 0.10, 0.06);
}
function playMoveSound(colorId, count) {
  const t = getColorType(colorId);
  let base = 540;
  if (t === 'black') base = 300;
  else if (t === 'white') base = 760;
  else if (colorId === 6) base = 480;

  const playCount = Math.min(count, 6);
  for (let i = 0; i < playCount; i++) {
    playTone(base + i * 32, 0.055, 'sine', 0.09, i * 0.048);
    playTone((base + i * 32) * 1.45, 0.04, 'triangle', 0.035, i * 0.048 + 0.02);
  }
}
function playUndoSound() {
  playTone(420, 0.06, 'sine', 0.08, 0);
  playTone(330, 0.08, 'sine', 0.08, 0.05);
}
function playShuffleSound() {
  for (let i = 0; i < 6; i++) {
    playTone(340 + i * 58, 0.05, 'triangle', 0.06, i * 0.04);
  }
}
function playWinSound() {
  const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
  notes.forEach((f, i) => {
    playTone(f, 0.22, 'triangle', 0.11, i * 0.09);
    playTone(f / 2, 0.25, 'sine', 0.05, i * 0.09);
  });
}

// ==========================================
// 布局
// ==========================================
function resize() {
  const rect = canvas.parentElement.getBoundingClientRect();
  W = rect.width || window.innerWidth || 375;
  H = rect.height || window.innerHeight || 600;
  DPR = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = Math.round(W * DPR);
  canvas.height = Math.round(H * DPR);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

  computeLayout();
  render();
}

function computeLayout() {
  const tubeCount = currentDiff.tubeCount;
  const capacity = currentDiff.capacity;

  const padSide = Math.max(6, W * 0.015);
  baseW = Math.max(100, W - padSide * 2);

  baseH = Math.max(28, Math.min(44, H * 0.065));
  const bottomMargin = Math.max(6, H * 0.014);
  const topReserve = 24;

  baseX = padSide;
  baseY = H - baseH - bottomMargin;
  floorY = baseY + 4;

  const availableH = Math.max(130, floorY - topReserve - 4);
  ringH = Math.min(42, Math.max(11, availableH / (capacity + 0.7)));
  capH = Math.max(8, ringH * 0.7);

  tubeSpacing = baseW / tubeCount;
  ringW = Math.min(tubeSpacing * 0.72, ringH * 0.92, 32);
  rodW = Math.max(3.5, ringW * 0.4);

  tubePositions = [];
  for (let i = 0; i < tubeCount; i++) {
    tubePositions.push(baseX + tubeSpacing * (i + 0.5));
  }
}

// ==========================================
// 难度切换、完成态、挑战载入
// ==========================================
function setDifficulty(key) {
  if (!DIFFICULTIES[key]) return;
  currentDiff = DIFFICULTIES[key];

  diffGroup.querySelectorAll('.diff-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.diff === key);
  });

  challengeBar.style.display = currentDiff.isChallenge ? 'flex' : 'none';

  isAnimating = false;
  animatingRings = [];
  animBatch = null;
  stopTimer(false);

  shuffleBtn.textContent = currentDiff.isChallenge ? '重开挑战' : '打乱开始';

  resize();

  if (currentDiff.isChallenge) {
    loadChallengeGame(currentChallengeKey);
  } else {
    resetToSolved();
  }
  updateBestDisplay();
}

function resetToSolved() {
  stopTimer(false);
  isDemoMode = true;
  selectedTube = -1;
  historyStack = [];
  moves = 0;
  animatingRings = [];
  animBatch = null;
  isAnimating = false;
  winOverlay.classList.remove('show');
  modeBadge.classList.remove('hidden');
  modeBadge.textContent = currentDiff.desc + ' · 完成态展示';

  const colorIds = currentDiff.colorIds;
  const rpt = currentDiff.ringsPerTube;

  tubes = [];
  for (const id of colorIds) {
    tubes.push(new Array(rpt).fill(id));
  }
  tubes.push([]);

  updateStats();
  updateBestDisplay();
  updateTimeDisplay();
  render();
  playTone(600, 0.06, 'sine');
}

function selectChallenge(key) {
  if (!CHALLENGE_MAP[key]) return;
  currentChallengeKey = key;
  challengeBar.querySelectorAll('.ch-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.ch === key);
  });
  if (currentDiff.isChallenge) {
    loadChallengeGame(key);
    updateBestDisplay();
  }
}

function loadChallengeGame(key) {
  const level = CHALLENGE_MAP[key];
  if (!level) return;

  stopTimer(false);
  isDemoMode = false;
  selectedTube = -1;
  historyStack = [];
  moves = 0;
  animatingRings = [];
  animBatch = null;
  isAnimating = false;
  winOverlay.classList.remove('show');
  modeBadge.classList.remove('hidden');
  modeBadge.textContent = `挑战 · ${level.name} · 黑白单步`;

  tubes = level.rows.map(row => {
    const list = Array.isArray(row) ? row : row.split(/\s+/).filter(Boolean);
    return list.map(ch => {
      const id = LETTER_TO_COLOR[ch];
      return typeof id === 'number' ? id : 0;
    });
  });
  tubes.push([]); // 柱10为空

  updateStats();
  updateBestDisplay();
  updateTimeDisplay();
  render();
}

// ==========================================
// 打乱生成
// ==========================================
function generateShuffle() {
  const colorIds = currentDiff.colorIds;
  const rpt = currentDiff.ringsPerTube;
  const tubeCount = currentDiff.tubeCount;

  const flat = [];
  for (const id of colorIds) {
    for (let k = 0; k < rpt; k++) flat.push(id);
  }

  for (let attempt = 0; attempt < 60; attempt++) {
    for (let i = flat.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [flat[i], flat[j]] = [flat[j], flat[i]];
    }

    const emptyIdx = Math.floor(Math.random() * tubeCount);
    const state = new Array(tubeCount).fill(null).map(() => []);
    let cursor = 0;
    for (let i = 0; i < tubeCount; i++) {
      if (i === emptyIdx) continue;
      state[i] = flat.slice(cursor, cursor + rpt);
      cursor += rpt;
    }

    let solvedTubes = 0;
    for (let i = 0; i < tubeCount; i++) {
      const t = state[i];
      if (t.length === rpt) {
        let allSame = true;
        for (let k = 1; k < t.length; k++) {
          if (t[k] !== t[0]) { allSame = false; break; }
        }
        if (allSame) solvedTubes++;
      }
    }

    if (solvedTubes <= colorIds.length - 2) return state;
  }

  for (let i = flat.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [flat[i], flat[j]] = [flat[j], flat[i]];
  }
  const emptyIdx = Math.floor(Math.random() * tubeCount);
  const state = new Array(tubeCount).fill(null).map(() => []);
  let cursor = 0;
  for (let i = 0; i < tubeCount; i++) {
    if (i === emptyIdx) continue;
    state[i] = flat.slice(cursor, cursor + rpt);
    cursor += rpt;
  }
  return state;
}

function startShuffleGame() {
  ensureAudio();

  if (currentDiff.isChallenge) {
    loadChallengeGame(currentChallengeKey);
    playShuffleSound();
    return;
  }

  isDemoMode = false;
  selectedTube = -1;
  historyStack = [];
  moves = 0;
  animatingRings = [];
  animBatch = null;
  isAnimating = false;
  winOverlay.classList.remove('show');
  modeBadge.classList.remove('hidden');
  modeBadge.textContent = currentDiff.specialRules
    ? currentDiff.desc + ' · 黑白单步'
    : currentDiff.desc + ' · 批量移动';

  tubes = generateShuffle();
  updateStats();
  updateBestDisplay();
  startTimer();
  render();
  playShuffleSound();
}

// ==========================================
// 放置规则与可移动块
// ==========================================
function canPlace(fromIdx, toIdx) {
  if (fromIdx === toIdx) return false;
  const src = tubes[fromIdx];
  const dst = tubes[toIdx];
  if (!src || src.length === 0) return false;
  if (!dst || dst.length >= currentDiff.capacity) return false;

  const moveColor = src[src.length - 1];

  if (dst.length === 0) return true;

  const targetColor = dst[dst.length - 1];
  if (moveColor === targetColor) return true;

  if (!currentDiff.specialRules) return false;

  const moveType = getColorType(moveColor);
  const targetType = getColorType(targetColor);

  if (moveType === 'white') return true;
  if (moveType === 'black') return false;
  if (targetType === 'black') return true;

  return false;
}

function getTopSameColorCount(stack) {
  if (!stack || stack.length === 0) return 0;
  const topColor = stack[stack.length - 1];
  let count = 0;
  for (let k = stack.length - 1; k >= 0; k--) {
    if (stack[k] === topColor) count++;
    else break;
  }
  return count;
}

// 黑白每次只能移动 1 个；普通色可批量移动连续同色
function getMovableBlockCount(stack) {
  if (!stack || stack.length === 0) return 0;
  const topColor = stack[stack.length - 1];
  const topType = getColorType(topColor);
  if (currentDiff.specialRules && (topType === 'black' || topType === 'white')) {
    return 1;
  }
  return getTopSameColorCount(stack);
}

// ==========================================
// 触控交互
// ==========================================
canvas.addEventListener('pointerdown', (e) => {
  ensureAudio();
  if (isAnimating || tubePositions.length === 0) return;
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;

  let clicked = -1;
  for (let i = 0; i < tubePositions.length; i++) {
    const tx = tubePositions[i];
    const halfW = tubeSpacing * 0.5;
    if (x >= tx - halfW && x <= tx + halfW) {
      clicked = i;
      break;
    }
  }
  if (clicked === -1) {
    if (selectedTube !== -1) {
      selectedTube = -1;
      playDeselectSound();
      render();
    }
    return;
  }

  if (isDemoMode) {
    modeBadge.classList.remove('hidden');
    modeBadge.textContent = currentDiff.desc + ' · 点“打乱开始/重开挑战”游玩';
  }
  handleTubeTap(clicked);
});

function handleTubeTap(idx) {
  if (selectedTube === -1) {
    if (!tubes[idx] || tubes[idx].length === 0) {
      playErrorSound();
      return;
    }
    selectedTube = idx;
    playSelectSound();
    render();
    return;
  }

  if (selectedTube === idx) {
    selectedTube = -1;
    playDeselectSound();
    render();
    return;
  }

  const from = selectedTube;
  const to = idx;

  if (!canPlace(from, to)) {
    if (tubes[to] && tubes[to].length > 0) {
      selectedTube = to;
    } else {
      selectedTube = -1;
    }
    playErrorSound();
    render();
    return;
  }

  const src = tubes[from];
  const dst = tubes[to];
  const topColor = src[src.length - 1];
  const maxMove = getMovableBlockCount(src);
  const space = currentDiff.capacity - dst.length;
  const moveCount = Math.min(maxMove, space);

  if (moveCount <= 0) {
    playErrorSound();
    return;
  }

  // 挑战/首次移动开始计时
  if (!isDemoMode && !timerRunning && elapsedMs === 0) {
    resumeTimer();
  }

  historyStack.push({
    tubes: tubes.map(t => [...t]),
    moves: moves,
    isDemoMode: isDemoMode
  });

  const startStackLen = src.length;
  const startX = tubePositions[from];
  const endX = tubePositions[to];

  for (let m = 0; m < moveCount; m++) {
    const color = src.pop();
    const fromY = floorY - (startStackLen - m) * ringH;
    const dstIndex = dst.length;
    dst.push(color);
    const toY = floorY - (dstIndex + 1) * ringH;

    animatingRings.push({
      color,
      startX,
      startY: fromY - ringH * 0.5,
      endX,
      endY: toY - ringH * 0.5,
      progress: -m * 0.14,
      duration: 0.24
    });
  }

  animBatch = { from, to, moveCount };
  selectedTube = -1;
  isAnimating = true;

  // 连续移动时步数按移动环数累加
  moves += moveCount;

  updateStats();
  playMoveSound(topColor, moveCount);
  render();
}

function undoMove() {
  ensureAudio();
  if (isAnimating || historyStack.length === 0) {
    playErrorSound();
    return;
  }
  const prev = historyStack.pop();
  tubes = prev.tubes;
  moves = prev.moves;
  isDemoMode = prev.isDemoMode;
  selectedTube = -1;
  animBatch = null;
  winOverlay.classList.remove('show');
  updateStats();
  if (!isDemoMode) resumeTimer();
  else stopTimer(false);
  playUndoSound();
  render();
}

// ==========================================
// 胜利检测与记录
// ==========================================
function checkWinSilent() {
  const colorIds = currentDiff.colorIds;
  const rpt = currentDiff.ringsPerTube;
  let emptyCount = 0;
  let solvedCount = 0;

  for (let i = 0; i < tubes.length; i++) {
    const t = tubes[i];
    if (!t) continue;
    if (t.length === 0) {
      emptyCount++;
      continue;
    }
    if (t.length !== rpt) return false;
    const c = t[0];
    if (!colorIds.includes(c)) return false;
    for (let k = 1; k < t.length; k++) {
      if (t[k] !== c) return false;
    }
    solvedCount++;
  }
  return emptyCount === 1 && solvedCount === colorIds.length;
}

function checkWinAfterAnimation() {
  if (isDemoMode) return;
  if (checkWinSilent()) {
    stopTimer(true);
    const finalMs = elapsedMs;
    const recKey = getRecordKey();

    let isNewRecord = false;
    const prev = records[recKey];
    if (
      !prev ||
      moves < prev.moves ||
      (moves === prev.moves && finalMs < prev.ms)
    ) {
      records[recKey] = { moves, ms: finalMs };
      saveRecords();
      isNewRecord = true;
    }

    updateBestDisplay();

    let titleName = currentDiff.name;
    if (currentDiff.isChallenge && CHALLENGE_MAP[currentChallengeKey]) {
      titleName = `挑战·${CHALLENGE_MAP[currentChallengeKey].name}`;
    }

    modeBadge.classList.add('hidden');
    winMsg.textContent = `【${titleName}】共用 ${moves} 步 · 用时 ${formatTime(finalMs)}`;
    if (isNewRecord) {
      winRecord.textContent = `🏆 新纪录！最佳：${moves}步 / ${formatTime(finalMs)}`;
    } else {
      const rec = records[recKey];
      winRecord.textContent = `历史最佳：${rec.moves}步 / ${formatTime(rec.ms)}`;
    }
    winOverlay.classList.add('show');
    playWinSound();
  }
}

// ==========================================
// 绘制
// ==========================================
function render() {
  if (!isFiniteNum(W, H) || W <= 0 || H <= 0) return;
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, W, H);

  drawBase();
  drawTubesAndRings();
  drawAnimatingRings();

  if (isAnimating) {
    requestAnimationFrame(stepAnimation);
  }
}

function drawBase() {
  if (!isFiniteNum(baseX, baseY, baseW, baseH)) return;
  const r = 11;
  ctx.save();

  ctx.fillStyle = BASE_DARK;
  roundRect(ctx, baseX, baseY + 5, baseW, baseH, r);
  ctx.fill();

  const grad = ctx.createLinearGradient(0, baseY, 0, baseY + baseH);
  grad.addColorStop(0, BASE_TOP);
  grad.addColorStop(1, BASE_COLOR);
  ctx.fillStyle = grad;
  roundRect(ctx, baseX, baseY, baseW, baseH - 2.5, r);
  ctx.fill();

  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  roundRect(ctx, baseX + 6, baseY + 2.5, baseW - 12, 3.5, 1.8);
  ctx.fill();
  ctx.restore();
}

function drawTubesAndRings() {
  const tubeCount = currentDiff.tubeCount;
  const capacity = currentDiff.capacity;
  if (tubePositions.length < tubeCount) return;

  const fullRodHeight = capacity * ringH + capH;

  for (let i = 0; i < tubeCount; i++) {
    const cx = tubePositions[i];
    const stack = tubes[i] || [];
    const isSelected = selectedTube === i;
    const isEmpty = stack.length === 0;
    if (!isFiniteNum(cx)) continue;

    if (isSelected && !isEmpty) {
      const blockCount = getMovableBlockCount(stack);
      const topY = floorY - stack.length * ringH;
      const blockH = blockCount * ringH;
      ctx.save();
      ctx.fillStyle = 'rgba(14, 136, 189, 0.16)';
      roundRect(ctx, cx - ringW * 0.72, topY - 6, ringW * 1.44, blockH + 10, 7);
      ctx.fill();
      ctx.strokeStyle = 'rgba(14, 136, 189, 0.45)';
      ctx.lineWidth = 1.5;
      roundRect(ctx, cx - ringW * 0.72, topY - 6, ringW * 1.44, blockH + 10, 7);
      ctx.stroke();
      ctx.restore();
    }

    ctx.fillStyle = PEG_DARK;
    roundRect(ctx, cx - rodW * 0.9, floorY - 4, rodW * 1.8, 7, 2.5);
    ctx.fill();

    const rodTopY = floorY - fullRodHeight;
    drawFullTealRod(cx, floorY + 2, isEmpty ? rodW * 1.1 : rodW, fullRodHeight);

    let drawCount = stack.length;
    if (isAnimating && animBatch && i === animBatch.to) {
      drawCount = Math.max(0, stack.length - animBatch.moveCount);
    }

    for (let k = 0; k < drawCount; k++) {
      const colorIdx = stack[k];
      const y = floorY - (k + 1) * ringH;
      const lifted = (k === stack.length - 1 && isSelected) ? -4 : 0;
      drawRing(cx, y + lifted, ringW, ringH, getColor(colorIdx), colorIdx);
    }

    drawTopCapDetail(cx, rodTopY, isEmpty ? rodW * 1.1 : rodW);
  }
}

function drawFullTealRod(cx, bottomY, width, height) {
  if (!isFiniteNum(cx, bottomY, width, height) || height <= 0) return;
  const x = cx - width / 2;
  const y = bottomY - height;

  ctx.save();
  ctx.fillStyle = PEG_COLOR;
  roundRect(ctx, x, y, width, height, width * 0.45);
  ctx.fill();

  ctx.fillStyle = PEG_LIGHT;
  ctx.globalAlpha = 0.68;
  roundRect(ctx, x + width * 0.14, y + 2, width * 0.24, Math.max(1, height - 4), width * 0.12);
  ctx.fill();

  ctx.fillStyle = PEG_DARK;
  ctx.globalAlpha = 0.36;
  roundRect(ctx, x + width * 0.64, y + 2, width * 0.22, Math.max(1, height - 4), width * 0.11);
  ctx.fill();
  ctx.globalAlpha = 1;

  ctx.fillStyle = PEG_LIGHT;
  ctx.beginPath();
  ctx.ellipse(cx, y + width * 0.24, width * 0.45, width * 0.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawTopCapDetail(cx, rodTopY, width) {
  if (!isFiniteNum(cx, rodTopY, width)) return;
  const collarW = width * 1.45;
  const collarH = Math.max(4, capH * 0.34);
  const collarY = rodTopY + capH * 0.62;

  ctx.save();
  ctx.fillStyle = PEG_DARK;
  roundRect(ctx, cx - collarW / 2, collarY + 1, collarW, collarH, 2.5);
  ctx.fill();

  ctx.fillStyle = PEG_COLOR;
  roundRect(ctx, cx - collarW / 2, collarY, collarW, collarH - 1, 2.5);
  ctx.fill();

  ctx.fillStyle = PEG_LIGHT;
  ctx.beginPath();
  ctx.ellipse(cx, rodTopY + width * 0.22, width * 0.42, width * 0.17, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawRing(cx, topY, w, h, col, colorIdx) {
  const x = cx - w / 2;
  if (!isFiniteNum(x, topY, w, h)) return;
  const r = Math.min(4, h * 0.22);
  const isWhite = col.type === 'white';
  const isBlack = col.type === 'black';

  ctx.save();
  ctx.fillStyle = col.main;
  roundRect(ctx, x, topY, w, h - 1, r);
  ctx.fill();

  ctx.fillStyle = col.light;
  ctx.globalAlpha = isWhite ? 0.9 : 0.48;
  roundRect(ctx, x + 1.6, topY + 1.5, w * 0.22, Math.max(1, h - 3.5), 2);
  ctx.fill();

  ctx.fillStyle = col.dark;
  ctx.globalAlpha = isWhite ? 0.85 : 0.30;
  roundRect(ctx, x + w * 0.72, topY + 1, w * 0.25, Math.max(1, h - 2.5), 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  ctx.strokeStyle = isWhite ? 'rgba(100,116,139,0.45)' : 'rgba(0,0,0,0.18)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x + 1.5, topY + h - 0.8);
  ctx.lineTo(x + w - 1.5, topY + h - 0.8);
  ctx.stroke();

  ctx.strokeStyle = isBlack ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.45)';
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(x + 2, topY + 0.8);
  ctx.lineTo(x + w - 2, topY + 0.8);
  ctx.stroke();

  if (col.border) {
    ctx.strokeStyle = col.border;
    ctx.lineWidth = isWhite ? 1.2 : 0.9;
    roundRect(ctx, x + 0.4, topY + 0.4, w - 0.8, h - 1.6, r);
    ctx.stroke();
  }

  ctx.fillStyle = isWhite ? 'rgba(148,163,184,0.18)' : 'rgba(39,181,170,0.15)';
  roundRect(ctx, cx - w * 0.07, topY + 1.8, w * 0.14, Math.max(1, h - 3.5), 1.2);
  ctx.fill();

  ctx.restore();
}

let lastFrameTime = 0;
function stepAnimation(timestamp) {
  if (!lastFrameTime) lastFrameTime = timestamp;
  const dt = Math.min((timestamp - lastFrameTime) / 1000, 0.05);
  lastFrameTime = timestamp;

  let allDone = true;
  for (const ring of animatingRings) {
    ring.progress += dt / ring.duration;
    if (ring.progress < 1) allDone = false;
  }

  render();
  if (allDone || animatingRings.length === 0) {
    animatingRings = [];
    animBatch = null;
    isAnimating = false;
    lastFrameTime = 0;
    render();
    checkWinAfterAnimation();
  }
}

function drawAnimatingRings() {
  for (const ring of animatingRings) {
    if (ring.progress < 0) continue;
    const p = Math.min(1, Math.max(0, ring.progress));
    const ease = 1 - Math.pow(1 - p, 3);
    const arcLift = Math.sin(p * Math.PI) * 30;
    const x = ring.startX + (ring.endX - ring.startX) * ease;
    const y = ring.startY + (ring.endY - ring.startY) * ease - arcLift;
    drawRing(x, y, ringW, ringH, getColor(ring.color), ring.color);
  }
}

function updateStats() {
  if (moveCountEl) moveCountEl.textContent = moves;
}

function roundRect(ctx, x, y, w, h, r) {
  if (!isFiniteNum(x, y, w, h, r)) return;
  if (h < 0) h = 1;
  if (w < 0) w = 1;
  r = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// 难度按钮事件
diffGroup.addEventListener('click', (e) => {
  const btn = e.target.closest('.diff-btn');
  if (!btn) return;
  ensureAudio();
  setDifficulty(btn.dataset.diff);
});

// 挑战关卡选择事件
challengeBar.addEventListener('click', (e) => {
  const btn = e.target.closest('.ch-btn');
  if (!btn) return;
  ensureAudio();
  selectChallenge(btn.dataset.ch);
  playShuffleSound();
});

window.addEventListener('resize', resize);
window.addEventListener('orientationchange', () => setTimeout(resize, 120));

// 启动
loadRecords();
resize();
setDifficulty('easy');
</script>
</body>
</html>