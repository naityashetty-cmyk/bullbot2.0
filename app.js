// ============================================================
//   BULLBOT WEBSITE — Full App Logic
//   Login, Signup, Dashboard, Signals, Watchlist, Charts
// ============================================================

// ── DEMO DATA (used when no bullbot_signals.json available) ──
const DEMO_DATA = {
  generated_at: new Date().toISOString(),
  total_scanned: 487,
  markets: {
    India: {
      buy: [
        {symbol:"RELIANCE",price:2891,signal:"BUY",ml_score:84.2,rsi:48.3,adx:32.1,momentum:8.4,confidence:"HIGH",target:3411,stop:2720,risk_reward:2.8,vol_spike:true,above_ema50:true},
        {symbol:"TCS",price:3412,signal:"BUY",ml_score:81.5,rsi:52.1,adx:28.4,momentum:5.2,confidence:"HIGH",target:4026,stop:3210,risk_reward:3.0,vol_spike:false,above_ema50:true},
        {symbol:"HDFCBANK",price:1642,signal:"BUY",ml_score:79.8,rsi:44.7,adx:26.8,momentum:6.8,confidence:"HIGH",target:1937,stop:1548,risk_reward:3.1,vol_spike:true,above_ema50:true},
        {symbol:"INFY",price:1478,signal:"BUY",ml_score:77.3,rsi:50.2,adx:24.5,momentum:4.1,confidence:"HIGH",target:1744,stop:1392,risk_reward:3.1,vol_spike:false,above_ema50:true},
        {symbol:"ICICIBANK",price:1124,signal:"BUY",ml_score:75.9,rsi:46.8,adx:29.3,momentum:7.2,confidence:"HIGH",target:1326,stop:1058,risk_reward:3.1,vol_spike:true,above_ema50:true},
        {symbol:"BHARTIARTL",price:1587,signal:"BUY",ml_score:74.1,rsi:53.4,adx:31.2,momentum:9.1,confidence:"HIGH",target:1872,stop:1492,risk_reward:3.0,vol_spike:false,above_ema50:true},
        {symbol:"TITAN",price:3241,signal:"BUY",ml_score:72.8,rsi:49.1,adx:22.7,momentum:3.8,confidence:"MEDIUM",target:3824,stop:3054,risk_reward:3.1,vol_spike:false,above_ema50:true},
        {symbol:"BAJFINANCE",price:7124,signal:"BUY",ml_score:71.4,rsi:47.3,adx:25.1,momentum:5.9,confidence:"MEDIUM",target:8406,stop:6710,risk_reward:3.1,vol_spike:true,above_ema50:true},
      ],
      watch: [
        {symbol:"WIPRO",price:461,signal:"WATCH",ml_score:64.2,rsi:58.4,adx:18.3,momentum:2.1,confidence:"MEDIUM",target:544,stop:434,risk_reward:3.1},
        {symbol:"SBIN",price:782,signal:"WATCH",ml_score:62.8,rsi:55.7,adx:20.1,momentum:3.4,confidence:"MEDIUM",target:922,stop:736,risk_reward:3.0},
        {symbol:"MARUTI",price:11240,signal:"WATCH",ml_score:61.3,rsi:57.2,adx:19.4,momentum:1.8,confidence:"MEDIUM",target:13263,stop:10581,risk_reward:3.0},
      ],
      avoid: [
        {symbol:"PAYTM",price:312,signal:"AVOID",ml_score:21.4,rsi:72.8,adx:15.2,momentum:-8.4,confidence:"LOW"},
        {symbol:"ZOMATO",price:198,signal:"AVOID",ml_score:24.1,rsi:68.3,adx:12.8,momentum:-5.2,confidence:"LOW"},
        {symbol:"NYKAA",price:142,signal:"AVOID",ml_score:22.8,rsi:71.4,adx:14.1,momentum:-7.1,confidence:"LOW"},
      ]
    },
    US: {
      buy: [
        {symbol:"NVDA",price:875.40,signal:"BUY",ml_score:89.1,rsi:51.2,adx:38.4,momentum:12.4,confidence:"VERY HIGH",target:1033,stop:823,risk_reward:3.2,vol_spike:true,above_ema50:true},
        {symbol:"META",price:502.10,signal:"BUY",ml_score:84.3,rsi:48.7,adx:34.2,momentum:8.7,confidence:"HIGH",target:592,stop:472,risk_reward:3.0,vol_spike:false,above_ema50:true},
        {symbol:"AMD",price:245.04,signal:"BUY",ml_score:81.7,rsi:46.3,adx:29.8,momentum:9.2,confidence:"HIGH",target:289,stop:230,risk_reward:2.9,vol_spike:true,above_ema50:true},
        {symbol:"AMZN",price:238.38,signal:"BUY",ml_score:79.2,rsi:52.4,adx:27.6,momentum:6.8,confidence:"HIGH",target:281,stop:224,risk_reward:3.1,vol_spike:false,above_ema50:true},
        {symbol:"MSFT",price:415.80,signal:"BUY",ml_score:76.8,rsi:54.1,adx:25.3,momentum:5.4,confidence:"HIGH",target:490,stop:391,risk_reward:3.1,vol_spike:false,above_ema50:true},
        {symbol:"GOOGL",price:172.84,signal:"BUY",ml_score:74.5,rsi:49.8,adx:23.7,momentum:4.2,confidence:"HIGH",target:204,stop:162,risk_reward:3.1,vol_spike:false,above_ema50:true},
      ],
      watch: [
        {symbol:"AAPL",price:188.20,signal:"WATCH",ml_score:63.4,rsi:58.2,adx:19.8,momentum:2.4,confidence:"MEDIUM",target:222,stop:177,risk_reward:3.1},
        {symbol:"TSLA",price:172.10,signal:"WATCH",ml_score:58.7,rsi:61.4,adx:17.2,momentum:-1.2,confidence:"MEDIUM",target:203,stop:162,risk_reward:3.1},
      ],
      avoid: [
        {symbol:"INTC",price:30.45,signal:"AVOID",ml_score:19.2,rsi:74.8,adx:12.4,momentum:-12.8,confidence:"LOW"},
        {symbol:"SNAP",price:9.82,signal:"AVOID",ml_score:22.4,rsi:71.2,adx:14.8,momentum:-9.4,confidence:"LOW"},
      ]
    },
    Crypto: {
      buy: [
        {symbol:"BTC",price:84210,signal:"BUY",ml_score:82.4,rsi:49.8,adx:35.6,momentum:11.2,confidence:"HIGH",target:99368,stop:79268,risk_reward:3.1,vol_spike:true,above_ema50:true},
        {symbol:"ETH",price:3180,signal:"BUY",ml_score:78.6,rsi:47.3,adx:31.4,momentum:8.4,confidence:"HIGH",target:3752,stop:2994,risk_reward:3.1,vol_spike:false,above_ema50:true},
        {symbol:"SOL",price:142.80,signal:"BUY",ml_score:74.2,rsi:52.1,adx:28.7,momentum:9.8,confidence:"HIGH",target:168,stop:134,risk_reward:3.1,vol_spike:true,above_ema50:true},
        {symbol:"BNB",price:412.30,signal:"BUY",ml_score:72.8,rsi:50.4,adx:26.3,momentum:7.2,confidence:"MEDIUM",target:486,stop:388,risk_reward:3.1,vol_spike:false,above_ema50:true},
      ],
      watch: [
        {symbol:"ADA",price:0.484,signal:"WATCH",ml_score:61.2,rsi:57.8,adx:18.4,momentum:3.4,confidence:"MEDIUM",target:0.571,stop:0.455,risk_reward:3.0},
        {symbol:"DOT",price:8.42,signal:"WATCH",ml_score:59.8,rsi:55.4,adx:16.8,momentum:2.8,confidence:"MEDIUM",target:9.94,stop:7.93,risk_reward:3.0},
      ],
      avoid: [
        {symbol:"DOGE",price:0.142,signal:"AVOID",ml_score:23.4,rsi:73.2,adx:11.8,momentum:-8.4,confidence:"LOW"},
        {symbol:"SHIB",price:0.0000124,signal:"AVOID",ml_score:18.7,rsi:76.4,adx:9.2,momentum:-14.2,confidence:"LOW"},
      ]
    }
  }
};

