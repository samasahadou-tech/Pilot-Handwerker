// ============================================
// DASHBOARD RENDERING
// ============================================

function renderDashboard() {
    renderDashboardAuftraege();
    renderKiEmpfehlungen();
}

function renderDashboardAuftraege() {
    const container = document.getElementById('dashboardAuftraege');
    if (!container) return;

    const heute = APP_DATA.auftraege.slice(0, 4);
    container.innerHTML = heute.map(a => `
        <div class="auftrag-item" onclick="showAuftragDetail('${a.id}')">
            <div class="auftrag-priority ${getPriorityClass(a.dringlichkeit)}"></div>
            <div style="font-size: 24px">${a.kundeAvatar}</div>
            <div class="auftrag-info">
                <div class="auftrag-name">${a.kunde}</div>
                <div class="auftrag-desc">${a.problem}</div>
                <div class="auftrag-time">🕐 ${a.uhrzeit} Uhr · ${a.adresse.split(',')[0]}</div>
            </div>
            <div>
                <span class="auftrag-status ${getStatusClass(a.status)}">${getStatusLabel(a.status)}</span>
                <div style="font-size: 11px; color: var(--text-secondary); margin-top: 4px; text-align: right">
                    KI: ${a.kiScore}%
                </div>
            </div>
        </div>
    `).join('');
}

function renderKiEmpfehlungen() {
    const container = document.getElementById('kiEmpfehlungen');
    if (!container) return;

    container.innerHTML = APP_DATA.kiEmpfehlungen.map(e => `
        <div class="notif-item">
            <div class="notif-icon" style="background: ${e.farbe}">${e.icon}</div>
            <div class="notif-text">
                <div class="notif-title">${e.titel}</div>
                <div class="notif-desc">${e.text}</div>
            </div>
        </div>
    `).join('');
}

function getPriorityClass(dringlichkeit) {
    const map = { 'hoch': 'priority-high', 'mittel': 'priority-medium', 'niedrig': 'priority-low', 'notfall': 'priority-high' };
    return map[dringlichkeit] || 'priority-low';
}

function getStatusClass(status) {
    const map = { 'neu': 'status-neu', 'aktiv': 'status-aktiv', 'abgeschlossen': 'status-abgeschlossen', 'dringend': 'status-dringend' };
    return map[status] || 'status-neu';
}

function getStatusLabel(status) {
    const map = { 'neu': 'Neu', 'aktiv': '● Aktiv', 'abgeschlossen': 'Fertig', 'dringend': '🔴 Dringend' };
    return map[status] || status;
}

function showAuftragDetail(id) {
    const auftrag = APP_DATA.auftraege.find(a => a.id === id);
    if (!auftrag) return;

    showToast(`📋 Auftrag ${auftrag.id}: ${auftrag.kunde}`, 'info');
    navigateTo('auftraege');
}