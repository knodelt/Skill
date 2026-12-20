# SKILL. — Der Fall des Depots
Phase 1 / South End. Eine frei begehbare Canvas-Stadt, kein Dashboard.

## Start
Im Repo-Ordner `python3 -m http.server 8000`, dann http://localhost:8000. Cloudflare Pages: Framework None, kein Build, Ausgabeverzeichnis `.`. Keine Abhängigkeiten oder Schlüssel.

## Steuerung
WASD/Pfeile, Mausklick zum Gehen (direkter Weg, keine Wegfindung) oder Touch-Joystick; E/Handeln in der Nähe, P/Handy, T/Talentatlas. F2 Debug, F3 Testkonsole. Spielstand automatisch und exportierbar.

## Erste Handlung
Ivo → Mara → Eli → Depot → Abrechnung → Mara. Trainiere bei den drei Mentoren, investiere Punkte im Talentatlas, prüfe die Chancen am Zugang. Vier Wege, darunter ein garantierter offizieller Besuch mit Nachteil. Scheitern verändert Verletzung, Heat, Schulden oder Beziehungen, aber führt immer weiter. Elf NPCs bewegen sich auf zeitabhängigen Wegen. Bank zur Erholung, Handy für Karte, Notizen und Save.

## Teststand
32 Kombinationen aus vier Startprofilen, vier Wegen und zwei Würfen sowie drei Skillkurven und Spezialisierungsausschlüsse in JavaScript simuliert. `npm test` enthält zusätzlich NPC-Wege, Kollision und Save-Roundtrip; Node-Ausführung und Browser-/Gerätetests sind noch nicht bestätigt. Zielwert 60 FPS ist nicht gemessen. Keine Live-Deployment-Prüfung.

## Grenzen
Nur South End, 3 aktive Skillzweige, 9 Talente. Die übrigen fünf Skills sind im Save modelliert. NPC-Routinen sind zeitabhängige Wegpunkte, noch kein autonomes soziales System. Die Depot-Anhörung, Fraktionen, komplexe Wirtschaft, Heists und übrige Viertel folgen später. Alte Text-RPG-Saves bleiben unverändert, werden nicht in die neue Welt importiert. WebAudio und Vibration abhängig vom Browser.