// ── TICKER DATA ──────────────────────────────────────────────
const TICKER_ITEMS = [
  {s:"NVDA",p:"$875.40",c:"+3.2%",up:true},
  {s:"RELIANCE",p:"₹2,891",c:"+0.8%",up:true},
  {s:"BTC",p:"$84,210",c:"+2.4%",up:true},
  {s:"META",p:"$502.10",c:"+1.2%",up:true},
  {s:"TCS",p:"₹3,412",c:"+0.4%",up:true},
  {s:"ETH",p:"$3,180",c:"+3.1%",up:true},
  {s:"AMD",p:"$245.04",c:"+2.8%",up:true},
  {s:"AAPL",p:"$188.20",c:"-0.3%",up:false},
  {s:"MSFT",p:"$415.80",c:"+0.9%",up:true},
  {s:"INFY",p:"₹1,478",c:"+1.1%",up:true},
  {s:"HDFCBANK",p:"₹1,642",c:"+0.7%",up:true},
  {s:"INTC",p:"$30.45",c:"-1.8%",up:false},
  {s:"SOL",p:"$142.80",c:"+4.2%",up:true},
  {s:"TSLA",p:"$172.10",c:"-0.9%",up:false},
  {s:"BAJFINANCE",p:"₹7,124",c:"+1.4%",up:true},
  {s:"BNB",p:"$412.30",c:"+1.8%",up:true},
];

