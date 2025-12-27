const cursor = document.getElementById('cursor-heart');

// Custom Cursor Follow & Sparkle
document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    
    // Create Sparkle
    const sparkle = document.createElement('div');
    sparkle.className = 'trail-sparkle';
    sparkle.style.left = e.pageX + 'px';
    sparkle.style.top = e.pageY + 'px';
    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 800);
});

// Starfield Background
const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');
let stars = [];

function initStars() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    // density based on area
    const count = Math.max(80, Math.floor((canvas.width * canvas.height) / 8000));
    stars = Array.from({length: count}, () => ({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, size: Math.random() * 1.8 + 0.6, speed: Math.random() * 0.6 + 0.2 }));
}

function animateStars() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle = "#FFF600";
    stars.forEach(s => {
        ctx.beginPath(); ctx.arc(s.x, s.y, s.size, 0, Math.PI*2); ctx.fill();
        s.y = (s.y + s.speed) % canvas.height;
    });
    requestAnimationFrame(animateStars);
}

initStars();
animateStars();

// Re-init stars on resize for responsive canvas
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { initStars(); }, 150);
});

// Attempt autoplay on page load (muted first to comply with browser policies) and provide an explicit unmute button if blocked.
document.addEventListener('DOMContentLoaded', () => {
    const bg = document.getElementById('bgMusic');
    const unmuteBtn = document.getElementById('unmuteBtn');

    // Try to play muted first (browsers often allow muted autoplay)
    bg.muted = true;
    bg.volume = 0.7;
    bg.play().then(() => {
        console.log('bgMusic autoplayed (muted)');
        // Try to unmute (may still be blocked until the user interacts)
        setTimeout(() => {
            bg.muted = false;
            console.log('attempted to unmute');
        }, 150);
    }).catch((err) => {
        console.warn('Autoplay blocked:', err);
        if (unmuteBtn) { unmuteBtn.style.display = 'block'; unmuteBtn.classList.add('show'); }
    });

    if (unmuteBtn) {
        unmuteBtn.addEventListener('click', () => {
            bg.muted = false;
            bg.play().then(() => {
                unmuteBtn.style.display = 'none';
                unmuteBtn.classList.remove('show');
                console.log('bgMusic playing after user interaction');
            }).catch(err => {
                alert('Audio failed to play: ' + (err && err.message ? err.message : err));
            });
        });
    }
});

// Navigation Logic
function startExperience() {
    const bg = document.getElementById('bgMusic');
    bg.muted = false;
    bg.volume = 0.7;
    bg.play().then(() => {
        console.log('bgMusic playing');
    }).catch((err) => {
        console.error('bgMusic play failed:', err);
        alert('Audio failed to play: ' + (err && err.message ? err.message : err));
        const btn = document.getElementById('unmuteBtn');
        if (btn) { btn.style.display = 'block'; btn.classList.add('show'); }
    });
    const btn = document.getElementById('unmuteBtn');
    if (btn) { btn.style.display = 'none'; btn.classList.remove('show'); }
    nextSlide(2);
}
function nextSlide(n) { 
    document.querySelectorAll('.slide').forEach(s => s.classList.remove('active'));
    document.getElementById('slide'+n).classList.add('active'); 
}

const wishData = {
    1: { title: "The Royal Look", desc: "The girl with a royal look is now entering into her new journey of 2026 !!!", meme: "https://media.tenor.com/RGsJYjA5gOsAAAAi/peach-goma.gif" },
    2: { title: "A Pretty smiling Girl", desc: "Always stay Happy and keep smiling !!! ", meme: "https://media.tenor.com/RpmAtRQfncMAAAAi/bubududu-panda.gif" },
    3: { title: "The Princess Girl", desc: "You are the princess of your parents so take care of them and yourself...", meme: "https://media.tenor.com/-RLUzqRS2uAAAAAi/bubu-dudu-bubu.gif" },
    4: { title: "My Didi...", desc: "I am blassed to have a Didi like you, Thank You Didi...!!!", meme: "https://media.tenor.com/kFxWdKGFsJgAAAAi/bubu-dudu-sseeyall.gif" }
};

function openWish(id) {
    const d = wishData[id];             
    document.getElementById('overlay-img').src = document.querySelectorAll('.photo-frame img')[id-1].src;
    document.getElementById('wish-title').innerText = d.title;
    document.getElementById('wish-desc').innerText = d.desc;
    document.getElementById('panda-meme').src = d.meme;
    document.getElementById('wish-overlay').style.display = 'flex';
}
function closeWish() { document.getElementById('wish-overlay').style.display = 'none'; }

function oneRain() {
    const container = document.getElementById('panda-rain-container');
    for(let i=0; i<30; i++) {
        const p = document.createElement('div');
        p.className = 'raining-panda';
        p.innerText = '🎈';
        p.style.left = Math.random() * 100 + 'vw';
        p.style.animationDuration = (Math.random() * 2 + 1) + 's';
        container.appendChild(p);
        setTimeout(() => p.remove(), 3000);
    }
}
function twoRain() {
    const container = document.getElementById('panda-rain-container');
    for(let i=0; i<30; i++) {
        const p = document.createElement('div');
        p.className = 'raining-panda';
        p.innerText = '✨';
        p.style.left = Math.random() * 100 + 'vw';
        p.style.animationDuration = (Math.random() * 2 + 1) + 's';
        container.appendChild(p);
        setTimeout(() => p.remove(), 3000);
    }
}
function threeRain() {
    const container = document.getElementById('panda-rain-container');
    for(let i=0; i<30; i++) {
        const p = document.createElement('div');
        p.className = 'raining-panda';
        p.innerText = '🎊';
        p.style.left = Math.random() * 100 + 'vw';
        p.style.animationDuration = (Math.random() * 2 + 1) + 's';
        container.appendChild(p);
        setTimeout(() => p.remove(), 3000);
    }
}
function fourRain() {
    const container = document.getElementById('panda-rain-container');
    for(let i=0; i<30; i++) {
        const p = document.createElement('div');
        p.className = 'raining-panda';
        p.innerText = '🎀';
        p.style.left = Math.random() * 100 + 'vw';
        p.style.animationDuration = (Math.random() * 2 + 1) + 's';
        container.appendChild(p);
        setTimeout(() => p.remove(), 3000);
    }
}
function fiveRain() {
    const container = document.getElementById('panda-rain-container');
    for(let i=0; i<30; i++) {
        const p = document.createElement('div');
        p.className = 'raining-panda';
        p.innerText = '🪄';
        p.style.left = Math.random() * 100 + 'vw';
        p.style.animationDuration = (Math.random() * 2 + 1) + 's';
        container.appendChild(p);
        setTimeout(() => p.remove(), 3000);
    }
}
function sixRain() {
    const container = document.getElementById('panda-rain-container');
    for(let i=0; i<30; i++) {
        const p = document.createElement('div');
        p.className = 'raining-panda';
        p.innerText = '💝';
        p.style.left = Math.random() * 100 + 'vw';
        p.style.animationDuration = (Math.random() * 2 + 1) + 's';
        container.appendChild(p);
        setTimeout(() => p.remove(), 3000);
    }
}
function sevenRain() {
    const container = document.getElementById('panda-rain-container');
    for(let i=0; i<30; i++) {
        const p = document.createElement('div');
        p.className = 'raining-panda';
        p.innerText = '💖';
        p.style.left = Math.random() * 100 + 'vw';
        p.style.animationDuration = (Math.random() * 2 + 1) + 's';
        container.appendChild(p);
        setTimeout(() => p.remove(), 3000);
    }
}