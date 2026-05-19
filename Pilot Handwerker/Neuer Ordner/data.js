// ============================================
// HANDWERKPILOT AI - DEMO DATA
// ============================================

const APP_DATA = {

    auftraege: [
        {
            id: "AUF-2024-001",
            kunde: "Maria Schneider",
            kundeAvatar: "👩",
            problem: "Heizung fällt aus, Fehlercode E3",
            gewerk: "SHK",
            dringlichkeit: "hoch",
            status: "dringend",
            adresse: "Hauptstr. 12, München",
            datum: "2024-01-15",
            uhrzeit: "09:00",
            kiScore: 94,
            geschaetzteZeit: "2-3h",
            geschaetzterPreis: "280-420€",
            beschreibung: "Viessmann Vitopend 100, Baujahr 2018. Gerät startet nicht mehr, zeigt Fehlercode E3. Wasser kalt, alle Heizkörper betroffen.",
            materialien: ["Druckausdehnungsgefäß", "Zündtrafo prüfen", "Entstörknopf"]
        },
        {
            id: "AUF-2024-002",
            kunde: "Peter Hoffmann",
            kundeAvatar: "👨",
            problem: "Undichte Stelle unter Küchenspüle",
            gewerk: "SHK",
            dringlichkeit: "mittel",
            status: "aktiv",
            adresse: "Rosenweg 5, München",
            datum: "2024-01-15",
            uhrzeit: "11:30",
            kiScore: 87,
            geschaetzteZeit: "1h",
            geschaetzterPreis: "80-120€",
            beschreibung: "Tropft seit gestern Abend. Unter der Spüle nass. Geruch nach Schimmel möglich.",
            materialien: ["Siphon 40mm", "Dichtungsgummi-Set"]
        },
        {
            id: "AUF-2024-003",
            kunde: "Familie Weber",
            kundeAvatar: "👨‍👩‍👧",
            problem: "Badezimmer-Renovierung komplett",
            gewerk: "SHK",
            dringlichkeit: "niedrig",
            status: "neu",
            adresse: "Bergstr. 22, München",
            datum: "2024-01-18",
            uhrzeit: "13:00",
            kiScore: 76,
            geschaetzteZeit: "3-5 Tage",
            geschaetzterPreis: "4.500-7.200€",
            beschreibung: "Komplette Badsanierung. Neue Dusche, Waschbecken, WC. Ca. 8m². Fliesen vorhanden.",
            materialien: ["Duscharmatur", "Waschbecken", "WC-Set", "Rohre", "Wandventile"]
        },
        {
            id: "AUF-2024-004",
            kunde: "Dr. Klaus Bauer",
            kundeAvatar: "🧑‍⚕️",
            problem: "Wasserfleck an Decke",
            gewerk: "SHK",
            dringlichkeit: "hoch",
            status: "neu",
            adresse: "Waldstr. 8, Grünwald",
            datum: "2024-01-15",
            uhrzeit: "14:30",
            kiScore: 91,
            geschaetzteZeit: "2-4h",
            geschaetzterPreis: "200-350€",
            beschreibung: "Nasser Fleck an Decke wächst. Wohnung darüber hat gestern geduscht. Rohrbruch vermutet.",
            materialien: ["Leckage-Spray", "Kupferrohr 22mm", "Lötset"]
        },
        {
            id: "AUF-2024-005",
            kunde: "Bäckerei Müller GmbH",
            kundeAvatar: "🏪",
            problem: "Heißwasserboiler defekt",
            gewerk: "SHK",
            dringlichkeit: "hoch",
            status: "aktiv",
            adresse: "Marktplatz 1, München",
            datum: "2024-01-15",
            uhrzeit: "16:00",
            kiScore: 88,
            geschaetzteZeit: "3-4h",
            geschaetzterPreis: "450-680€",
            beschreibung: "Gewerblicher Boiler 200L defekt. Betrieb kann kein warmes Wasser nutzen. Notfall für Reinigung.",
            materialien: ["Boiler 200L Ariston", "Sicherheitsventil", "Ausdehnungsgefäß"]
        }
    ],

    kunden: [
        { id: "K001", name: "Maria Schneider", avatar: "👩", adresse: "Hauptstr. 12, München", auftraege: 8, umsatz: "3.240€", bewertung: "⭐ 5.0" },
        { id: "K002", name: "Peter Hoffmann", avatar: "👨", adresse: "Rosenweg 5, München", auftraege: 3, umsatz: "780€", bewertung: "⭐ 4.8" },
        { id: "K003", name: "Familie Weber", avatar: "👨‍👩‍👧", adresse: "Bergstr. 22, München", auftraege: 1, umsatz: "6.400€", bewertung: "⭐ 5.0" },
        { id: "K004", name: "Dr. Klaus Bauer", avatar: "🧑‍⚕️", adresse: "Waldstr. 8, Grünwald", auftraege: 5, umsatz: "1.890€", bewertung: "⭐ 4.9" },
        { id: "K005", name: "Bäckerei Müller", avatar: "🏪", adresse: "Marktplatz 1, München", auftraege: 12, umsatz: "8.760€", bewertung: "⭐ 4.7" },
        { id: "K006", name: "Anna Huber", avatar: "👩‍💼", adresse: "Bahnhofstr. 33, München", auftraege: 2, umsatz: "340€", bewertung: "⭐ 5.0" },
        { id: "K007", name: "Thomas Fischer", avatar: "👨‍🔧", adresse: "Industriestr. 7, München", auftraege: 6, umsatz: "2.100€", bewertung: "⭐ 4.6" },
        { id: "K008", name: "Hotel Seeblick", avatar: "🏨", adresse: "Seestr. 45, Starnberg", auftraege: 24, umsatz: "18.400€", bewertung: "⭐ 4.9" }
    ],

    rechnungen: [
        { id: "RE-2024-089", kunde: "Bäckerei Müller", betrag: "567€", datum: "15.01.2024", status: "offen" },
        { id: "RE-2024-088", kunde: "Hotel Seeblick", betrag: "1.240€", datum: "14.01.2024", status: "offen" },
        { id: "RE-2024-087", kunde: "Dr. Klaus Bauer", betrag: "320€", datum: "13.01.2024", status: "offen" },
        { id: "RE-2024-086", kunde: "Maria Schneider", betrag: "89€", datum: "12.01.2024", status: "bezahlt" },
        { id: "RE-2024-085", kunde: "Familie Weber", betrag: "6.400€", datum: "10.01.2024", status: "bezahlt" }
    ],

    kiEmpfehlungen: [
        {
            icon: "🔴",
            titel: "Notfall erkannt",
            text: "Auftrag AUF-2024-001 hat hohe Dringlichkeit. Sofortige Bearbeitung empfohlen.",
            farbe: "rgba(245,87,108,0.1)"
        },
        {
            icon: "💡",
            titel: "Upselling-Chance",
            text: "Familie Weber: Nach Bad-Renovierung Heizungscheck anbieten. +€ 280 Potenzial.",
            farbe: "rgba(254,241,64,0.1)"
        },
        {
            icon: "📦",
            titel: "Material nachbestellen",
            text: "Siphons 40mm fast aufgebraucht. 2 Aufträge benötigen dieses Material.",
            farbe: "rgba(79,172,254,0.1)"
        },
        {
            icon: "⚡",
            titel: "Route optimiert",
            text: "Heute 3 Aufträge nahe beieinander. Optimale Reihenfolge: 001 → 002 → 004.",
            farbe: "rgba(67,233,123,0.1)"
        }
    ],

    kalenderEvents: [
        { tag: 1, uhrzeit: "09:00", titel: "Heizung Schneider", typ: "notfall" },
        { tag: 1, uhrzeit: "11:30", titel: "Spüle Hoffmann", typ: "shk" },
        { tag: 1, uhrzeit: "14:30", titel: "Wasserfleck Bauer", typ: "shk" },
        { tag: 2, uhrzeit: "08:00", titel: "Boiler Bäckerei", typ: "shk" },
        { tag: 2, uhrzeit: "13:00", titel: "Wartung Hotel", typ: "elektro" },
        { tag: 3, uhrzeit: "10:00", titel: "Bad Weber Tag 1", typ: "shk" },
        { tag: 4, uhrzeit: "10:00", titel: "Bad Weber Tag 2", typ: "shk" },
        { tag: 5, uhrzeit: "09:00", titel: "Jahreswartung Fischer", typ: "shk" }
    ],

    chartData: {
        umsatz: {
            labels: ["Aug", "Sep", "Okt", "Nov", "Dez", "Jan"],
            data: [12400, 15800, 13200, 16900, 14500, 18450]
        },
        auftraege: {
            labels: ["Aug", "Sep", "Okt", "Nov", "Dez", "Jan"],
            data: [38, 44, 41, 52, 43, 47]
        },
        gewerk: {
            labels: ["Heizung", "Sanitär", "Klima", "Wartung", "Sonstiges"],
            data: [35, 30, 15, 15, 5],
            colors: ["#667eea", "#f093fb", "#4facfe", "#43e97b", "#fee140"]
        }
    },

    kiAntworten: {
        "heizung": {
            gewerk: "Sanitär, Heizung & Klima (SHK)",
            problem: "Heizungsausfall / Funktionsstörung",
            dringlichkeit: 85,
            dringlichkeitText: "Hoch",
            ursachen: ["Defekter Brenner / Zündung", "Druckabfall im System", "Fehlercode deutet auf Sicherheitsabschaltung", "Ausdehnungsgefäß defekt"],
            materialien: ["Zündtrafo", "Druckausdehnungsgefäß 12L", "Entlüftungsventile", "Manometer"],
            zeit: "2-3 Stunden",
            preis: "180€ - 420€",
            konfidenz: 91
        },
        "wasser": {
            gewerk: "Sanitär & Installation",
            problem: "Wasseraustritt / Leckage",
            dringlichkeit: 70,
            dringlichkeitText: "Mittel-Hoch",
            ursachen: ["Defekte Dichtung am Siphon", "Rissige Muffe", "Lose Verbindung", "Korrosion an Kupferrohr"],
            materialien: ["Siphon 40mm / 50mm", "Dichtungssatz", "Teflon-Band", "Leckage-Finder Spray"],
            zeit: "1-2 Stunden",
            preis: "80€ - 180€",
            konfidenz: 87
        },
        "bad": {
            gewerk: "Sanitär & Installation",
            problem: "Badezimmer-Renovierung",
            dringlichkeit: 20,
            dringlichkeitText: "Niedrig",
            ursachen: ["Planung nach Kundenwunsch"],
            materialien: ["Duscharmatur", "Waschbecken + Siphon", "WC-Garnitur", "Flächenabdichtung", "Wandventile"],
            zeit: "3-5 Werktage",
            preis: "3.500€ - 7.500€",
            konfidenz: 78
        },
        "default": {
            gewerk: "Wird nach Analyse bestimmt",
            problem: "Technisches Problem erkannt",
            dringlichkeit: 50,
            dringlichkeitText: "Mittel",
            ursachen: ["Weitere Informationen werden benötigt", "Vor-Ort-Begutachtung empfohlen"],
            materialien: ["Nach Diagnose"],
            zeit: "1-3 Stunden",
            preis: "100€ - 300€",
            konfidenz: 65
        }
    },

    chatAntworten: [
        {
            trigger: ["heizung", "wartung", "kosten"],
            antwort: `Eine **Heizungswartung** kostet bei uns:\n\n💰 Einfache Wartung: **79€ - 129€**\n💰 Vollwartung mit Protokoll: **149€ - 229€**\n💰 Notdienst (Abend/WE): **+ 80€ Zuschlag**\n\nInkludiert sind: Sichtprüfung, Brennereinstellung, Abgasmessung und Dichtheitsprüfung. Soll ich direkt einen Termin vorschlagen?`
        },
        {
            trigger: ["angebot", "bad", "badezimmer", "renovierung"],
            antwort: `Ich erstelle einen **Angebots-Entwurf** für die Badezimmer-Renovierung:\n\n📋 **Vorläufige Kalkulation (8m²):**\n- Demontage & Entsorgung: **350€**\n- Installation Dusche: **680€**\n- Waschbecken montieren: **240€**\n- WC montieren: **280€**\n- Rohrleitungen: **420€**\n- Material: **1.200€**\n\n**Gesamt: ca. 3.170€ + MwSt.**\n\n⚠️ Ohne Fliesenarbeiten. Soll ich das als PDF-Angebot exportieren?`
        },
        {
            trigger: ["fehlercode", "e3", "viessmann"],
            antwort: `**Viessmann Fehlercode E3** bedeutet:\n\n🔴 **Brennerstörung / Sicherheitsabschaltung**\n\nMögliche Ursachen:\n1. Keine Zündung (Elektroden verschlissen)\n2. Gasventil nicht öffnend\n3. Flammensensor defekt\n\n✅ **Sofortmaßnahme:** Entstörknopf 3x drücken\n✅ **Falls bleibt:** Zündtrafo prüfen (ca. 120€ Teil)\n\nSoll ich für diesen Fehler einen Notdienst-Auftrag erstellen?`
        }
    ]
};