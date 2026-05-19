// ============================================
// KI ANALYSE ENGINE (Simuliert)
// ============================================

let analyseAktiv = false;
let mikrofon = false;

function toggleMic() {
    mikrofon = !mikrofon;
    const btn = document.getElementById('micBtn');
    btn.classList.toggle('active', mikrofon);

    if (mikrofon) {
        showToast('🎙️ Mikrofon aktiv - Sprich jetzt...', 'info');
        // Simulate speech input
        setTimeout(() => {
            if (mikrofon) {
                const texte = [
                    'Heizung macht Geräusche und zeigt Fehlercode',
                    'Wasser läuft unter der Spüle raus',
                    'Badezimmer komplett renovieren'
                ];
                document.getElementById('problemInput').value = texte[Math.floor(Math.random() * texte.length)];
                toggleMic();
                showToast('✅ Sprache erkannt!', 'success');
            }
        }, 3000);
    } else {
        showToast('Mikrofon deaktiviert', 'info');
    }
}

function analyseStarten() {
    const eingabe = document.getElementById('problemInput').value;
    if (!eingabe.trim()) {
        showToast('Bitte Problem beschreiben oder Foto hochladen', 'warning');
        return;
    }

    showLoading('KI analysiert Problem...');

    setTimeout(() => {
        hideLoading();
        const ergebnis = kiAnalyse(eingabe);
        zeigeAnalyseErgebnis(ergebnis);
    }, 2200);
}

function kiAnalyse(text) {
    const textLower = text.toLowerCase();

    if (textLower.includes('heizung') || textLower.includes('fehlercode') || textLower.includes('warm')) {
        return { ...APP_DATA.kiAntworten.heizung, eingabe: text };
    } else if (textLower.includes('wasser') || textLower.includes('tropft') || textLower.includes('leck') || textLower.includes('spüle')) {
        return { ...APP_DATA.kiAntworten.wasser, eingabe: text };
    } else if (textLower.includes('bad') || textLower.includes('renovier') || textLower.includes('sanierung')) {
        return { ...APP_DATA.kiAntworten.bad, eingabe: text };
    } else {
        return { ...APP_DATA.kiAntworten.default, eingabe: text };
    }
}

function zeigeAnalyseErgebnis(result) {
    const container = document.getElementById('analyseResult');
    const content = document.getElementById('analyseContent');

    // Konfidenz-Balken
    document.getElementById('confidenceFill').style.width = result.konfidenz + '%';
    document.getElementById('confidenceText').textContent = result.konfidenz + '%';

    // Ursachen HTML
    const ursachenHtml = result.ursachen.map(u => `
        <span style="display: inline-block; background: rgba(102,126,234,0.1); color: var(--primary);
              padding: 4px 10px; border-radius: 20px; font-size: 11px; margin: 3px; font-weight: 500">
            ${u}
        </span>
    `).join('');

    // Materialien HTML
    const materialHtml = result.materialien.map(m => `
        <span style="display: inline-block; background: rgba(67,233,123,0.1); color: var(--success);
              padding: 4px 10px; border-radius: 20px; font-size: 11px; margin: 3px; font-weight: 500">
            📦 ${m}
        </span>
    `).join('');

    content.innerHTML = `
        <div class="analyse-result-item">
            <div class="result-icon" style="background: rgba(102,126,234,0.15)">🔧</div>
            <div>
                <div class="result-label">Erkanntes Gewerk</div>
                <div class="result-value">${result.gewerk}</div>
            </div>
        </div>

        <div class="analyse-result-item">
            <div class="result-icon" style="background: rgba(240,147,251,0.15)">🎯</div>
            <div>
                <div class="result-label">Problem-Klassifikation</div>
                <div class="result-value">${result.problem}</div>
            </div>
        </div>

        <div class="analyse-result-item">
            <div class="result-icon" style="background: rgba(245,87,108,0.15)">⚡</div>
            <div style="width: 100%">
                <div class="result-label">Dringlichkeit: <strong style="color: ${getDringlichkeitFarbe2(result.dringlichkeit)}">${result.dringlichkeitText}</strong></div>
                <div class="dringlichkeit-bar" style="margin-top: 8px; width: 200px">
                    <div class="dringlichkeit-marker" id="dringlichkeitMarker" style="left: 0%"></div>
                </div>
            </div>
        </div>

        <div class="analyse-result-item" style="flex-direction: column; align-items: flex-start">
            <div class="result-label" style="margin-bottom: 8px">🔍 Mögliche Ursachen</div>
            <div>${ursachenHtml}</div>
        </div>

        <div class="analyse-result-item" style="flex-direction: column; align-items: flex-start">
            <div class="result-label" style="margin-bottom: 8px">📦 Empfohlenes Material</div>
            <div>${materialHtml}</div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 4px">
            <div class="analyse-result-item">
                <div class="result-icon" style="background: rgba(79,172,254,0.15)">⏱️</div>
                <div>
                    <div class="result-label">Geschätzte Zeit</div>
                    <div class="result-value">${result.zeit}</div>
                </div>
            </div>
            <div class="analyse-result-item">
                <div class="result-icon" style="background: rgba(67,233,123,0.15)">💶</div>
                <div>
                    <div class="result-label">Preisrahmen</div>
                    <div class="result-value">${result.preis}</div>
                </div>
            </div>
        </div>
    `;

    container.style.display = 'block';
    container.scrollIntoView({ behavior: 'smooth' });

    // Dringlichkeitsmarker animieren
    setTimeout(() => {
        const marker = document.getElementById('dringlichkeitMarker');
        if (marker) marker.style.left = result.dringlichkeit + '%';
    }, 500);

    showToast(`🤖 KI-Analyse abgeschlossen (${result.konfidenz}% Konfidenz)`, 'success');
}

function getDringlichkeitFarbe2(percent) {
    if (percent >= 75) return '#f5576c';
    if (percent >= 50) return '#fee140';
    return '#43e97b';
}

function auftragErstellen() {
    showLoading('Erstelle Auftrag...');
    setTimeout(() => {
        hideLoading();
        showToast('✅ Auftrag automatisch erstellt!', 'success');
        setTimeout(() => navigateTo('auftraege'), 1000);
    }, 1500);
}

function angebotErstellen() {
    showLoading('Erstelle Angebot...');
    setTimeout(() => {
        hideLoading();
        showToast('📄 Angebot als PDF bereit!', 'success');
    }, 1800);
}

function resetAnalyse() {
    document.getElementById('analyseResult').style.display = 'none';
    document.getElementById('problemInput').value = '';
    document.getElementById('confidenceFill').style.width = '0%';
}

// Drag & Drop für Upload
const uploadArea = document.getElementById('uploadArea');
if (uploadArea) {
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = 'var(--primary)';
        uploadArea.style.background = 'rgba(102,126,234,0.05)';
    });

    uploadArea.addEventListener('dragleave', () => {
        uploadArea.style.borderColor = 'var(--border)';
        uploadArea.style.background = 'none';
    });

    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.style.borderColor = 'var(--border)';

        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleFileUpload(files[0]);
        }
    });
}

document.getElementById('fileInput')?.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
        handleFileUpload(e.target.files[0]);
    }
});

function handleFileUpload(file) {
    showToast(`📸 Datei: ${file.name} hochgeladen`, 'success');
    showLoading('KI analysiert Bild...');

    setTimeout(() => {
        hideLoading();
        document.getElementById('problemInput').value = 'Wasserfleck an der Decke erkannt, möglicher Rohrbruch';
        showToast('🤖 Bild analysiert! Problem erkannt.', 'success');
        analyseStarten();
    }, 2500);
}
