// --- Elements ---
const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');
const audio = document.getElementById('forest-audio');
const themeBtn = document.getElementById('theme-toggle');
const clockEl = document.getElementById('clock');
const calDayEl = document.getElementById('cal-day');
const calMYEl = document.getElementById('cal-month-year');
const calIcon = document.getElementById('calendar-icon');
const calModal = document.getElementById('calendar-modal');

// --- Stars Animation ---
let stars = [];
function initStars() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    stars = [];
    for(let i=0; i<150; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 1.5,
            opacity: Math.random(),
            speed: 0.01 + Math.random() * 0.02
        });
    }
}

function drawStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "white";
    stars.forEach(s => {
        ctx.globalAlpha = Math.abs(Math.sin(s.opacity));
        ctx.beginPath(); ctx.arc(s.x, s.y, s.size, 0, Math.PI*2); ctx.fill();
        s.opacity += s.speed;
    });
    requestAnimationFrame(drawStars);
}

// --- IST Clock & Calendar ---
function updateTime() {
    const now = new Date();
    const options = { timeZone: 'Asia/Kolkata' };
    
    // 12-hour Clock
    clockEl.innerText = now.toLocaleTimeString('en-IN', { ...options, hour12: true });
    
    // Date Display
    calDayEl.innerText = now.toLocaleDateString('en-IN', { ...options, day: 'numeric' });
    calMYEl.innerText = now.toLocaleDateString('en-IN', { ...options, month: 'short', year: 'numeric' });
}

function buildCalendar() {
    const now = new Date();
    const month = now.getMonth();
    const year = now.getFullYear();
    
    document.getElementById('calendar-header').innerText = now.toLocaleString('en-IN', { month: 'long', year: 'numeric' });
    
    const grid = document.getElementById('calendar-grid');
    grid.innerHTML = '';
    ['S','M','T','W','T','F','S'].forEach(d => grid.innerHTML += `<div class="cal-cell" style="font-weight:bold">${d}</div>`);
    
    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    for(let i=0; i<firstDay; i++) grid.innerHTML += `<div></div>`;
    for(let d=1; d<=totalDays; d++) {
        const isToday = d === now.getDate() ? 'today' : '';
        grid.innerHTML += `<div class="cal-cell ${isToday}">${d}</div>`;
    }
}

// --- Theme & Modal Logic ---
themeBtn.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const newTheme = isDark ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    newTheme === 'light' ? audio.play() : audio.pause();
});

calIcon.addEventListener('click', (e) => {
    e.stopPropagation();
    calModal.classList.toggle('hidden');
    buildCalendar();
});

document.addEventListener('click', (e) => { if(!calModal.contains(e.target)) calModal.classList.add('hidden'); });

// --- Tic-Tac-Toe Game ---
let player = "X", state = ["","","","","","","","",""], active = true;
const win = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

document.getElementById('board').addEventListener('click', (e) => {
    const idx = e.target.dataset.index;
    if(!idx || state[idx] || !active) return;
    
    state[idx] = player;
    e.target.innerText = player;
    
    if(win.some(p => p.every(i => state[i] === player))) {
        document.getElementById('status').innerText = `${player} Wins!`;
        active = false;
    } else if(!state.includes("")) {
        document.getElementById('status').innerText = "Draw!";
        active = false;
    } else {
        player = player === "X" ? "O" : "X";
        document.getElementById('status').innerText = `Player ${player}'s Turn`;
    }
});

document.getElementById('reset').addEventListener('click', () => {
    state = ["","","","","","","","",""]; active = true; player = "X";
    document.getElementById('status').innerText = "Player X's Turn";
    document.querySelectorAll('.cell').forEach(c => c.innerText = "");
});

// --- Start ---
initStars(); drawStars();
setInterval(updateTime, 1000); updateTime();
window.addEventListener('resize', initStars);