# SKILL. — Ashford

Version 0.3: animiertes, charaktergetriebenes Life-RPG. Der Talentbaum bleibt das Herz des Spiels; die Hauptansicht ist jetzt eine interaktive Szene statt eines Dashboards.

- Acht Fähigkeitszweige mit 40 Talentknoten, dauerhaften Spezialisierungen, zwei Startpunkten und XP-basierten weiteren Punkten.
- Jedes neu gelernte Talent löst sofort eine passende Begegnung aus. Training führt ebenfalls zu Begegnungen.
- Acht erste Begegnungen und acht Folgebegegnungen bei gewonnenem Vertrauen; Beziehungen wirken auf Erfolgschancen und Belohnungen.
- Interaktive rundenbasierte Kämpfe mit angekündigten Angriffen, Angriff, Deckung, Ausweichen und Rückzug. Niederlagen können Verletzungen verursachen, die nachwirken.
- Prozedural gezeichnete animierte Pixel-Stadt mit Regen/Nebel, Tageszeit, Figuren, Treffer- und Lernanimationen; kurze synthetische Soundeffekte.
- Chronik und browserlokale Speicherung unter dem bisherigen Schlüssel. Die alte Karriere- und Stadtviertel-Listenoberfläche ist in dieser Version nicht zugänglich; vorhandene Daten bleiben erhalten.

## Starten
`index.html` im Browser öffnen; Cloudflare Pages: Framework None, kein Build-Befehl, Ausgabeverzeichnis `.`.

## Tests
JS-Syntax und simulierte Spiellogik geprüft: alle acht Einstiegszweige, Startpunkte, Talent-Ausschlüsse, Kampfgewinn/Niederlage, Folgebegegnung, Verletzung und Erholung. Reale Browserdarstellung, Touchbedienung und Live-Deployment sind noch nicht verifiziert. Weitere Storyvarianten und Balance sind offen.