// ── STATE ────────────────────────────────────────────────────
let currentUser = null;
let signalData  = null;
let watchlist   = JSON.parse(localStorage.getItem('bullbot_watchlist') || '[]');
let allSignals  = {india:[], us:[], crypto:[]};

// ── AUTH ─────────────────────────────────────────────────────
function handleLogin() {
  const email = document.getElementById('login-email').value.trim();
  const pass  = document.getElementById('login-pass').value.trim();
  const err   = document.getElementById('login-error');

  if (!email || !pass) { err.textContent = 'Please fill in all fields'; return; }

  const users = JSON.parse(localStorage.getItem('bullbot_users') || '{}');

  if (!users[email]) { err.textContent = 'Account not found. Please sign up.'; return; }
  if (users[email].password !== pass) { err.textContent = 'Incorrect password.'; return; }

  currentUser = users[email];
  localStorage.setItem('bullbot_session', JSON.stringify(currentUser));
  launchDashboard();
}

function demoLogin() {
  currentUser = {name: 'Demo Trader', email: 'demo@bullbot.ai'};
  localStorage.setItem('bullbot_session', JSON.stringify(currentUser));
  launchDashboard();
}

function handleSignup() {
  const name  = document.getElementById('signup-name').value.trim();
  const email = document.getElementById('signup-email').value.trim();
  const pass  = document.getElementById('signup-pass').value.trim();
  const err   = document.getElementById('signup-error');

  if (!name || !email || !pass) { err.textContent = 'Please fill in all fields'; return; }
  if (pass.length < 6) { err.textContent = 'Password must be at least 6 characters'; return; }
  if (!email.includes('@')) { err.textContent = 'Please enter a valid email'; return; }

  const users = JSON.parse(localStorage.getItem('bullbot_users') || '{}');
  if (users[email]) { err.textContent = 'Account already exists. Please log in.'; return; }

  users[email] = {name, email, password: pass, joined: new Date().toISOString()};
  localStorage.setItem('bullbot_users', JSON.stringify(users));

  currentUser = {name, email};
  localStorage.setItem('bullbot_session', JSON.stringify(currentUser));
  launchDashboard();
}

