/* =====================================================
   WEDDING INVITATION — script.js
   ===================================================== */

// ─── Guest Name from URL ───────────────────────────────────
(function () {
    const params = new URLSearchParams(window.location.search);
    const name = params.get('to');
    const el = document.getElementById('guest-name');
    if (el && name) el.textContent = decodeURIComponent(name);
})();

// ─── Open Invitation — Cinematic Focus Dissolve ──────────
const cover    = document.getElementById('cover');
const main     = document.getElementById('main');
const btnOpen  = document.getElementById('btn-open');
const musicWrap = document.getElementById('music-wrap');
const audio     = document.getElementById('bg-music');
const musicBtn  = document.getElementById('music-btn');
const musicIcon = document.getElementById('music-icon');
let   playing   = false;

btnOpen.addEventListener('click', () => {
    // 1. Button click visual response
    btnOpen.style.transform = 'scale(0.94)';
    btnOpen.style.transition = 'transform 0.15s cubic-bezier(0.25, 1, 0.5, 1)';

    setTimeout(() => {
        btnOpen.style.transform = '';

        // 2. Unlock scroll & reset viewport instantly to top
        document.body.classList.remove('no-scroll');
        window.scrollTo({ top: 0, behavior: 'instant' });

        // 3. Trigger cinematic dissolve transition on cover
        cover.classList.add('fade-out');

        // 4. Unlock and transition main content in
        main.classList.add('open');
        musicWrap.style.opacity = '1';
        musicWrap.style.pointerEvents = 'auto';
        startPetals();
        initCountdown();

        // 4. Smoothly fade in background music volume
        if (audio) {
            audio.volume = 0;
            audio.play().then(() => {
                let vol = 0;
                const interval = setInterval(() => {
                    if (vol < 0.7) {
                        vol += 0.05;
                        audio.volume = Math.min(vol, 0.7);
                    } else {
                        clearInterval(interval);
                    }
                }, 40);
            }).catch(() => {});
            musicBtn.classList.add('playing');
            musicIcon.className = 'fa-solid fa-compact-disc';
            playing = true;
        }

        // 5. Stagger the hero content children in shortly after transition begins
        setTimeout(() => {
            staggerHeroIn();
        }, 300);

        // 6. Complete hide cover from layout after transition completes
        setTimeout(() => {
            cover.style.display = 'none';
        }, 1300);

    }, 150);
});

function staggerHeroIn() {
    const heroChildren = document.querySelectorAll(
        '.hero-content > *, .hero-content .countdown-wrap, .hero-content .hero-quote'
    );
    heroChildren.forEach((el, i) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(28px)';
        el.style.transition = `opacity .8s ease ${i * 0.12 + 0.1}s, transform .8s cubic-bezier(0.16,1,.3,1) ${i * 0.12 + 0.1}s`;
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            });
        });
    });
}

// ─── Countdown ─────────────────────────────────────────────
function initCountdown() {
    const target = new Date('2026-12-12T08:00:00+07:00');

    function tick() {
        const now  = new Date();
        const diff = target - now;
        if (diff <= 0) {
            document.getElementById('cd-days').textContent    = '00';
            document.getElementById('cd-hours').textContent   = '00';
            document.getElementById('cd-minutes').textContent = '00';
            document.getElementById('cd-seconds').textContent = '00';
            return;
        }
        const d = Math.floor(diff / 86400000);
        const h = Math.floor((diff % 86400000) / 3600000);
        const m = Math.floor((diff % 3600000)  / 60000);
        const s = Math.floor((diff % 60000)    / 1000);

        document.getElementById('cd-days').textContent    = String(d).padStart(2, '0');
        document.getElementById('cd-hours').textContent   = String(h).padStart(2, '0');
        document.getElementById('cd-minutes').textContent = String(m).padStart(2, '0');
        document.getElementById('cd-seconds').textContent = String(s).padStart(2, '0');
    }

    tick();
    setInterval(tick, 1000);
}

// ─── Scroll Reveal (Staggered, Rich Entrance) ──────────
const revealEls = document.querySelectorAll(
    '.reveal-left, .reveal-right, .reveal-up, .section-title, .section-label, .section-subtitle'
);

// Add scroll-reveal class to section titles for entrance
document.querySelectorAll('.section-title').forEach(el => {
    el.classList.add('reveal-up');
});
document.querySelectorAll('.section-label').forEach(el => {
    el.classList.add('reveal-up');
    el.style.transitionDelay = '0s';
});
document.querySelectorAll('.section-subtitle').forEach(el => {
    if (!el.closest('.hero-section')) el.classList.add('reveal-up');
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            const el  = entry.target;
            const siblings = Array.from(el.parentElement.children).filter(c =>
                c.classList.contains('reveal-left') ||
                c.classList.contains('reveal-right') ||
                c.classList.contains('reveal-up')
            );
            const idx = siblings.indexOf(el);
            // Base delay: sibling index × 0.1s, max 0.5s
            const delay = Math.min(idx * 0.1, 0.5);
            el.style.transitionDelay = `${delay}s`;
            el.classList.add('in-view');
            observer.unobserve(el);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -80px 0px'
});

// Collect all reveal targets (including freshly added ones)
document.querySelectorAll(
    '.reveal-left, .reveal-right, .reveal-up'
).forEach(el => observer.observe(el));

// ─── Navbar Active Section Highlight ──────────────────────
const navItems = document.querySelectorAll('.nav-item');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
        if (window.scrollY >= sec.offsetTop - 200) {
            current = sec.id;
        }
    });
    navItems.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
    });
});

