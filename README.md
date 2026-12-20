# SKILL. — Become Someone

Ein charaktergetriebenes Life-RPG in Ashford. Fähigkeiten entstehen durch Handlungen; Talententscheidungen verändern Aktivitäten und Möglichkeiten dauerhaft.

## Version 0.2 — Talentatlas
- Talentbaum als Startseite mit acht farblich unterscheidbaren Zweigen und 40 Talentknoten (maximal 24 pro Spielstand)
- Pro Zweig eine Grundlage, zwei alternative Spezialisierungen und zwei zugehörige Meisterschaften
- Zwei Startpunkte, danach ein Talentpunkt je Fähigkeitsaufstieg; Spezialisierungen schließen den Gegenpfad dauerhaft aus und erfordern Bestätigung
- Tap auf dem Smartphone, Hover und Klick am Desktop zeigen Voraussetzungen, Kosten, Vorteile und Konsequenzen
- 34 Aktivitäten, davon 16 erst durch Meisterschaften freischaltbar; tatsächliche Änderungen an XP, Lohn, Zeit, Energie, Kosten, Hunger und Ruf
- Bestehende Stadtviertel, Begegnungen, Karrierepfade, Tagesablauf und Chronik bleiben erhalten
- Browserlokale Spielstände aus 0.1 werden übernommen

## Starten
`index.html` in einem Browser öffnen. Für Cloudflare Pages: Repository verbinden, Framework None, kein Build-Befehl, Ausgabeverzeichnis `.`. Alternativ einen statischen Webserver nutzen. Keine API-Schlüssel erforderlich.

## Tests
JavaScript-Simulation: alle 16 Spezialisierungs-/Meisterschaftspfade, gegenseitige Ausschlüsse, Spezialaktivitäten, Energie- und XP-Modifikatoren und Übernahme alter Spielstände geprüft. Ein visueller Test in Safari/Chrome und die Live-Deployment-Prüfung stehen aus.

Die Balance ist vorläufig. Die Stadt bleibt eine textbasierte Simulation; dynamische NPC-Beziehungen und komplexere langfristige Weltfolgen sind nächste Entwicklungsschritte.
