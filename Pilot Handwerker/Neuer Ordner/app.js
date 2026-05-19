// ============================================
// HANDWERKPILOT AI - MAIN APP LOGIC
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    initIcons();
    initNavigation();
    initThemeToggle();
    initMobileMenu();
    renderDashboard();
    renderAuftraege();
    renderKunden();
    renderRechnungen();
    initKalender();
    animateKPIs();
    initCharts();
    console.log("✅ HandwerkPilot AI gestartet");
}

// ===== ICONS =====
function initIcons() {
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

// ===== NAVIGATION =====
function initNavigation() {
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const page = item.dataset.page;
            navigateTo(page);
        });
    });
}

function navigateTo(page) {
    // Nav Items aktualisieren
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.page === page) {
            item.classList.add('active');
        }
    });

    // Pages wechseln
    document.querySelectorAll('.page').forEach(p => {
        p.classList.remove('active');
    });

    const targetPage = document.getElementById(`page-${page}`);
    if (targetPage) {
        targetPage.classList.add('active');
    }

    // Seitentitel aktualisieren
    updatePageTitle(page);

    // Mobile Sidebar schließen
    document.getElementById('sidebar').classList.remove('open');

    // Icons neu rendern
    setTimeout(() => initIcons(), 100);

    // Spezifische Initialisierungen
    if (page === 'kalender') initKalenderView();
    if (page === 'finanzen') initFinanzenChart();
}

function updatePageTitle(page) {
    const titles = {
        'dashboard': { title: 'Dashboard', sub: 'Guten Morgen, Thomas! Du hast <span class="highlight">3 dringende Aufträge</span> heute.' },
        'auftraege': { title: 'Aufträge', sub: 'Verwalte und bearbeite deine Aufträge' },
        'ki-analyse': { title: 'KI-Analyse', sub: 'Automatische Schadenserkennung & Diagnose' },
        'kalender': { title: 'Kalender', sub: 'Deine Termine und Planung' },
        'chat': { title: 'KI-Assistent', sub: 'Frag deinen persönlichen Handwerk-KI' },
        'finanzen': { title: 'Finanzen', sub: 'Rechnungen und Einnahmen' },
        'kunden': { title: 'Kunden', sub: 'Kundenverwaltung und -übersicht' },
        'einstellungen': { title: 'Einstellungen', sub: 'App und KI konfigurieren' }
    };

    const info = titles[page] || { title: page, sub: '' };
    document.getElementById('pageTitle').innerHTML = `
        <h1>${info.title}</h1>
        <p>${info.sub}</p>
    `;
}

// ===== THEME TOGGLE =====
function initThemeToggle() {
    const btn = document.getElementById('themeToggle');
    btn.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        document.body.classList.toggle('dark-mode');
        btn.querySelector('i').setAttribute('data-lucide',
            document.body.classList.contains('light-mode') ? 'moon' : 'sun'
        );
        initIcons();
    });
}

// ===== MOBILE MENU =====
function initMobileMenu() {
    document.getElementById('menuToggle').addEventListener('click', () => {
        document.getElementById('sidebar').classList.toggle('open');
    });
}

// ===== KPI ANIMATION =====
function animateKPIs() {
    document.querySelectorAll('.kpi-value[data-count]').forEach(el => {
        const target = parseInt(el.dataset.count);
        const suffix = el.textContent.includes('€') ? ' €' :
                       el.textContent.includes('Min') ? ' Min' : '';
        let current = 0;
        const step = target / 60;
        const timer = setInterval(() => {
            current = Math.min(current + step, target);
            if (target >= 1000) {
                el.textContent = Math.floor(current).toLocaleString('de-DE') + suffix;
            } else {
                el.textContent = Math.floor(current) + suffix;
            }
            if (current >= target) clearInterval(timer);
        }, 16);
    });
}

// ===== CHARTS =====
function initCharts() {
    initMainChart();
    initGewerkChart();
}

function initMainChart() {
    const canvas = document.getElementById('mainChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const data = APP_DATA.chartData.umsatz;

    window.mainChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.labels,
            datasets: [{
                label: 'Umsatz',
                data: data.data,
                borderColor: '#667eea',
                backgroundColor: 'rgba(102, 126, 234, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#667eea',
                pointRadius: 5,
                pointHoverRadius: 8
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: (ctx) => ` ${ctx.parsed.y.toLocaleString('de-DE')} €`
                    }
                }
            },
            scales: {
                x: {
                    grid: { color: 'rgba(255,255,255,0.05)' },
                    ticks: { color: '#8892b0' }
                },
                y: {
                    grid: { color: 'rgba(255,255,255,0.05)' },
                    ticks: {
                        color: '#8892b0',
                        callback: (v) => v.toLocaleString('de-DE') + '€'
                    }
                }
            }
        }
    });

    // Chart Tabs
    document.querySelectorAll('.chart-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.chart-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const type = tab.dataset.chart;
            const newData = APP_DATA.chartData[type];

            window.mainChart.data.datasets[0].data = newData.data;
            window.mainChart.data.datasets[0].label = type === 'umsatz' ? 'Umsatz' : 'Aufträge';

            if (type === 'auftraege') {
                window.mainChart.data.datasets[0].borderColor = '#43e97b';
                window.mainChart.data.datasets[0].backgroundColor = 'rgba(67,233,123,0.1)';
                window.mainChart.data.datasets[0].pointBackgroundColor = '#43e97b';
            } else {
                window.mainChart.data.datasets[0].borderColor = '#667eea';
                window.mainChart.data.datasets[0].backgroundColor = 'rgba(102,126,234,0.1)';
                window.mainChart.data.datasets[0].pointBackgroundColor = '#667eea';
            }
            window.mainChart.update();
        });
    });
}

