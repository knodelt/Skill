# SKILL. — Der Fall des Depots
Phase 1 / South End. Eine frei begehbare Canvas-Stadt, kein Dashboard.

## Start
Im Repo-Ordner `python3 -m http.server 8000`, dann http://localhost:8000. Cloudflare Pages: Framework None, kein Build, Ausgabeverzeichnis `.`. Keine Abhängigkeiten oder Schlüssel.

## Steuerung
WASD/Pfeile, Mausklick zum Gehen (direkter Weg, keine Wegfindung) oder Touch-Joystick; E/Handeln in der Nähe, P/Handy, T/Talentatlas. F2 Debug, F3 Testkonsole. Spielstand automatisch und exportierbar.

## Erste Handlung
Ivo → Mara → Eli → Depot → Abrechnung → Mara. Erledige begehbare Trainingsaufträge bei Ivo, Mara und Eli (Kisten transportieren, Nachbarn ansprechen, Lampen untersuchen); persönliche Lektionen sind ab Vertrauen 3 verfügbar. Trainiere bei den drei Mentoren, investiere Punkte im Talentatlas, prüfe die Chancen am Zugang. Vier Wege, darunter ein garantierter offizieller Besuch mit Nachteil. Scheitern verändert Verletzung, Heat, Schulden oder Beziehungen, aber führt immer weiter. Elf NPCs bewegen sich auf zeitabhängigen Wegen. Bank zur Erholung, Handy für Karte, Notizen und Save.

## Teststand
32 Kombinationen aus vier Startprofilen, vier Wegen und zwei Würfen sowie drei Skillkurven und Spezialisierungsausschlüsse in JavaScript simuliert. `npm test` enthält zusätzlich NPC-Wege, Kollision, Save-Roundtrip und drei Trainingsabläufe; Das Testskript wurde mit dem hochgeladenen Modulcode in einer JavaScript-Laufzeit ausgeführt (Assertionen äquivalent ersetzt); der direkte Node-CLI-Aufruf und Browser-/Gerätetests sind noch nicht bestätigt. Zielwert 60 FPS ist nicht gemessen. Keine Live-Deployment-Prüfung.

## Grenzen
Nur South End, 3 aktive Skillzweige, 9 Talente. Die übrigen fünf Skills sind im Save modelliert. NPC-Routinen sind zeitabhängige Wegpunkte, noch kein autonomes soziales System. Die Depot-Anhörung, Fraktionen, komplexe Wirtschaft, Heists und übrige Viertel folgen später. Alte Text-RPG-Saves bleiben unverändert, werden nicht in die neue Welt importiert. WebAudio und Vibration abhängig vom Browser.

Der direkte, automatisiert gesteuerte Weg bis zum Gate ohne Training benötigt 6,7 Sekunden reine Bewegung bzw. 17,1 simulierte Spielminuten inklusive Gesprächen. Das ist keine menschliche Spielzeitmessung. Der 15-Minuten-Zielwert des Vertical Slice ist noch nicht bestätigt; Umfang und Pacing müssen im echten Playtest bewertet werden. Der garantierte Ausweichweg funktioniert auch bei 0 Energie.