function handleLogout() {
  localStorage.removeItem('bullbot_session');
  currentUser = null;
  showPage('login-page');
}

function checkSession() {
  const session = localStorage.getItem('bullbot_session');
  if (session) {
    currentUser = JSON.parse(session);
    launchDashboard();
  }
}

// ── NAVIGATION ───────────────────────────────────────────────
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function switchTab(name, btn) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('tab-'+name).classList.add('active');
  btn.classList.add('active');
}

// ── DASHBOARD LAUNCH ─────────────────────────────────────────
function launchDashboard() {
  showPage('dashboard-page');
  document.getElementById('user-name-display').textContent =
    (currentUser.name || 'TRADER').toUpperCase().split(' ')[0];
  buildTicker();
  loadSignals();
}

// ── TICKER ───────────────────────────────────────────────────
function buildTicker() {
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS];
  document.getElementById('ticker-track').innerHTML = doubled.map(t =>
    `<span class="tick">
      <span class="tick-sym">${t.s}</span>
      <span class="${t.up ? 'tick-up' : 'tick-down'}">${t.p} ${t.c}</span>
    </span>`
  ).join('');
}

// ── LOAD SIGNALS ─────────────────────────────────────────────
async function loadSignals() {
  try {
    const r = await fetch('bullbot_signals.json');
    if (r.ok) {
      signalData = await r.json();
    } else {
      signalData = DEMO_DATA;
    }
  } catch {
    signalData = DEMO_DATA;
  }
  processAndRender();
}

// ── PROCESS DATA ─────────────────────────────────────────────
function processAndRender() {
  const d = signalData;

  // Collect all signals per market
  allSignals.india  = [...(d.markets.India?.buy||[]), ...(d.markets.India?.watch||[]), ...(d.markets.India?.avoid||[])];
  allSignals.us     = [...(d.markets.US?.buy||[]), ...(d.markets.US?.watch||[]), ...(d.markets.US?.avoid||[])];
  allSignals.crypto = [...(d.markets.Crypto?.buy||[]), ...(d.markets.Crypto?.watch||[]), ...(d.markets.Crypto?.avoid||[])];

  // Stats
  const totalBuys = (d.markets.India?.buy?.length||0) + (d.markets.US?.buy?.length||0) + (d.markets.Crypto?.buy?.length||0);
  const totalWatch= (d.markets.India?.watch?.length||0) + (d.markets.US?.watch?.length||0) + (d.markets.Crypto?.watch?.length||0);

  document.getElementById('s-total').textContent = d.total_scanned || 0;
  document.getElementById('s-buys').textContent  = totalBuys;
  document.getElementById('s-watch').textContent = totalWatch;
  document.getElementById('s-time').textContent  = new Date(d.generated_at).toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'});

  // Overview
  renderOverviewBuys();
  renderOverviewAvoids();
  renderScoreChart();
  renderBreakdown();

  // Market tabs
  renderMarketTab('india', allSignals.india, 'india-signals', '₹');
  renderMarketTab('us',    allSignals.us,    'us-signals',    '$');
  renderMarketTab('crypto',allSignals.crypto,'crypto-signals','$');

  // Watchlist
  renderWatchlist();
}

// ── OVERVIEW BUYS ────────────────────────────────────────────
function renderOverviewBuys() {
  const allBuys = [
    ...(signalData.markets.India?.buy||[]).map(s=>({...s,mkt:'IN',cur:'₹'})),
    ...(signalData.markets.US?.buy||[]).map(s=>({...s,mkt:'US',cur:'$'})),
    ...(signalData.markets.Crypto?.buy||[]).map(s=>({...s,mkt:'BTC',cur:'$'})),
  ].sort((a,b)=>b.ml_score-a.ml_score).slice(0,8);

  document.getElementById('overview-buys').innerHTML = allBuys.map(s =>
    signalRowHTML(s, s.cur)
  ).join('');
}