function initGewerkChart() {
    const canvas = document.getElementById('gewerkChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const data = APP_DATA.chartData.gewerk;

    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: data.labels,
            datasets: [{
                data: data.data,
                backgroundColor: data.colors,
                borderWidth: 0,
                hoverOffset: 8
            }]
        },
        options: {
            cutout: '65%',
            plugins: { legend: { display: false } }
        }
    });

    // Legende
    const legend = document.getElementById('gewerkLegend');
    data.labels.forEach((label, i) => {
        legend.innerHTML += `
            <div class="legend-item">
                <div class="legend-dot" style="background: ${data.colors[i]}"></div>
                <span class="legend-label">${label}</span>
                <span class="legend-value">${data.data[i]}%</span>
            </div>
        `;
    });
}

function initFinanzenChart() {
    const canvas = document.getElementById('finanzenChart');
    if (!canvas || canvas.dataset.initialized) return;
    canvas.dataset.initialized = 'true';

    const ctx = canvas.getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Aug', 'Sep', 'Okt', 'Nov', 'Dez', 'Jan'],
            datasets: [{
                label: 'Einnahmen',
                data: [12400, 15800, 13200, 16900, 14500, 18450],
                backgroundColor: [
                    'rgba(102,126,234,0.7)',
                    'rgba(102,126,234,0.7)',
                    'rgba(102,126,234,0.7)',
                    'rgba(102,126,234,0.7)',
                    'rgba(102,126,234,0.7)',
                    'rgba(67,233,123,0.8)'
                ],
                borderRadius: 8,
                borderSkipped: false
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { display: false } },
            scales: {
                x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#8892b0' } },
                y: {
                    grid: { color: 'rgba(255,255,255,0.05)' },
                    ticks: { color: '#8892b0', callback: v => v.toLocaleString('de-DE') + '€' }
                }
            }
        }
    });
}

// ===== MODAL =====
function showNeuerAuftrag() {
    document.getElementById('neuerAuftragModal').classList.add('active');
}

function closeModal(id) {
    document.getElementById(id).classList.remove('active');
}

function kiAuftragErstellen() {
    const kunde = document.getElementById('neuerAuftragKunde').value;
    const problem = document.getElementById('neuerAuftragProblem').value;

    if (!problem.trim()) {
        showToast('Bitte Problem beschreiben', 'warning');
        return;
    }

    closeModal('neuerAuftragModal');
    showLoading('KI analysiert Auftrag...');

    setTimeout(() => {
        hideLoading();
        showToast('✅ KI-Auftrag erfolgreich erstellt!', 'success');

        // Neuen Auftrag zur Liste hinzufügen
        const neuerAuftrag = {
            id: `AUF-2024-00${APP_DATA.auftraege.length + 1}`,
            kunde: kunde || 'Neuer Kunde',
            kundeAvatar: '👤',
            problem: problem,
            gewerk: document.getElementById('neuerAuftragGewerk').value,
            dringlichkeit: document.getElementById('neuerAuftragDringlichkeit').value.toLowerCase(),
            status: 'neu',
            adresse: 'Wird ermittelt',
            datum: new Date().toISOString().split('T')[0],
            uhrzeit: '12:00',
            kiScore: Math.floor(Math.random() * 20) + 75,
            geschaetzteZeit: '1-2h',
            geschaetzterPreis: '100€ - 250€'
        };
        APP_DATA.auftraege.unshift(neuerAuftrag);
        renderAuftraege();
        renderDashboardAuftraege();
    }, 2000);
}

// ===== TOAST =====
function showToast(message, type = 'info', duration = 3500) {
    const container = document.getElementById('toastContainer');
    const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span>${icons[type]}</span><span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'toastIn 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
    }, duration);
}

// ===== LOADING =====
function showLoading(text = 'KI analysiert...') {
    document.getElementById('loadingText').textContent = text;
    document.getElementById('loadingOverlay').classList.add('active');
}

function hideLoading() {
    document.getElementById('loadingOverlay').classList.remove('active');
}

// ===== NOTIFICATIONS =====
document.getElementById('notifBtn').addEventListener('click', () => {
    showToast('4 neue KI-Empfehlungen vorhanden', 'info');
});

// ===== DIKTAT =====
function startDiktat() {
    navigateTo('ki-analyse');
    setTimeout(() => {
        showToast('🎙️ Diktat-Modus: Sprich jetzt...', 'info');
        document.getElementById('micBtn').classList.add('active');
        setTimeout(() => {
            document.getElementById('micBtn').classList.remove('active');
            document.getElementById('problemInput').value = 'Rohrleitung im Badezimmer erneuert. Siphon gewechselt. System auf Dichtheit geprüft. Alles OK.';
            showToast('✅ Diktat aufgenommen!', 'success');
        }, 3000);
    }, 300);
}

function erstelleAngebot() {
    navigateTo('ki-analyse');
    setTimeout(() => {
        document.getElementById('problemInput').value = 'Komplette Badsanierung: Dusche, WC, Waschbecken, 8m²';
        analyseStarten();
    }, 300);
}

// ===== HELPER =====
function getDringlichkeitColor(level) {
    const colors = { hoch: '#f5576c', mittel: '#fee140', niedrig: '#43e97b', notfall: '#f5576c' };
    return colors[level] || '#8892b0';
}

function getGewerk(gewerk) {
    const map = { 'SHK': 'gewerk-shk', 'Elektro': 'gewerk-elektro', 'Maler': 'gewerk-maler', 'Dachdecker': 'gewerk-dachdecker' };
    return map[gewerk] || 'gewerk-shk';
}

// Schließe Modal bei Klick außerhalb
document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            overlay.classList.remove('active');
        }
    });
});