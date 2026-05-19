// ============================================
// AUFTRÄGE MANAGEMENT
// ============================================

function renderAuftraege(filter = 'alle') {
    const tbody = document.getElementById('auftraegeTableBody');
    if (!tbody) return;

    let data = APP_DATA.auftraege;

    if (filter !== 'alle') {
        data = data.filter(a => {
            if (filter === 'dringend') return a.dringlichkeit === 'hoch' || a.status === 'dringend';
            return a.status === filter;
        });
    }

    tbody.innerHTML = data.map(a => `
        <tr>
            <td>
                <span style="font-family: monospace; font-size: 11px; color: var(--text-secondary)">${a.id}</span>
            </td>
            <td>
                <div style="display: flex; align-items: center; gap: 8px">
                    <span style="font-size: 20px">${a.kundeAvatar}</span>
                    <div>
                        <div style="font-weight: 600; font-size: 13px">${a.kunde}</div>
                        <div style="font-size: 11px; color: var(--text-secondary)">${a.adresse}</div>
                    </div>
                </div>
            </td>
            <td>
                <div style="font-size: 13px; max-width: 200px">${a.problem}</div>
                <div style="font-size: 11px; color: var(--text-secondary); margin-top: 2px">${a.uhrzeit} Uhr · ${a.datum}</div>
            </td>
            <td>
                <span class="gewerk-badge ${getGewerkClass(a.gewerk)}">${a.gewerk}</span>
            </td>
            <td>
                <span style="
                    color: ${getDringlichkeitFarbe(a.dringlichkeit)};
                    font-weight: 600;
                    font-size: 12px;
                    display: flex;
                    align-items: center;
                    gap: 4px;
                ">
                    ${getDringlichkeitIcon(a.dringlichkeit)} ${capitalizeFirst(a.dringlichkeit)}
                </span>
                <div style="font-size: 11px; color: var(--text-secondary); margin-top: 2px">${a.geschaetzteZeit || ''}</div>
            </td>
            <td>
                <span class="auftrag-status ${getStatusClass(a.status)}">${getStatusLabel(a.status)}</span>
            </td>
            <td>
                <div class="ki-score">
                    <div class="ki-score-bar">
                        <div class="ki-score-fill" style="width: ${a.kiScore}%"></div>
                    </div>
                    <span style="font-size: 11px; font-weight: 700">${a.kiScore}%</span>
                </div>
            </td>
            <td>
                <button class="action-btn" onclick="auftragAkzeptieren('${a.id}')">✅ Annehmen</button>
                <button class="action-btn" onclick="auftragDetails('${a.id}')">📋 Details</button>
                <button class="action-btn danger" onclick="auftragAblehnen('${a.id}')">✕</button>
            </td>
        </tr>
    `).join('');

    // Filter Buttons
    initFilterButtons();
}

function initFilterButtons() {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderAuftraege(btn.dataset.filter);
        });
    });
}

function auftragAkzeptieren(id) {
    const auftrag = APP_DATA.auftraege.find(a => a.id === id);
    if (auftrag) {
        auftrag.status = 'aktiv';
        renderAuftraege();
        renderDashboardAuftraege();
        showToast(`✅ Auftrag ${id} angenommen!`, 'success');
    }
}

function auftragDetails(id) {
    const a = APP_DATA.auftraege.find(a => a.id === id);
    if (!a) return;

    const material = a.materialien ? a.materialien.map(m => `<li>• ${m}</li>`).join('') : '';

    showToast(`
        <div>
            <strong>${a.kunde}</strong><br>
            ${a.problem}<br>
            Geschätzt: ${a.geschaetzterPreis || 'k.A.'}<br>
            Zeit: ${a.geschaetzteZeit || 'k.A.'}
        </div>
    `, 'info', 5000);
}

function auftragAblehnen(id) {
    if (confirm(`Auftrag ${id} wirklich ablehnen?`)) {
        APP_DATA.auftraege = APP_DATA.auftraege.filter(a => a.id !== id);
        renderAuftraege();
        showToast(`Auftrag ${id} abgelehnt`, 'warning');
    }
}

// Helper Functions
function getGewerkClass(gewerk) {
    const map = { 'SHK': 'gewerk-shk', 'Elektro': 'gewerk-elektro', 'Maler': 'gewerk-maler', 'Dachdecker': 'gewerk-dachdecker' };
    return map[gewerk] || 'gewerk-shk';
}

function getDringlichkeitFarbe(level) {
    const map = { 'hoch': '#f5576c', 'mittel': '#fee140', 'niedrig': '#43e97b', 'notfall': '#f5576c' };
    return map[level] || '#8892b0';
}

function getDringlichkeitIcon(level) {
    const map = { 'hoch': '🔴', 'mittel': '🟡', 'niedrig': '🟢', 'notfall': '🚨' };
    return map[level] || '⚪';
}

function capitalizeFirst(str) {
    return str ? str.charAt(0).toUpperCase() + str.slice(1) : '';
}