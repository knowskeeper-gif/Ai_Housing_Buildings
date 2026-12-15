// =====================================================================
// AI PROGRES HOUSES — INFORMATION WEBSITE INTERACTIVE LOGIC
// Powers tabbed walkthroughs, screenshot filter gallery, and lightbox.
// =====================================================================
(function () {
    const SYSTEM_GALLERY = [
        {
            id: 'front-1',
            cat: 'location',
            catLabel: 'Location & GIS',
            title: 'Location Assessment & GIS Hazard Auditor',
            desc: 'Select your Davao Province, City/Municipality, and Barangay to score flood basin, landslide, and seismic fault hazards alongside calibrated regional material rates.',
            src: 'System%20image/Front%20page%20-1.png'
        },
        {
            id: 'front-2',
            cat: 'location',
            catLabel: 'Location & GIS',
            title: 'Hazard Audit Results & Dynamic GIS Map',
            desc: 'Visualizes flood, earthquake, and soil stability status with actionable AI structural advice and a regional coordinate map.',
            src: 'System%20image/Front%20page%20-2.png'
        },
        {
            id: 'rec',
            cat: 'recommendation',
            catLabel: 'AI Recommendations',
            title: 'Recommended AI House Designs & Land Switch',
            desc: 'Compares disaster-resilient residential presets with safety ratings, floor area, land quality area cost, material cost, labor, duration, and the Estimation Land Switch.',
            src: 'System%20image/Reccomendation.png'
        },
        {
            id: 'ocr-1',
            cat: 'ocr',
            catLabel: 'Blueprint & OCR',
            title: 'Blueprint & Cost Estimation Viewer',
            desc: 'Displays uploaded architectural floor plans with printable blueprint tools, foundation/wall/roof specifications, risk adaptations, and total design valuation.',
            src: 'System%20image/Ocr.png'
        },
        {
            id: 'ocr-2',
            cat: 'ocr',
            catLabel: 'Blueprint & OCR',
            title: 'OCR Floor Area Adoption & Protection Audit',
            desc: 'Automatically adopts stated floor area and story configuration from uploaded blueprints, explains how the house protects the site, and tunes parameters.',
            src: 'System%20image/Ocr%20-1.png'
        },
        {
            id: 'payment',
            cat: 'ocr',
            catLabel: 'Cost Breakdown',
            title: 'Itemized Bill of Materials & Active Workforce',
            desc: 'Lists Portland Cement, Steel Bars, CHB, Sand & Gravel, Coco Lumber, GI Roof Panels, Paint, Fixtures, Labor Days, Area Cost, Permits, and Contingency.',
            src: 'System%20image/Payment.png'
        },
        {
            id: 'report',
            cat: 'ocr',
            catLabel: 'Reports',
            title: 'Printable Final Project Planning Report',
            desc: 'Generates a print-ready project dossier containing location hazard score, timeline summary, blueprint plan draft, and itemized valuation table.',
            src: 'System%20image/report.png'
        },
        {
            id: 'cb-front',
            cat: 'custom',
            catLabel: 'Custom Build',
            title: 'Custom Build Overview & Automated Suggestions',
            desc: 'Configure floor area (20–500 m²), floors, and Land Quality (RR/CR/I/A) with live total estimated cost, completion duration, and architectural presets.',
            src: 'System%20image/Custom%20build%20front.png'
        },
        {
            id: 'cb-bp',
            cat: 'custom',
            catLabel: 'Custom Build',
            title: 'Interactive Layout Blueprint & Room Manager',
            desc: 'Drag-and-drop rooms inside a Scale 1:100 schematic blueprint canvas and add, rotate, resize, or delete bedrooms, bathrooms, kitchens, hallways, and stairs.',
            src: 'System%20image/Custom%20build%20front-2.png'
        },
        {
            id: 'cb-mat',
            cat: 'custom',
            catLabel: 'Custom Build',
            title: 'Material Cost Distribution & Category Filter',
            desc: 'Search and filter materials across Structural, Finishes, and Utilities categories with adjustable quantities and real-time subtotal calculation.',
            src: 'System%20image/Custom%20build%20Materials.png'
        },
        {
            id: 'cb-cost',
            cat: 'custom',
            catLabel: 'Custom Build',
            title: 'Custom Material Rates & Construction Workforce',
            desc: 'Calibrate local hardware prices and adjust crew counts and daily rates across construction trades including Foreman, Mason, Carpenter, and Steelman.',
            src: 'System%20image/Custom%20build%20Cost.png'
        },
        {
            id: 'cb-tl',
            cat: 'custom',
            catLabel: 'Custom Build',
            title: 'Visual Construction Schedule & Gantt Planner',
            desc: 'Breaks construction duration into chronological phases from Foundation & Grading through Structural Shell, Roofing, Utilities Rough-ins, and Finishes.',
            src: 'System%20image/Custom%20build%20time%20line.png'
        },
        {
            id: 'mobile',
            cat: 'location',
            catLabel: 'Mobile Browser',
            title: 'Mobile-Friendly On-Site Location Assessment',
            desc: 'Run Province, City, and Barangay hazard audits straight from a smartphone browser while inspecting lots on site.',
            src: 'System%20image/Phone.jpg'
        }
    ];

    let activeGalleryFilter = 'all';
    let currentLightboxList = SYSTEM_GALLERY;
    let currentLightboxIndex = 0;

    function initWalkthroughTabs() {
        const tabs = document.querySelectorAll('.walk-tab');
        const panels = document.querySelectorAll('.walk-panel');
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const targetId = tab.getAttribute('data-panel');
                tabs.forEach(t => t.classList.remove('active'));
                panels.forEach(p => p.classList.remove('active'));
                tab.classList.add('active');
                const panel = document.getElementById(targetId);
                if (panel) panel.classList.add('active');
            });
        });
    }

    function renderGallery() {
        const grid = document.getElementById('systemGalleryGrid');
        if (!grid) return;
        const items = activeGalleryFilter === 'all'
            ? SYSTEM_GALLERY
            : SYSTEM_GALLERY.filter(item => item.cat === activeGalleryFilter);

        grid.innerHTML = items.map((item, idx) => `
            <article class="gal-card" data-gal-idx="${idx}" tabindex="0" role="button" aria-label="Inspect ${item.title}">
                <img src="${item.src}" alt="${item.title}">
                <div class="gal-body">
                    <span class="gal-cat">${item.catLabel}</span>
                    <h4>${item.title}</h4>
                    <p>${item.desc}</p>
                </div>
            </article>
        `).join('');

        grid.querySelectorAll('.gal-card').forEach(card => {
            const open = () => {
                const idx = parseInt(card.getAttribute('data-gal-idx'), 10) || 0;
                openLightbox(items, idx);
            };
            card.addEventListener('click', open);
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    open();
                }
            });
        });
    }

    function initGalleryFilters() {
        const pills = document.querySelectorAll('.gal-pill');
        pills.forEach(pill => {
            pill.addEventListener('click', () => {
                activeGalleryFilter = pill.getAttribute('data-filter') || 'all';
                pills.forEach(p => p.classList.remove('active'));
                pill.classList.add('active');
                renderGallery();
            });
        });
    }

    function bindClickableScreenshots() {
        document.querySelectorAll('[data-lightbox-id]').forEach(el => {
            const open = () => {
                const id = el.getAttribute('data-lightbox-id');
                const idx = SYSTEM_GALLERY.findIndex(x => x.id === id);
                openLightbox(SYSTEM_GALLERY, idx >= 0 ? idx : 0);
            };
            el.addEventListener('click', open);
            el.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    open();
                }
            });
        });
    }

    function renderLightboxFrame() {
        const item = currentLightboxList[currentLightboxIndex];
        if (!item) return;
        document.getElementById('lbTitle').textContent = `${item.catLabel} — ${item.title}`;
        document.getElementById('lbImg').src = item.src;
        document.getElementById('lbImg').alt = item.title;
        document.getElementById('lbDesc').textContent = item.desc;
        document.getElementById('lbCounter').textContent = `${currentLightboxIndex + 1} / ${currentLightboxList.length}`;
    }

    function openLightbox(list, index) {
        currentLightboxList = list && list.length ? list : SYSTEM_GALLERY;
        currentLightboxIndex = Math.max(0, Math.min(index || 0, currentLightboxList.length - 1));
        renderLightboxFrame();
        document.getElementById('lightboxModal').classList.add('open');
    }

    function closeLightbox() {
        document.getElementById('lightboxModal').classList.remove('open');
    }

    function initLightboxControls() {
        const modal = document.getElementById('lightboxModal');
        document.getElementById('lbCloseBtn').addEventListener('click', closeLightbox);
        document.getElementById('lbPrevBtn').addEventListener('click', () => {
            currentLightboxIndex = (currentLightboxIndex - 1 + currentLightboxList.length) % currentLightboxList.length;
            renderLightboxFrame();
        });
        document.getElementById('lbNextBtn').addEventListener('click', () => {
            currentLightboxIndex = (currentLightboxIndex + 1) % currentLightboxList.length;
            renderLightboxFrame();
        });
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeLightbox();
        });
        document.addEventListener('keydown', (e) => {
            if (!modal.classList.contains('open')) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') document.getElementById('lbPrevBtn').click();
            if (e.key === 'ArrowRight') document.getElementById('lbNextBtn').click();
        });
    }

    function initDemoPlayer() {
        const frame = document.getElementById('systemDemoVideo');
        if (!frame) return;
        const stage = frame.parentElement;

        if (window.location.protocol === 'file:' && stage) {
            stage.innerHTML = `
                <a class="yt-file-fallback" href="https://youtu.be/PHo2Yv4sn8U" target="_blank" rel="noopener noreferrer">
                    <img src="System%20image/Front%20page%20-1.png" alt="AI Progres Houses Demo Preview">
                    <span class="yt-fallback-overlay">
                        <span class="yt-play-circle"><i class="fa-solid fa-play"></i></span>
                        <strong style="color:white;font-family:var(--font-display);font-size:1.05rem;">Watch System Demo on YouTube</strong>
                        <span style="color:#cbd5e1;font-size:0.8rem;max-width:420px;">Embedded YouTube players require HTTP/HTTPS (GitHub Pages or localhost). Click here to watch directly on YouTube.</span>
                    </span>
                </a>
            `;
        }
    }

    // ── FIREBASE AUTH GATE + SUPER ADMIN REGISTRATION SYNC ──────────
    const FIREBASE_CONFIG = {
        apiKey: "AIzaSyB43GFJM468CUfq6xvGqOiy0OpP2uerhvI",
        authDomain: "ai-powered-housing.firebaseapp.com",
        projectId: "ai-powered-housing",
        storageBucket: "ai-powered-housing.firebasestorage.app",
        messagingSenderId: "458409793243",
        appId: "1:458409793243:web:aa5df96f5d28d62f875efe"
    };

    const SYSTEM_LIVE_URL = 'https://ai-houses-building.netlify.app/system';
    const INFO_USERS_KEY = 'AIPROGRES_INFO_USERS_V1';
    const TEAM_LOGS_KEY = 'AIPROGRES_TEAM_LOGS_V1';
    const LOCAL_NOTIFS_KEY = 'AIPROGRES_NOTIFS_V1';

    const AVATAR_PRESETS = [
        'linear-gradient(135deg, #0ea5e9, #0369a1)',
        'linear-gradient(135deg, #059669, #047857)',
        'linear-gradient(135deg, #4f46e5, #3730a3)',
        'linear-gradient(135deg, #f59e0b, #b45309)',
        'linear-gradient(135deg, #ec4899, #be185d)',
        'linear-gradient(135deg, #0f172a, #334155)'
    ];

    function escHtml(s) {
        return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function showAuthAlert(el, msg, type) {
        if (!el) return;
        if (!msg) {
            el.className = 'auth-alert';
            el.textContent = '';
            return;
        }
        el.className = 'auth-alert ' + (type === 'ok' ? 'ok' : 'err');
        el.textContent = msg;
    }

    function fmtRelTime(iso) {
        if (!iso) return 'Just now';
        const d = (iso && typeof iso.toDate === 'function') ? iso.toDate() : new Date(iso);
        if (isNaN(d.getTime())) return 'Just now';
        const diffSec = Math.floor((Date.now() - d.getTime()) / 1000);
        if (diffSec < 60) return 'Just now';
        if (diffSec < 3600) return Math.floor(diffSec / 60) + 'm ago';
        if (diffSec < 86400) return Math.floor(diffSec / 3600) + 'h ago';
        return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }

    function encodeInfoAuthToken(user) {
        const payload = {
            uid: user.uid,
            email: user.email || '',
            name: user.displayName || '',
            ts: Date.now(),
            sig: 'ai_progres_auth_v1'
        };
        return btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
    }

    function saveLocalInfoUser(record, logAction) {
        try {
            const list = JSON.parse(localStorage.getItem(INFO_USERS_KEY) || '[]');
            const idx = list.findIndex(u =>
                (u.uid && record.uid && u.uid === record.uid) ||
                (u.email && record.email && u.email.toLowerCase() === record.email.toLowerCase())
            );
            if (idx >= 0) {
                list[idx] = { ...list[idx], ...record };
            } else {
                list.unshift(record);
            }
            localStorage.setItem(INFO_USERS_KEY, JSON.stringify(list));

            if (logAction) {
                const logs = JSON.parse(localStorage.getItem(TEAM_LOGS_KEY) || '[]');
                logs.unshift({
                    id: 'log_' + Date.now().toString(36),
                    timestamp: new Date().toISOString(),
                    category: 'User Auth',
                    actorName: record.fullName || record.email,
                    actorEmail: record.email,
                    action: logAction,
                    target: 'Information Website',
                    details: `${logAction}: ${record.fullName || ''} (${record.email}) via Firebase Authentication.`,
                    severity: 'success'
                });
                localStorage.setItem(TEAM_LOGS_KEY, JSON.stringify(logs.slice(0, 300)));
            }
        } catch (e) {}
    }

    function getLocalInfoUser(uid, email) {
        try {
            const list = JSON.parse(localStorage.getItem(INFO_USERS_KEY) || '[]');
            return list.find(u =>
                (uid && u.uid === uid) ||
                (email && u.email && u.email.toLowerCase() === email.toLowerCase())
            ) || null;
        } catch {
            return null;
        }
    }

    function updateSystemDestinationLinks(user) {
        const token = encodeInfoAuthToken(user);
        try {
            sessionStorage.setItem('AIPROGRES_INFO_AUTH', token);
        } catch (e) {}

        const params = new URLSearchParams(window.location.search);
        const nextUrl = params.get('next');
        let baseTarget = SYSTEM_LIVE_URL;
        if (nextUrl && /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//i.test(nextUrl)) {
            baseTarget = nextUrl.split('?')[0];
        }
        const sep = baseTarget.includes('?') ? '&' : '?';
        const finalUrl = `${baseTarget}${sep}info_auth=${encodeURIComponent(token)}`;

        document.querySelectorAll('a[data-system-link]').forEach(a => {
            a.setAttribute('href', finalUrl);
        });
    }

    function mapFirebaseError(err) {
        const code = (err && err.code) ? err.code : '';
        switch (code) {
            case 'auth/email-already-in-use':
                return 'This email is already registered. Please sign in or use a different email address.';
            case 'auth/invalid-email':
                return 'Please enter a valid email address.';
            case 'auth/weak-password':
                return 'Password must be at least 6 characters long.';
            case 'auth/user-not-found':
            case 'auth/wrong-password':
            case 'auth/invalid-credential':
                return 'Invalid email or password. Please check your credentials and try again.';
            case 'auth/too-many-requests':
                return 'Too many attempts. Please wait a moment and try again.';
            case 'auth/network-request-failed':
                return 'Network error while connecting to Firebase. Please check your internet connection.';
            default:
                return (err && err.message) ? err.message : 'Authentication error. Please try again.';
        }
    }

    function initFirebaseAuth() {
        const gateEl = document.getElementById('authGateScreen');
        const shellEl = document.getElementById('infoAppShell');
        const tabSignIn = document.getElementById('tabSignIn');
        const tabRegister = document.getElementById('tabRegister');
        const loginForm = document.getElementById('loginForm');
        const registerForm = document.getElementById('registerForm');
        const forgotForm = document.getElementById('forgotForm');
        const btnShowForgot = document.getElementById('btnShowForgot');
        const btnBackToLogin = document.getElementById('btnBackToLogin');
        const loginAlert = document.getElementById('loginAlert');
        const regAlert = document.getElementById('regAlert');
        const forgotAlert = document.getElementById('forgotAlert');

        // Header User Avatar + Notifications + Settings elements
        const headerAvatar = document.getElementById('headerAvatar');
        const authUserName = document.getElementById('authUserName');
        const authUserBtn = document.getElementById('authUserBtn');
        const btnSignOut = document.getElementById('btnSignOut');
        const notifBellBtn = document.getElementById('notifBellBtn');
        const notifDropdown = document.getElementById('notifDropdown');
        const notifBadge = document.getElementById('notifBadge');
        const notifList = document.getElementById('notifList');
        const btnMarkNotifsRead = document.getElementById('btnMarkNotifsRead');

        // Settings modal elements
        const usModal = document.getElementById('userSettingsModal');
        const usCloseBtn = document.getElementById('usCloseBtn');
        const usForm = document.getElementById('userSettingsForm');
        const settingsAvatarPreview = document.getElementById('settingsAvatarPreview');
        const settingsAccountTitle = document.getElementById('settingsAccountTitle');
        const settingsEmailDisplay = document.getElementById('settingsEmailDisplay');
        const settingsDisplayName = document.getElementById('settingsDisplayName');
        const settingsAlert = document.getElementById('settingsAlert');
        const btnUploadAvatar = document.getElementById('btnUploadAvatar');
        const btnResetAvatar = document.getElementById('btnResetAvatar');
        const avatarFileInput = document.getElementById('avatarFileInput');
        const avatarPresetGrid = document.getElementById('avatarPresetGrid');
        const btnSettingsResetPw = document.getElementById('btnSettingsResetPw');

        let setTab = () => {};
        if (tabSignIn && tabRegister) {
            setTab = (mode) => {
                const isReg = mode === 'register';
                const isForgot = mode === 'forgot';
                tabSignIn.classList.toggle('active', !isReg);
                tabRegister.classList.toggle('active', isReg);
                loginForm.classList.toggle('active', !isReg && !isForgot);
                registerForm.classList.toggle('active', isReg);
                if (forgotForm) forgotForm.classList.toggle('active', isForgot);
                showAuthAlert(loginAlert, '');
                showAuthAlert(regAlert, '');
                showAuthAlert(forgotAlert, '');
            };
            tabSignIn.addEventListener('click', () => setTab('login'));
            tabRegister.addEventListener('click', () => setTab('register'));
            if (btnShowForgot) btnShowForgot.addEventListener('click', () => {
                setTab('forgot');
                const le = document.getElementById('loginEmail').value.trim();
                if (le) document.getElementById('forgotEmail').value = le;
            });
            if (btnBackToLogin) btnBackToLogin.addEventListener('click', () => setTab('login'));
        }

        if (typeof firebase === 'undefined') {
            showAuthAlert(loginAlert, 'Firebase SDK failed to load. Please check your internet connection and refresh.');
            return;
        }

        if (!firebase.apps || !firebase.apps.length) {
            firebase.initializeApp(FIREBASE_CONFIG);
        }
        const auth = firebase.auth();
        let db = null;
        try {
            db = firebase.firestore();
        } catch (e) {}

        let isAuthTransitionLock = false;
        let currentProfile = { fullName: '', email: '', uid: '', avatar: '', avatarColor: AVATAR_PRESETS[0] };
        let draftAvatar = '';
        let draftAvatarColor = AVATAR_PRESETS[0];
        let fbNotifsUnsub = null;
        let activeNotifs = [];

        function renderAvatarSlot(el, name, avatarDataUrl, bgGradient) {
            if (!el) return;
            const initials = (name || 'U').trim().charAt(0).toUpperCase() || 'U';
            if (avatarDataUrl) {
                el.style.background = 'transparent';
                el.innerHTML = `<img src="${escHtml(avatarDataUrl)}" alt="Avatar">`;
            } else {
                el.style.background = bgGradient || AVATAR_PRESETS[0];
                el.textContent = initials;
            }
        }

        function refreshHeaderIdentity() {
            const name = currentProfile.fullName || currentProfile.email || 'Account';
            if (authUserName) authUserName.textContent = name;
            renderAvatarSlot(headerAvatar, name, currentProfile.avatar, currentProfile.avatarColor);
        }

        function getReadNotifIds() {
            try {
                return new Set(JSON.parse(localStorage.getItem('AIPROGRES_READ_NOTIFS_' + (currentProfile.uid || 'anon')) || '[]'));
            } catch {
                return new Set();
            }
        }

        function saveReadNotifIds(set) {
            try {
                localStorage.setItem('AIPROGRES_READ_NOTIFS_' + (currentProfile.uid || 'anon'), JSON.stringify(Array.from(set).slice(-100)));
            } catch {}
        }

        function renderNotificationsUI() {
            if (!notifList || !notifBadge) return;
            const userEmail = (currentProfile.email || '').toLowerCase();
            const visible = activeNotifs.filter(n => {
                const target = (n.targetEmail || 'all').toLowerCase();
                return target === 'all' || target === '' || target === userEmail;
            });
            const readSet = getReadNotifIds();
            const unreadCount = visible.filter(n => !readSet.has(n.id)).length;

            if (unreadCount > 0) {
                notifBadge.textContent = unreadCount > 9 ? '9+' : String(unreadCount);
                notifBadge.classList.add('show');
            } else {
                notifBadge.classList.remove('show');
            }

            if (visible.length === 0) {
                notifList.innerHTML = '<div class="notif-item" style="color:var(--muted);text-align:center;">No notifications yet.</div>';
                return;
            }

            notifList.innerHTML = visible.map(n => {
                const isUnread = !readSet.has(n.id);
                return `
                    <div class="notif-item ${isUnread ? 'unread' : ''}">
                        <strong>${escHtml(n.title || 'System Notification')}</strong>
                        <p>${escHtml(n.message || '')}</p>
                        <span class="notif-time">${escHtml(fmtRelTime(n.createdAtIso || n.createdAt))}</span>
                    </div>
                `;
            }).join('');
        }

        function loadLocalNotifsMerge(cloudList) {
            let localList = [];
            try { localList = JSON.parse(localStorage.getItem(LOCAL_NOTIFS_KEY) || '[]'); } catch {}
            const map = new Map();
            [...(cloudList || []), ...localList].forEach(n => {
                if (n && n.id) map.set(n.id, n);
            });
            activeNotifs = Array.from(map.values()).sort((a, b) => {
                const ta = a.createdAtIso || '';
                const tb = b.createdAtIso || '';
                return tb.localeCompare(ta);
            });
            renderNotificationsUI();
        }

        function startNotificationsListener() {
            loadLocalNotifsMerge([]);
            window.addEventListener('storage', (e) => {
                if (e.key === LOCAL_NOTIFS_KEY) loadLocalNotifsMerge(activeNotifs);
            });
            if (db && !fbNotifsUnsub) {
                try {
                    fbNotifsUnsub = db.collection('notifications').limit(30).onSnapshot(
                        (snap) => {
                            const list = [];
                            snap.forEach(doc => {
                                const d = doc.data() || {};
                                list.push({
                                    id: doc.id,
                                    title: d.title || 'Notification',
                                    message: d.message || '',
                                    targetEmail: d.targetEmail || 'all',
                                    createdAt: d.createdAt || null,
                                    createdAtIso: d.createdAtIso || (d.createdAt && typeof d.createdAt.toDate === 'function' ? d.createdAt.toDate().toISOString() : '')
                                });
                            });
                            loadLocalNotifsMerge(list);
                        },
                        () => {}
                    );
                } catch {}
            }
        }

        function stopNotificationsListener() {
            if (typeof fbNotifsUnsub === 'function') {
                fbNotifsUnsub();
                fbNotifsUnsub = null;
            }
            activeNotifs = [];
        }

        if (notifBellBtn && notifDropdown) {
            notifBellBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                notifDropdown.classList.toggle('open');
            });
            document.addEventListener('click', (e) => {
                if (!notifDropdown.contains(e.target) && e.target !== notifBellBtn) {
                    notifDropdown.classList.remove('open');
                }
            });
        }

        if (btnMarkNotifsRead) {
            btnMarkNotifsRead.addEventListener('click', () => {
                const readSet = getReadNotifIds();
                activeNotifs.forEach(n => { if (n.id) readSet.add(n.id); });
                saveReadNotifIds(readSet);
                renderNotificationsUI();
            });
        }

        // Settings Modal Logic (Avatar upload + presets + Display Name)
        function renderPresetButtons() {
            if (!avatarPresetGrid) return;
            const letter = (settingsDisplayName.value || currentProfile.fullName || 'U').trim().charAt(0).toUpperCase() || 'U';
            avatarPresetGrid.innerHTML = AVATAR_PRESETS.map((grad) => `
                <button type="button" class="avatar-preset-btn ${!draftAvatar && draftAvatarColor === grad ? 'selected' : ''}" data-grad="${escHtml(grad)}" style="background:${escHtml(grad)};">${escHtml(letter)}</button>
            `).join('');
            avatarPresetGrid.querySelectorAll('.avatar-preset-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    draftAvatar = '';
                    draftAvatarColor = btn.getAttribute('data-grad') || AVATAR_PRESETS[0];
                    renderAvatarSlot(settingsAvatarPreview, settingsDisplayName.value, draftAvatar, draftAvatarColor);
                    renderPresetButtons();
                });
            });
        }

        if (authUserBtn && usModal) {
            authUserBtn.addEventListener('click', () => {
                draftAvatar = currentProfile.avatar || '';
                draftAvatarColor = currentProfile.avatarColor || AVATAR_PRESETS[0];
                settingsDisplayName.value = currentProfile.fullName || '';
                settingsAccountTitle.textContent = currentProfile.fullName || 'User Account';
                settingsEmailDisplay.innerHTML = `${escHtml(currentProfile.email)} <span style="color:#059669;font-weight:700;">&bull; Verified</span>`;
                showAuthAlert(settingsAlert, '');
                renderAvatarSlot(settingsAvatarPreview, settingsDisplayName.value || currentProfile.email, draftAvatar, draftAvatarColor);
                renderPresetButtons();
                usModal.classList.add('open');
            });
        }
        if (usCloseBtn && usModal) {
            usCloseBtn.addEventListener('click', () => usModal.classList.remove('open'));
            usModal.addEventListener('click', (e) => { if (e.target === usModal) usModal.classList.remove('open'); });
        }
        if (btnUploadAvatar && avatarFileInput) {
            btnUploadAvatar.addEventListener('click', () => avatarFileInput.click());
            avatarFileInput.addEventListener('change', () => {
                const file = avatarFileInput.files && avatarFileInput.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = (ev) => {
                    const img = new Image();
                    img.onload = () => {
                        const size = 180;
                        const c = document.createElement('canvas');
                        c.width = size; c.height = size;
                        const ctx = c.getContext('2d');
                        const minSide = Math.min(img.naturalWidth, img.naturalHeight);
                        const sx = (img.naturalWidth - minSide) / 2;
                        const sy = (img.naturalHeight - minSide) / 2;
                        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
                        draftAvatar = c.toDataURL('image/jpeg', 0.82);
                        renderAvatarSlot(settingsAvatarPreview, settingsDisplayName.value, draftAvatar, draftAvatarColor);
                        renderPresetButtons();
                    };
                    img.src = ev.target.result;
                };
                reader.readAsDataURL(file);
            });
        }
        if (btnResetAvatar) {
            btnResetAvatar.addEventListener('click', () => {
                draftAvatar = '';
                renderAvatarSlot(settingsAvatarPreview, settingsDisplayName.value, draftAvatar, draftAvatarColor);
                renderPresetButtons();
            });
        }
        if (settingsDisplayName) {
            settingsDisplayName.addEventListener('input', () => {
                if (!draftAvatar) {
                    renderAvatarSlot(settingsAvatarPreview, settingsDisplayName.value, '', draftAvatarColor);
                    renderPresetButtons();
                }
            });
        }
        if (btnSettingsResetPw) {
            btnSettingsResetPw.addEventListener('click', async () => {
                if (!currentProfile.email) return;
                try {
                    await auth.sendPasswordResetEmail(currentProfile.email);
                    showAuthAlert(settingsAlert, `Password reset email requested for ${currentProfile.email}. Check your Gmail Inbox and Spam folder.`, 'ok');
                } catch (err) {
                    showAuthAlert(settingsAlert, mapFirebaseError(err));
                }
            });
        }
        if (usForm) {
            usForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                const newName = settingsDisplayName.value.trim();
                if (!newName) {
                    showAuthAlert(settingsAlert, 'Display name cannot be empty.');
                    return;
                }
                const btn = document.getElementById('btnSaveSettings');
                btn.disabled = true;
                try {
                    const user = auth.currentUser;
                    if (user && user.displayName !== newName) {
                        await user.updateProfile({ displayName: newName });
                    }
                    currentProfile.fullName = newName;
                    currentProfile.avatar = draftAvatar;
                    currentProfile.avatarColor = draftAvatarColor;
                    const updatedRec = {
                        uid: currentProfile.uid,
                        fullName: newName,
                        email: currentProfile.email,
                        avatar: draftAvatar,
                        avatarColor: draftAvatarColor,
                        updatedAt: new Date().toISOString()
                    };
                    saveLocalInfoUser(updatedRec, '');
                    if (db && currentProfile.uid) {
                        await db.collection('registered_users').doc(currentProfile.uid).set(updatedRec, { merge: true }).catch(() => {});
                    }
                    settingsAccountTitle.textContent = newName;
                    refreshHeaderIdentity();
                    if (user) updateSystemDestinationLinks(user);
                    showAuthAlert(settingsAlert, 'Avatar & profile settings saved!', 'ok');
                } catch (err) {
                    showAuthAlert(settingsAlert, mapFirebaseError(err));
                } finally {
                    btn.disabled = false;
                }
            });
        }

        // Firebase Auth State Gate (strict emailVerified check)
        auth.onAuthStateChanged(async (user) => {
            if (isAuthTransitionLock) return;

            if (user && user.emailVerified) {
                const emailLower = (user.email || '').toLowerCase();
                const localCached = getLocalInfoUser(user.uid, emailLower);
                currentProfile = {
                    uid: user.uid,
                    fullName: user.displayName || (localCached && localCached.fullName) || emailLower.split('@')[0],
                    email: emailLower,
                    avatar: (localCached && localCached.avatar) || '',
                    avatarColor: (localCached && localCached.avatarColor) || AVATAR_PRESETS[0]
                };

                gateEl.style.display = 'none';
                shellEl.style.display = 'block';
                refreshHeaderIdentity();
                updateSystemDestinationLinks(user);
                startNotificationsListener();

                // Sync verified status & load saved avatar from Firestore if available
                if (db) {
                    try {
                        const docSnap = await db.collection('registered_users').doc(user.uid).get();
                        if (docSnap.exists) {
                            const d = docSnap.data() || {};
                            if (d.fullName) currentProfile.fullName = d.fullName;
                            if (d.avatar) currentProfile.avatar = d.avatar;
                            if (d.avatarColor) currentProfile.avatarColor = d.avatarColor;
                            refreshHeaderIdentity();
                        }
                        await db.collection('registered_users').doc(user.uid).set({
                            uid: user.uid,
                            fullName: currentProfile.fullName,
                            email: emailLower,
                            emailVerified: true,
                            role: 'user',
                            lastLoginAt: new Date().toISOString()
                        }, { merge: true }).catch(() => {});
                    } catch {}
                }
            } else {
                stopNotificationsListener();
                shellEl.style.display = 'none';
                gateEl.style.display = 'flex';
                try { sessionStorage.removeItem('AIPROGRES_INFO_AUTH'); } catch (e) {}
                if (user && !user.emailVerified) {
                    auth.signOut().catch(() => {});
                }
            }
        });

        // Sign In Form (rejects unverified Gmail accounts!)
        if (loginForm) {
            loginForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                showAuthAlert(loginAlert, '');
                const email = document.getElementById('loginEmail').value.trim();
                const pw = document.getElementById('loginPassword').value;
                const btn = document.getElementById('btnLoginSubmit');
                if (!email || !pw) {
                    showAuthAlert(loginAlert, 'Please enter both your email and password.');
                    return;
                }
                btn.disabled = true;
                btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Signing In...';
                isAuthTransitionLock = true;
                try {
                    const cred = await auth.signInWithEmailAndPassword(email, pw);
                    await cred.user.reload();
                    await cred.user.getIdToken(true);

                    if (!cred.user.emailVerified) {
                        const unverifiedUser = cred.user;
                        loginAlert.className = 'auth-alert err';
                        loginAlert.innerHTML = `Your Gmail is not verified yet. Please check your inbox and click the verification link first. <button type="button" id="btnResendVerify" style="margin-top:0.45rem;display:block;background:#b91c1c;color:white;border:none;border-radius:7px;padding:0.35rem 0.7rem;font-size:0.74rem;font-weight:700;cursor:pointer;">Resend Verification Email</button>`;
                        const resendBtn = document.getElementById('btnResendVerify');
                        if (resendBtn) {
                            resendBtn.addEventListener('click', async () => {
                                resendBtn.disabled = true;
                                resendBtn.textContent = 'Sending...';
                                isAuthTransitionLock = true;
                                try {
                                    const reCred = await auth.signInWithEmailAndPassword(email, pw);
                                    await reCred.user.sendEmailVerification();
                                    await auth.signOut();
                                    showAuthAlert(loginAlert, `Verification email sent to ${email}! Check your Gmail (Inbox and Spam) and click the link.`, 'ok');
                                } catch (reErr) {
                                    if (reErr && reErr.code === 'auth/too-many-requests') {
                                        showAuthAlert(loginAlert, 'Verification email was already sent recently. Please check your Gmail (including Spam) or wait 1 minute before retrying.');
                                    } else {
                                        showAuthAlert(loginAlert, mapFirebaseError(reErr));
                                    }
                                } finally {
                                    isAuthTransitionLock = false;
                                }
                            });
                        }
                        await auth.signOut();
                        isAuthTransitionLock = false;
                        return;
                    }

                    const nowIso = new Date().toISOString();
                    const rec = {
                        uid: cred.user.uid,
                        fullName: cred.user.displayName || email.split('@')[0],
                        email: (cred.user.email || email).toLowerCase(),
                        emailVerified: true,
                        role: 'user',
                        lastLoginAt: nowIso
                    };
                    saveLocalInfoUser(rec, 'User Login');
                    if (db) {
                        db.collection('registered_users').doc(cred.user.uid).set(rec, { merge: true }).catch(() => {});
                    }
                    isAuthTransitionLock = false;
                    // Trigger UI unlock cleanly now that verified state is confirmed
                    currentProfile = {
                        uid: cred.user.uid,
                        fullName: rec.fullName,
                        email: rec.email,
                        avatar: (getLocalInfoUser(cred.user.uid, rec.email) || {}).avatar || '',
                        avatarColor: (getLocalInfoUser(cred.user.uid, rec.email) || {}).avatarColor || AVATAR_PRESETS[0]
                    };
                    gateEl.style.display = 'none';
                    shellEl.style.display = 'block';
                    refreshHeaderIdentity();
                    updateSystemDestinationLinks(cred.user);
                    startNotificationsListener();
                    loginForm.reset();
                } catch (err) {
                    isAuthTransitionLock = false;
                    showAuthAlert(loginAlert, mapFirebaseError(err));
                } finally {
                    isAuthTransitionLock = false;
                    btn.disabled = false;
                    btn.innerHTML = '<i class="fa-solid fa-right-to-bracket"></i> Sign In to Information System';
                }
            });
        }

        // Forgot Password Form (Firebase sendPasswordResetEmail)
        if (forgotForm) {
            forgotForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                showAuthAlert(forgotAlert, '');
                const email = document.getElementById('forgotEmail').value.trim();
                const btn = document.getElementById('btnForgotSubmit');
                if (!email) {
                    showAuthAlert(forgotAlert, 'Please enter your registered email address.');
                    return;
                }
                btn.disabled = true;
                btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending Reset Email...';
                try {
                    await auth.sendPasswordResetEmail(email);
                    showAuthAlert(forgotAlert, `Password reset email sent to ${email}! Check your Gmail Inbox and Spam folder to set a new password.`, 'ok');
                } catch (err) {
                    showAuthAlert(forgotAlert, mapFirebaseError(err));
                } finally {
                    btn.disabled = false;
                    btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Password Reset Email';
                }
            });
        }

        // Sign Up / Register Form (sends Firebase verification email, signs out, asks user to verify Gmail before Sign In)
        if (registerForm) {
            registerForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                showAuthAlert(regAlert, '');
                const fullName = document.getElementById('regName').value.trim();
                const email = document.getElementById('regEmail').value.trim().toLowerCase();
                const pw = document.getElementById('regPassword').value;
                const cf = document.getElementById('regConfirm').value;
                const btn = document.getElementById('btnRegSubmit');

                if (!fullName) {
                    showAuthAlert(regAlert, 'Please enter your full name.');
                    return;
                }
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                    showAuthAlert(regAlert, 'Please enter a valid email address.');
                    return;
                }
                if (pw.length < 6) {
                    showAuthAlert(regAlert, 'Password must be 6 or more characters.');
                    return;
                }
                if (pw !== cf) {
                    showAuthAlert(regAlert, 'Passwords do not match.');
                    return;
                }

                btn.disabled = true;
                isAuthTransitionLock = true;
                try {
                    const cred = await auth.createUserWithEmailAndPassword(email, pw);
                    await cred.user.updateProfile({ displayName: fullName });
                    await cred.user.sendEmailVerification();

                    const nowIso = new Date().toISOString();
                    const userRecord = {
                        uid: cred.user.uid,
                        fullName,
                        email,
                        emailVerified: false,
                        role: 'user',
                        avatar: '',
                        avatarColor: AVATAR_PRESETS[0],
                        source: 'Information Website',
                        status: 'Pending Email Verification',
                        registeredAt: nowIso,
                        lastLoginAt: ''
                    };
                    saveLocalInfoUser(userRecord, 'User Registered');
                    if (db) {
                        await Promise.race([
                            db.collection('registered_users').doc(cred.user.uid).set(userRecord, { merge: true }).catch(() => {}),
                            new Promise(r => setTimeout(r, 800))
                        ]);
                    }

                    await auth.signOut();
                    isAuthTransitionLock = false;
                    registerForm.reset();
                    document.getElementById('loginEmail').value = email;
                    document.getElementById('loginPassword').value = '';
                    regAlert.className = 'auth-alert ok';
                    regAlert.innerHTML = `<strong>Account Registered!</strong> Check your mail (<strong>${escHtml(email)}</strong> &mdash; Inbox or Spam). We sent a verification link for you to verify your account before signing in. <button type="button" id="btnGoSignInAfterReg" style="margin-top:0.5rem;display:block;background:#059669;color:white;border:none;border-radius:7px;padding:0.38rem 0.78rem;font-size:0.75rem;font-weight:700;cursor:pointer;">Go to Sign In &rarr;</button>`;
                    const goBtn = document.getElementById('btnGoSignInAfterReg');
                    if (goBtn) {
                        goBtn.addEventListener('click', () => {
                            setTab('login');
                            document.getElementById('loginEmail').value = email;
                            showAuthAlert(loginAlert, `Please sign in after clicking the verification link sent to ${email}.`, 'ok');
                        });
                    }
                } catch (err) {
                    isAuthTransitionLock = false;
                    showAuthAlert(regAlert, mapFirebaseError(err));
                } finally {
                    isAuthTransitionLock = false;
                    btn.disabled = false;
                }
            });
        }

        if (btnSignOut) {
            btnSignOut.addEventListener('click', async () => {
                try {
                    await auth.signOut();
                } catch (e) {}
            });
        }
    }

    document.addEventListener('DOMContentLoaded', () => {
        initFirebaseAuth();
        initDemoPlayer();
        initWalkthroughTabs();
        initGalleryFilters();
        renderGallery();
        bindClickableScreenshots();
        initLightboxControls();
    });
})();
