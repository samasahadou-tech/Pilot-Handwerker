// ============================================
// KI CHAT ASSISTENT
// ============================================

let chatMikrofon = false;

function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const text = input.value.trim();
    if (!text) return;

    addUserMessage(text);
    input.value = '';

    showTyping();

    const antwortZeit = 1200 + Math.random() * 800;
    setTimeout(() => {
        removeTyping();
        const antwort = generateAIResponse(text);
        addAIMessage(antwort);
    }, antwortZeit);
}

function handleChatKey(event) {
    if (event.key === 'Enter') sendChatMessage();
}

function sendSuggestion(text) {
    document.getElementById('chatInput').value = text;
    sendChatMessage();
}

function addUserMessage(text) {
    const container = document.getElementById('chatMessages');
    const msg = document.createElement('div');
    msg.className = 'message user';
    msg.innerHTML = `
        <div class="message-content">${text}</div>
        <div class="message-avatar">👷</div>
    `;
    container.appendChild(msg);
    scrollChat();
}

function addAIMessage(text) {
    const container = document.getElementById('chatMessages');
    const msg = document.createElement('div');
    msg.className = 'message ai';

    // Markdown-ähnliches Formatting
    const formatted = text
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\n/g, '<br>')
        .replace(/•/g, '•');

    msg.innerHTML = `
        <div class="message-avatar">🤖</div>
        <div class="message-content">${formatted}</div>
    `;
    container.appendChild(msg);
    scrollChat();
}

function showTyping() {
    const container = document.getElementById('chatMessages');
    const typing = document.createElement('div');
    typing.className = 'message ai message-typing';
    typing.id = 'typingIndicator';
    typing.innerHTML = `
        <div class="message-avatar">🤖</div>
        <div class="message-content">
            <span class="typing-dot"></span>
            <span class="typing-dot"></span>
            <span class="typing-dot"></span>
        </div>
    `;
    container.appendChild(typing);
    scrollChat();
}

function removeTyping() {
    document.getElementById('typingIndicator')?.remove();
}

function scrollChat() {
    const container = document.getElementById('chatMessages');
    container.scrollTop = container.scrollHeight;
}

function generateAIResponse(eingabe) {
    const text = eingabe.toLowerCase();

    // Prüfe alle Trigger
    for (const antwort of APP_DATA.chatAntworten) {
        for (const trigger of antwort.trigger) {
            if (text.includes(trigger)) {
                return antwort.antwort;
            }
        }
    }

    // Generische Antworten
    if (text.includes('hallo') || text.includes('hi') || text.includes('guten')) {
        return `Hallo Thomas! 👋\n\nWie kann ich dir heute helfen?\n\nIch kann dir bei **Angeboten**, **Diagnosen**, **Preisschätzungen** und **technischen Fragen** rund ums Handwerk helfen.`;
    }

    if (text.includes('danke')) {
        return `Sehr gerne! 😊\n\nBrauche ich noch etwas von dir? Ich stehe jederzeit für Fragen zur Verfügung.`;
    }

    if (text.includes('auftrag') || text.includes('anfrage')) {
        const anzahl = APP_DATA.auftraege.filter(a => a.status === 'neu').length;
        return `Du hast aktuell **${anzahl} neue Aufträge** in der Warteschlange.\n\n🔴 Dringend: ${APP_DATA.auftraege.filter(a => a.dringlichkeit === 'hoch').length} Aufträge\n🟡 Mittel: ${APP_DATA.auftraege.filter(a => a.dringlichkeit === 'mittel').length} Aufträge\n\nSoll ich die Aufträge nach Priorität sortieren?`;
    }

    if (text.includes('umsatz') || text.includes('einnahmen') || text.includes('geld')) {
        return `Deine **aktuellen Finanzzahlen:**\n\n💰 Umsatz Januar: **18.450€**\n📈 Wachstum: **+12% vs. Dezember**\n📋 Offene Rechnungen: **3 Stück (2.127€)**\n\nDie beste Einnahmequelle war das Hotel Seeblick mit 18.400€ Jahresumsatz. Soll ich einen detaillierten Bericht erstellen?`;
    }

    if (text.includes('material') || text.includes('teile') || text.includes('bestell')) {
        return `📦 **Material-Status:**\n\nNiederiger Bestand:\n• Siphons 40mm: **2 Stück** (kritisch!)\n• Dichtungsringe Set: **5 Stück**\n• Kupferrohr 22mm: **3m**\n\nSoll ich automatisch eine Bestellung beim Großhändler auslösen?`;
    }

    if (text.includes('route') || text.includes('fahrt') || text.includes('weg')) {
        return `🗺️ **Optimierte Route für heute:**\n\n1. 09:00 - Schneider (Hauptstr. 12) 🔴\n2. 11:30 - Hoffmann (Rosenweg 5) → 3km\n3. 14:30 - Bauer (Waldstr. 8) → 8km\n\n**Gesamt: 18km · ca. 35min Fahrzeit**\n\nDiese Route spart dir 12km gegenüber der ursprünglichen Planung. Soll ich die Navigation starten?`;
    }

    // Standard-Antwort mit KI-Flair
    const standardAntworten = [
        `Das ist eine interessante Frage! Ich analysiere gerade relevante Daten...\n\nBasierend auf deinen bisherigen Aufträgen würde ich empfehlen:\n\n1. Die Anfrage genauer zu qualifizieren\n2. Fotos vom Problem anzufordern\n3. Einen Vorab-Kostenrahmen zu nennen\n\nSoll ich das für dich übernehmen?`,
        `Ich habe deine Anfrage analysiert. 🤖\n\nFür eine präzise Antwort benötige ich etwas mehr Kontext:\n• Um welches Gewerk geht es?\n• Gibt es Fotos vom Problem?\n• Wie dringend ist es?\n\nAlternativ kannst du mir einfach ein Foto schicken, dann analysiere ich es sofort!`,
        `Gute Frage! Ich habe ähnliche Fälle in deiner Auftragshistorie gefunden.\n\nDurchschnittliche Werte für vergleichbare Arbeiten:\n• Zeit: 2-3 Stunden\n• Material: 80-150€\n• Arbeitslohn: 120-180€\n\nSoll ich ein konkretes Angebot erstellen?`
    ];

    return standardAntworten[Math.floor(Math.random() * standardAntworten.length)];
}

function clearChat() {
    const container = document.getElementById('chatMessages');
    container.innerHTML = `
        <div class="message ai">
            <div class="message-avatar">🤖</div>
            <div class="message-content">
                <p>Chat geleert. Wie kann ich dir helfen? 😊</p>
            </div>
        </div>
    `;
}

function toggleChatMic() {
    chatMikrofon = !chatMikrofon;
    showToast(chatMikrofon ? '🎙️ Sprich jetzt...' : 'Mikrofon aus', chatMikrofon ? 'info' : 'warning');

    if (chatMikrofon) {
        setTimeout(() => {
            document.getElementById('chatInput').value = 'Was kostet eine Heizungswartung?';
            chatMikrofon = false;
            showToast('✅ Sprache erkannt!', 'success');
        }, 2500);
    }
}