function renderOverviewAvoids() {
  const allAvoids = [
    ...(signalData.markets.India?.avoid||[]).map(s=>({...s,mkt:'IN',cur:'₹'})),
    ...(signalData.markets.US?.avoid||[]).map(s=>({...s,mkt:'US',cur:'$'})),
    ...(signalData.markets.Crypto?.avoid||[]).map(s=>({...s,mkt:'BTC',cur:'$'})),
  ].sort((a,b)=>a.ml_score-b.ml_score).slice(0,8);

  document.getElementById('overview-avoids').innerHTML = allAvoids.map(s =>
    signalRowHTML(s, s.cur)
  ).join('');
}

// ── SIGNAL ROW HTML ──────────────────────────────────────────
function signalRowHTML(s, cur='') {
  const starred = watchlist.includes(s.symbol);
  const mlColor = s.ml_score >= 75 ? 'var(--green)' :
                  s.ml_score >= 55 ? 'var(--amber)' : 'var(--red)';
  const momColor = s.momentum > 0 ? 'var(--green)' : 'var(--red)';
  const momSign  = s.momentum > 0 ? '+' : '';

  return `<div class="signal-row">
    <span class="sig-type ${s.signal}">${s.signal}</span>
    <span class="sig-sym">${s.symbol}</span>
    <span class="sig-price">${cur}${Number(s.price).toLocaleString()}</span>
    <span class="sig-ml" style="color:${mlColor}">${s.ml_score?.toFixed(1)}%</span>
    <span class="sig-rsi" style="color:var(--text3)">RSI ${s.rsi?.toFixed(1)}</span>
    <span class="sig-mom" style="color:${momColor}">${momSign}${s.momentum?.toFixed(1)}%</span>
    <span class="sig-conf">${s.confidence||''}</span>
    <span class="sig-star ${starred?'starred':''}" onclick="toggleWatchlist('${s.symbol}',this)">★</span>
  </div>`;
}

// ── SCORE CHART ──────────────────────────────────────────────
let scoreChartInst = null;
function renderScoreChart() {
  const allBuys = [
    ...(signalData.markets.India?.buy||[]).slice(0,4),
    ...(signalData.markets.US?.buy||[]).slice(0,3),
    ...(signalData.markets.Crypto?.buy||[]).slice(0,3),
  ].sort((a,b)=>b.ml_score-a.ml_score).slice(0,10);

  const labels = allBuys.map(s=>s.symbol);
  const scores = allBuys.map(s=>Math.round(s.ml_score));
  const colors = scores.map(s => s>=80 ? '#00d4aa' : s>=70 ? '#4d9fff' : '#f5a623');

  if (scoreChartInst) scoreChartInst.destroy();
  scoreChartInst = new Chart(document.getElementById('scoreChart'), {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: 'ML Score %',
        data: scores,
        backgroundColor: colors,
        borderRadius: 4,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { ticks:{color:'#4a6080',font:{size:11}}, grid:{color:'#1e2d4a'} },
        y: { ticks:{color:'#4a6080',font:{size:11},callback:v=>v+'%'}, grid:{color:'#1e2d4a'}, min:0, max:100 }
      }
    }
  });
}