// ─── Gallery Lightbox ─────────────────────────────────────
const lightbox = document.getElementById('lightbox');
const lbImg    = document.getElementById('lb-img');
const lbClose  = document.getElementById('lb-close');

document.querySelectorAll('.gal-item img').forEach(img => {
    img.addEventListener('click', () => {
        lbImg.src = img.src;
        lbImg.alt = img.alt;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

lbClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeLightbox();
});

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

// ─── Copy to Clipboard ─────────────────────────────────────
function copyText(id, btn) {
    const text = document.getElementById(id)?.textContent?.trim();
    if (!text) return;
    navigator.clipboard.writeText(text).then(() => showToast());
}

function showToast() {
    const toast = document.getElementById('toast');
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2200);
}

// ─── RSVP Form & Wish Wall ─────────────────────────────────
const KEY = 'wedding_wishes_v1';

function loadWishes() {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; }
    catch { return []; }
}

function saveWishes(arr) {
    localStorage.setItem(KEY, JSON.stringify(arr));
}

function renderWishes() {
    const wishes = loadWishes();
    const list   = document.getElementById('wish-list');
    const count  = document.getElementById('wish-count');
    if (!list || !count) return;

    count.textContent = wishes.length;

    if (wishes.length === 0) {
        list.innerHTML = `<p style="text-align:center;color:var(--sage);font-size:13px;padding:20px 0;">Jadilah yang pertama memberikan doa 🙏</p>`;
        return;
    }

    list.innerHTML = wishes.slice().reverse().map(w => {
        const statusClass = w.status === 'Hadir' ? 'hadir' : w.status === 'Tidak Hadir' ? 'tidak' : 'ragu';
        return `
        <div class="wish-item">
            <div class="wish-meta">
                <span class="wish-name">${escapeHtml(w.name)}</span>
                <span class="wish-status ${statusClass}">${escapeHtml(w.status)}</span>
            </div>
            <p class="wish-msg">${escapeHtml(w.message)}</p>
            <span class="wish-time">${w.time}</span>
        </div>`;
    }).join('');
}

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

document.getElementById('rsvp-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const name    = document.getElementById('f-name')?.value.trim();
    const status  = document.getElementById('f-attend')?.value;
    const message = document.getElementById('f-msg')?.value.trim();

    if (!name || !status || !message) return;

    const wishes = loadWishes();
    wishes.push({
        name,
        status,
        message,
        time: new Date().toLocaleString('id-ID', { day:'2-digit', month:'long', year:'numeric', hour:'2-digit', minute:'2-digit' })
    });
    saveWishes(wishes);
    renderWishes();
    e.target.reset();
    showToast();
});

// ─── Background Music Control ──────────────────────────────
if (musicWrap) {
    musicWrap.style.opacity = '0';
    musicWrap.style.pointerEvents = 'none';
    musicWrap.style.transition = 'opacity .8s cubic-bezier(0.25, 1, 0.5, 1)';
}

musicBtn?.addEventListener('click', () => {
    if (playing) {
        audio.pause();
        musicBtn.classList.remove('playing');
        musicIcon.className = 'fa-solid fa-music';
    } else {
        audio.play().catch(() => {});
        musicBtn.classList.add('playing');
        musicIcon.className = 'fa-solid fa-compact-disc';
    }
    playing = !playing;
});

// ─── Falling Petals ────────────────────────────────────────
function startPetals() {
    const container = document.getElementById('petals');
    if (!container) return;

    const COLORS = [
        'rgba(180,120,115,.35)',  // dusty rose
        'rgba(201,168,76,.25)',   // gold
        'rgba(200,180,160,.3)',   // cream warm
        'rgba(107,123,106,.25)',  // sage green leaf
    ];

    const MAX = 30;
    let count = 0;

    const interval = setInterval(() => {
        if (count >= MAX * 3) { clearInterval(interval); return; }

        const el = document.createElement('div');
        el.className = 'petal';

        const size = Math.random() * 12 + 8;
        const isLeaf = Math.random() > 0.55;
        el.style.cssText = `
            position: absolute;
            top: -30px;
            left: ${Math.random() * 100}vw;
            width: ${size}px;
            height: ${size * (isLeaf ? 1.6 : 1)}px;
            background-color: ${COLORS[Math.floor(Math.random() * COLORS.length)]};
            border-radius: ${isLeaf ? '50% 0 50% 0' : '60% 40% 60% 40%'};
            pointer-events: none;
            opacity: 0;
        `;

        const dur  = Math.random() * 8 + 8;
        const sway = Math.random() * 4 + 2;

        el.animate([
            { opacity: 0, transform: `translateY(0) rotate(0deg) translateX(0)` },
            { opacity: .5, offset: 0.05 },
            { opacity: .45, offset: 0.9,  transform: `translateY(105vh) rotate(${Math.random() > .5 ? '' : '-'}${Math.floor(Math.random()*360)}deg) translateX(${Math.random() * 80 - 40}px)` },
            { opacity: 0, transform: `translateY(108vh) rotate(0deg)` }
        ], {
            duration: dur * 1000,
            easing: 'linear',
            fill: 'forwards'
        });

        container.appendChild(el);
        count++;

        setTimeout(() => el.remove(), dur * 1000 + 500);
    }, 400);
}

// ─── Init on DOM Ready ─────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    renderWishes();
});
