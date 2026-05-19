// ============================================
// KUNDEN & KALENDER & RECHNUNGEN
// ============================================

function renderKunden() {
    const grid = document.getElementById('kundenGrid');
    if (!grid) return;

    grid.innerHTML = APP_DATA.kunden.map(k => `
        <div class="kunden-card" onclick="showToast('Kunde: ${k.name}', 'info')">
            <div class="kunden-avatar">${k.avatar}</div>
            <div class="kunden-name">${k.name}</div>
            <div class="kunden-adresse">📍 ${k.adresse}</div>
            <div class="kunden-stats">
                <div class="kunden-stat">
                    <strong>${k.auftraege}</strong>
                    Aufträge
                </div>
                <div class="kunden-stat">
                    <strong>${k.umsatz}</strong>
                    Umsatz
                </div>
                <div class="kunden-stat">
                    <strong>${k.bewertung}</strong>
                    Bewertung
                </div>
            </div>
        </div>
    `).join('');
}

function filterKunden(suche) {
    const grid = document.getElementById('kundenGrid');
    const gefiltert = APP_DATA.kunden.filter(k =>
        k.name.toLowerCase().includes(suche.toLowerCase()) ||
        k.adresse.toLowerCase().includes(suche.toLowerCase())
    );

    grid.innerHTML = gefiltert.map(k => `
        <div class="kunden-card">
            <div class="kunden-avatar">${k.avatar}</div>
            <div class="kunden-name">${k.name}</div>
            <div class="kunden-adresse">📍 ${k.adresse}</div>
            <div class="kunden-stats">
                <div class="kunden-stat">
                    <strong>${k.auftraege}</strong>
                    Aufträge
                </div>
                <div class="kunden-stat">
                    <strong>${k.umsatz}</strong>
                    Umsatz
                </div>
            </div>
        </div>
    `).join('');
}

function renderRechnungen() {
    const list = document.getElementById('rechnungenList');
    if (!list) return;

    list.innerHTML = APP_DATA.rechnungen.map(r => `
        <div class="rechnung-item">
            <div>
                <div class="rechnung-name">${r.kunde}</div>
                <div class="rechnung-date">📅 ${r.datum} · ${r.id}</div>
            </div>
            <div style="text-align: right">
                <div class="rechnung-amount">${r.betrag}</div>
                <span class="${r.status === 'offen' ? 'rechnung-status-offen' : ''}" 
                      style="${r.status === 'bezahlt' ? 'font-size:10px; color: var(--success)' : ''}">
                    ${r.status === 'offen' ? '⏳ Offen' : '✅ Bezahlt'}
                </span>
            </div>
        </div>
    `).join('');
}

// ===== KALENDER =====
let currentWeekOffset = 0;

function initKalender() {
    renderKalenderGrid();
}

function initKalenderView() {
    renderKalenderGrid();
}

function renderKalenderGrid() {
    const grid = document.getElementById('kalenderGrid');
    if (!grid) return;

    const tage = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
    const heute = new Date();
    const startDatum = new Date(heute);
    startDatum.setDate(heute.getDate() - heute.getDay() + 1 + (currentWeekOffset * 7));

    grid.innerHTML = tage.map((tag, i) => {
        const datum = new Date(startDatum);
        datum.setDate(startDatum.getDate() + i);
        const istHeute = datum.toDateString() === heute.toDateString();

        const events = APP_DATA.kalenderEvents.filter(e => e.tag === (i + 1));

        const eventsHtml = events.map(e => `
            <div class="kalender-event event-${e.typ}" onclick="showToast('${e.uhrzeit}: ${e.titel}', 'info')">
                ${e.uhrzeit} ${e.titel}
            </div>
        `).join('');

        return `
            <div class="kalender-day ${istHeute ? 'today' : ''}">
                <div class="kalender-day-header">
                    ${tag} ${datum.getDate()}.
                </div>
                <div class="kalender-day-body">
                    ${eventsHtml}
                    ${events.length === 0 ? '<div style="font-size: 10px; color: var(--text-muted); padding: 4px">Frei</div>' : ''}
                </div>
            </div>
        `;
    }).join('');

    document.getElementById('kalenderTitle').textContent =
        `KW ${getKalenderwoche(startDatum)} · ${startDatum.getDate()}.${startDatum.getMonth()+1}. - ${new Date(startDatum.getTime() + 6*24*60*60*1000).getDate()}.${startDatum.getMonth()+1}.`;
}

function getKalenderwoche(date) {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + 4 - (d.getDay() || 7));
    const yearStart = new Date(d.getFullYear(), 0, 1);
    return Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
}

function prevWeek() {
    currentWeekOffset--;
    renderKalenderGrid();
}

function nextWeek() {
    currentWeekOffset++;
    renderKalenderGrid();
}