// ── MARKET BREAKDOWN ─────────────────────────────────────────
function renderBreakdown() {
  const mkts = [
    {name:'India NSE', buys: signalData.markets.India?.buy?.length||0, total: (signalData.markets.India?.buy?.length||0)+(signalData.markets.India?.watch?.length||0)+(signalData.markets.India?.avoid?.length||0)},
    {name:'US Stocks', buys: signalData.markets.US?.buy?.length||0,    total: (signalData.markets.US?.buy?.length||0)+(signalData.markets.US?.watch?.length||0)+(signalData.markets.US?.avoid?.length||0)},
    {name:'Crypto',    buys: signalData.markets.Crypto?.buy?.length||0, total: (signalData.markets.Crypto?.buy?.length||0)+(signalData.markets.Crypto?.watch?.length||0)+(signalData.markets.Crypto?.avoid?.length||0)},
  ];
  const maxBuys = Math.max(...mkts.map(m=>m.buys), 1);

  document.getElementById('market-breakdown').innerHTML = mkts.map(m => `
    <div class="breakdown-row">
      <div class="breakdown-mkt">${m.name}</div>
      <div class="breakdown-bar-wrap">
        <div class="breakdown-bar" style="width:${Math.round(m.buys/maxBuys*100)}%"></div>
      </div>
      <div class="breakdown-nums">${m.buys} BUY / ${m.total} total</div>
    </div>
  `).join('');
}

// ── MARKET TABS ──────────────────────────────────────────────
function renderMarketTab(market, signals, containerId, cur) {
  if (!signals.length) {
    document.getElementById(containerId).innerHTML =
      '<div style="padding:20px;color:var(--text3);text-align:center;font-size:13px">No signals yet — run your bot first!</div>';
    return;
  }
  document.getElementById(containerId).innerHTML =
    signals.map(s => signalRowHTML(s, cur)).join('');
}

// ── FILTER ───────────────────────────────────────────────────
function filterSignals(market, type, btn) {
  btn.closest('.filter-row').querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');

  const map = {india:'india-signals', us:'us-signals', crypto:'crypto-signals'};
  const cur = {india:'₹', us:'$', crypto:'$'};
  const signals = allSignals[market];
  const filtered = type === 'ALL' ? signals : signals.filter(s=>s.signal===type);

  document.getElementById(map[market]).innerHTML =
    filtered.length
      ? filtered.map(s=>signalRowHTML(s, cur[market])).join('')
      : `<div style="padding:20px;color:var(--text3);text-align:center;font-size:13px">No ${type} signals found</div>`;
}

// ── WATCHLIST ────────────────────────────────────────────────
function toggleWatchlist(symbol, el) {
  const idx = watchlist.indexOf(symbol);
  if (idx > -1) {
    watchlist.splice(idx, 1);
    el.classList.remove('starred');
  } else {
    watchlist.push(symbol);
    el.classList.add('starred');
  }
  localStorage.setItem('bullbot_watchlist', JSON.stringify(watchlist));
  renderWatchlist();

  // Update all stars for this symbol
  document.querySelectorAll('.sig-star').forEach(star => {
    if (star.getAttribute('onclick')?.includes(`'${symbol}'`)) {
      star.classList.toggle('starred', watchlist.includes(symbol));
    }
  });
}

function renderWatchlist() {
  const empty = document.getElementById('watchlist-empty');
  const container = document.getElementById('watchlist-signals');

  if (!watchlist.length) {
    empty.style.display = 'block';
    container.innerHTML = '';
    return;
  }
  empty.style.display = 'none';

  const allS = [...allSignals.india, ...allSignals.us, ...allSignals.crypto];
  const wlSignals = watchlist.map(sym =>
    allS.find(s => s.symbol === sym)
  ).filter(Boolean);

  const curMap = s => {
    if (signalData.markets.India?.buy?.find(x=>x.symbol===s.symbol) ||
        signalData.markets.India?.watch?.find(x=>x.symbol===s.symbol) ||
        signalData.markets.India?.avoid?.find(x=>x.symbol===s.symbol)) return '₹';
    return '$';
  };

  container.innerHTML = wlSignals.length
    ? wlSignals.map(s => signalRowHTML(s, curMap(s))).join('')
    : '<div style="padding:20px;color:var(--text3);text-align:center;font-size:13px">Watchlisted stocks not in today\'s scan</div>';
}

// ── INIT ─────────────────────────────────────────────────────
checkSession();
