/* Laufbahn: Multiple-Choice-Tests zu den Stichpunkten.
   Eintrag: [Teil, Frage, richtige Antwort, falsch 1, falsch 2, falsch 3]. Die Reihenfolge der Antworten wird beim Anzeigen gemischt. */
const LBMC=(function(){
  const SETS={
    ibk:{
      title:'Personalführung (IBK)',
      lead:'Abfrage der Stichpunkte zur Laufbahnklausur 1, Personalführung: Transaktionsanalyse, Konflikt, Kommunikation, Gesprächsführung, Motivation und Gesundheit.',
      key:'ibk',
      q:[
        ['Klausur','Wie viele Minuten und Punkte hat die IBK-Klausur?','240 Minuten, 100 Punkte','120 Minuten, 60 Punkte','180 Minuten, 80 Punkte','300 Minuten, 120 Punkte'],
        ['Klausur','Wie viele Hauptakteure hat die Szene in der IBK-Klausur mindestens?','Drei','Zwei','Vier','Fünf'],
        ['Klausur','Wie sind die Punkte in der IBK-Klausur gewichtet?','30 Prozent Transaktionsanalyse, 70 Prozent sonstige Aufgaben','50 Prozent Transaktionsanalyse, 50 Prozent sonstige Aufgaben','10 Prozent Transaktionsanalyse, 90 Prozent sonstige Aufgaben','70 Prozent Transaktionsanalyse, 30 Prozent sonstige Aufgaben'],
        ['Klausur','Welches Thema der Transaktionsanalyse ist in der IBK-Klausur ausdrücklich nicht gefragt?','Lebensskripte','Strokes','Antreiber','Drama-Dreieck'],
        ['Transaktionsanalyse','Eine Person sagt mit erhobenem Zeigefinger: „Du musst immer pünktlich sein.“ Welcher Ich-Zustand spricht?','Kritisches Eltern-Ich','Fürsorgliches Eltern-Ich','Erwachsenen-Ich','Natürliches Kindheits-Ich'],
        ['Transaktionsanalyse','Welcher Ich-Zustand passt zu „Lass mich das machen“ mit weicher Stimme?','Fürsorgliches Eltern-Ich','Kritisches Eltern-Ich','Angepasstes Kindheits-Ich','Erwachsenen-Ich'],
        ['Transaktionsanalyse','Welcher Ich-Zustand arbeitet sachlich mit Fakten und Wahrscheinlichkeiten?','Erwachsenen-Ich','Kritisches Eltern-Ich','Natürliches Kindheits-Ich','Fürsorgliches Eltern-Ich'],
        ['Transaktionsanalyse','Welcher Ich-Zustand zeigt sich als Fügsamkeit oder als Trotz?','Angepasstes Kindheits-Ich','Natürliches Kindheits-Ich','Kritisches Eltern-Ich','Erwachsenen-Ich'],
        ['Transaktionsanalyse','Welcher Ich-Zustand zeigt sich in spontaner Begeisterung, Lachen und Neugier?','Natürliches Kindheits-Ich','Angepasstes Kindheits-Ich','Fürsorgliches Eltern-Ich','Erwachsenen-Ich'],
        ['Transaktionsanalyse','Was kennzeichnet eine komplementäre Transaktion?','Reiz und Reaktion verlaufen parallel, das Gespräch läuft weiter','Die Antwort kommt aus einem anderen Ich-Zustand als dem angesprochenen','Es gibt eine sichtbare und eine verdeckte Ebene','Das Gespräch bricht sofort ab'],
        ['Transaktionsanalyse','Was passiert bei einer überkreuzten Transaktion?','Die Kommunikation bricht ab, es folgen Streit oder Schweigen','Das Gespräch läuft ungestört parallel weiter','Beide Seiten senden verdeckt auf einer zweiten Ebene','Die Beziehung wird automatisch besser'],
        ['Transaktionsanalyse','Wie viele Ich-Zustände sind bei einer angulären Transaktion beteiligt?','Drei','Zwei','Vier','Fünf'],
        ['Transaktionsanalyse','Wie viele Ich-Zustände sind bei einer duplexen Transaktion beteiligt?','Vier','Zwei','Drei','Fünf'],
        ['Transaktionsanalyse','Welche Ebene bestimmt bei einer verdeckten Transaktion das Ergebnis?','Die psychologische Ebene','Die soziale Ebene','Die sachliche Ebene','Die formale Ebene'],
        ['Transaktionsanalyse','Welche Grundeinstellung ist das Ziel?','Ich bin okay, du bist okay','Ich bin okay, du bist nicht okay','Ich bin nicht okay, du bist okay','Ich bin nicht okay, du bist nicht okay'],
        ['Transaktionsanalyse','Welche Rollen enthält das Drama-Dreieck?','Verfolger, Retter, Opfer','Täter, Zeuge, Richter','Verfolger, Beobachter, Vermittler','Opfer, Helfer, Schlichter'],
        ['Transaktionsanalyse','Wie steigt man aus dem Drama-Dreieck aus?','Ins Erwachsenen-Ich wechseln, Verantwortung klären, Rollen benennen','Die Rolle des Retters dauerhaft übernehmen','Dem Verfolger nachgeben und das Gespräch beenden','Das Thema vermeiden und nicht mehr ansprechen'],
        ['Transaktionsanalyse','Wie nennt man die Gegenhaltung zu den Antreibern?','Erlauber','Verstärker','Bremser','Schlichter'],
        ['Transaktionsanalyse','Was sind Strokes?','Zuwendung und Anerkennung','Verdeckte Botschaften auf der psychologischen Ebene','Persönliche Lebensskripte','Antreiber aus der Kindheit'],
        ['Transaktionsanalyse','Wie ist eine Ich-Botschaft aufgebaut?','Beobachtung, Wirkung, Wunsch','Vorwurf, Forderung, Frist','Lob, Kritik, Ziel','Ursache, Schuld, Konsequenz'],
        ['Konflikt','Welche vier Konfliktarten unterscheidet die Konfliktanalyse?','Verteilungs-, Beziehungs-, Beurteilungs- und Bewertungskonflikt','Sach-, Ziel-, Rollen- und Wertekonflikt','Verteilungs-, Macht-, Rollen- und Zielkonflikt','Beziehungs-, Normen-, Ressourcen- und Methodenkonflikt'],
        ['Konflikt','Worum geht es beim Verteilungskonflikt?','Um knappe Mittel wie Zeit, Kräfte oder Geld','Um verletztes Selbstwertgefühl und fehlenden Respekt','Um unterschiedliche Informationen über den richtigen Weg','Um verschiedene Werte und Normen'],
        ['Konflikt','Worum geht es beim Beziehungskonflikt?','Um verletztes Selbstwertgefühl, Respekt und Zugehörigkeit','Um knappe Mittel wie Zeit, Kräfte oder Geld','Um unterschiedliche Informationen über den richtigen Weg','Um verschiedene Ziele und Normen'],
        ['Konflikt','Worum geht es beim Beurteilungskonflikt?','Um Wege, oft wegen unterschiedlicher Informationen','Um die Verteilung von Mitteln','Um verletzten Respekt','Um grundlegende Werte'],
        ['Konflikt','Worum geht es beim Bewertungskonflikt?','Um Ziele, Werte und Normen','Um knappe Mittel','Um Wege und Informationen','Um verletztes Zugehörigkeitsgefühl'],
        ['Konflikt','Wie viele Eskalationsstufen unterscheidet Glasl?','Neun','Fünf','Sieben','Zwölf'],
        ['Konflikt','Welcher Lösungsweg passt zu den Glasl-Stufen 1 bis 3?','Win-win durch Selbsthilfe','Machteingriff','Moderation durch Dritte','Gerichtliche Entscheidung'],
        ['Konflikt','Ab welcher Glasl-Stufe wird ein Machteingriff nötig?','Ab Stufe 7','Ab Stufe 2','Ab Stufe 4','Ab Stufe 9 allein'],
        ['Konflikt','Was deckt die Sachebene „Pünktlichkeit“ in der Szene zu?','Den Beziehungskonflikt','Den Verteilungskonflikt allein','Einen Rechtsstreit','Ein Organisationsproblem der Leitstelle'],
        ['Kommunikation','Welche vier Seiten hat eine Nachricht nach Schulz von Thun?','Sachinhalt, Selbstoffenbarung, Beziehung, Appell','Sachinhalt, Gefühl, Beziehung, Ziel','Information, Selbstoffenbarung, Rolle, Auftrag','Inhalt, Ton, Haltung, Appell'],
        ['Kommunikation','Was beschreibt die Interpunktion nach Watzlawick?','Jede Seite sieht ihr Verhalten als Reaktion auf das der anderen','Die Pausen zwischen den Redebeiträgen','Die Reihenfolge der Satzzeichen im Protokoll','Die Trennung von Inhalts- und Beziehungsaspekt'],
        ['Kommunikation','Wie wirken Worte, Stimme und Körpersprache nach der 7-38-55-Regel bei widersprüchlichen Gefühlsbotschaften?','Worte 7, Stimme 38, Körpersprache 55 Prozent','Worte 55, Stimme 38, Körpersprache 7 Prozent','Worte 38, Stimme 55, Körpersprache 7 Prozent','Worte 7, Stimme 55, Körpersprache 38 Prozent'],
        ['Kommunikation','Wie lautet das erste Axiom nach Watzlawick?','Man kann nicht nicht kommunizieren','Jede Botschaft hat vier Seiten','Kommunikation ist immer symmetrisch','Schweigen ist keine Kommunikation'],
        ['Gespräch','Was ist beim Gesprächsort der typische Fehler?','Teeküche, Flur oder Zuhörer','Ein ungestörter Raum mit geschlossener Tür','Ein Vieraugengespräch','Ein Termin mit ausreichend Zeit'],
        ['Gespräch','Wann sollte die Nachkontrolle eines Klärungsgesprächs erfolgen?','Nach etwa vier Wochen','Am selben Tag','Nach etwa einem Jahr','Gar nicht, das Gespräch genügt'],
        ['Gespräch','Wie gibt man Regeln bekannt?','Schriftlich, begründet und früh','Mündlich und nebenbei','Erst nach dem ersten Verstoß','Nur über den Flurfunk'],
        ['Gespräch','Welche Weisungsbefugnis hat ein Gruppenführer gegenüber einer anderen Wachabteilung?','Keine','Volle Weisungsbefugnis','Weisungsbefugnis nur im Einsatz','Weisungsbefugnis bei Dienstübergabe'],
        ['Motivation','Was ordnet die Eisenhower-Matrix als wichtig und dringlich ein?','Sofort erledigen','Planen','Delegieren','Streichen'],
        ['Motivation','Was gilt in der Eisenhower-Matrix für nicht wichtig, aber dringlich?','Delegieren','Sofort erledigen','Planen','Streichen'],
        ['Motivation','Wie viel Zeit plant die ALPEN-Methode als Puffer ein?','Etwa 40 Prozent','Etwa 10 Prozent','Etwa 60 Prozent','Etwa 80 Prozent'],
        ['Motivation','Was besagt das Pareto-Prinzip?','80 Prozent des Ergebnisses entstehen mit 20 Prozent des Aufwands','50 Prozent des Ergebnisses entstehen mit 50 Prozent des Aufwands','20 Prozent des Ergebnisses entstehen mit 80 Prozent des Aufwands','90 Prozent des Ergebnisses entstehen mit 10 Prozent des Aufwands'],
        ['Motivation','Welche drei Bedürfnisse nennt die Selbstbestimmungstheorie von Ryan und Deci?','Autonomie, Kompetenz, soziale Eingebundenheit','Sicherheit, Status, Zugehörigkeit','Leistung, Macht, Anschluss','Hygiene, Motivation, Wachstum'],
        ['Gesundheit','Was gehört zur Verhältnisprävention?','Übergabezeit, Dienstplan, Gefährdungsbeurteilung psychischer Belastungen','Coping-Strategien','Erlauber und Pausen','Beratung für einzelne Personen'],
        ['Gesundheit','Welche drei Säulen hat das Gesundheitsmanagement?','Gesundheitsförderung, Arbeits- und Gesundheitsschutz, betriebliches Eingliederungsmanagement','Dienstsport, Impfung, Vorsorge','Prävention, Rehabilitation, Nachsorge','Ernährung, Bewegung, Schlaf'],
        ['Gesundheit','Wann erfolgt die Erfolgskontrolle des Aktionsplans?','Nach vier Wochen und nach sechs Monaten','Nach einer Woche und nach einem Jahr','Nach drei Tagen und nach drei Monaten','Nur einmal am Ende des Jahres'],
        ['Gesundheit','Welche Dos gehören zum Onboarding?','Pate, Checkliste „Startklar“, Regeln erklären','Ins kalte Wasser werfen','Regeln nur nebenbei erwähnen','Überforderung als Test einsetzen']
      ]
    },
    rm:{
      title:'Recht und Management',
      lead:'Abfrage der Stichpunkte zu Recht (VAk Berlin) und Management (FeuAK Hamburg). Du kannst nach Teil filtern.',
      key:'rm',
      q:[
        ['Recht','Wie ist die Recht-Klausur aufgebaut?','Verwaltungsakt und Rechtsschutz, Einsatzbefugnisse, Dienstrecht','Verfassungsrecht, Strafrecht, Zivilrecht','Haushaltsrecht, Vergaberecht, Dienstrecht','Baurecht, Einsatzbefugnisse, Disziplinarrecht'],
        ['Recht','Welchen Antwortstil erwartet die Recht-Klausur?','Kurz definieren, subsumieren, Folge nennen','Ausführliches Gutachten ab dem Grundgesetz','Nur Paragrafen aufzählen','Freier Aufsatz ohne Normbezug'],
        ['Recht','Auf welcher Norm beruht der Begriff des Verwaltungsakts?','§ 35 Satz 1 VwVfG','§ 14 OBG','§ 80 VwGO','§ 28 VwVfG'],
        ['Recht','Welche Norm regelt die Auflage zu einer Erlaubnis?','§ 36 Abs. 2 Nr. 4 VwVfG','§ 35 Satz 2 VwVfG','§ 14 OBG','§ 37 Abs. 1 VwVfG'],
        ['Recht','Auf welcher Norm beruht die Allgemeinverfügung?','§ 35 Satz 2 VwVfG','§ 35 Satz 1 VwVfG','§ 36 VwVfG','§ 41 VwVfG'],
        ['Recht','Welche Norm ist die Grundlage einer eigenständigen Ordnungsverfügung ohne Erlaubnis?','§ 14 OBG','§ 15 OBG','§ 19 OBG','§ 44 BHKG'],
        ['Recht','Wo ist die Anhörung vor Erlass eines Verwaltungsakts geregelt?','§ 28 Abs. 1 VwVfG','§ 39 VwVfG','§ 41 VwVfG','§ 80 Abs. 3 VwGO'],
        ['Recht','Auf welcher Norm beruht die Anordnung der sofortigen Vollziehung?','§ 80 Abs. 2 Satz 1 Nr. 4 VwGO','§ 80 Abs. 1 VwGO','§ 80 Abs. 5 VwGO','§ 123 VwGO'],
        ['Recht','Welche Folge hat die sofortige Vollziehung für ein Rechtsmittel?','Es hat keine aufschiebende Wirkung','Es hat aufschiebende Wirkung','Es ist unzulässig','Es gilt nur für das Widerspruchsverfahren'],
        ['Recht','Welche Norm des VwVG NRW regelt die Ersatzvornahme?','§ 59','§ 60','§ 62','§ 63'],
        ['Recht','Welche Norm des VwVG NRW regelt den unmittelbaren Zwang?','§ 62','§ 59','§ 60','§ 55'],
        ['Recht','Welche Klageart wählt der Veranstalter gegen die Auflage?','Anfechtungsklage','Verpflichtungsklage','Feststellungsklage','Leistungsklage'],
        ['Recht','Welche Klagefrist gilt bei ordnungsgemäßer Rechtsbehelfsbelehrung?','Ein Monat','Zwei Wochen','Zwei Monate','Ein Jahr'],
        ['Recht','Was gilt in NRW grundsätzlich zum Vorverfahren?','Es gibt grundsätzlich kein Vorverfahren (§ 110 Abs. 1 JustG NRW)','Ein Widerspruchsverfahren ist immer Pflicht','Das Vorverfahren findet vor dem Verwaltungsgericht statt','Das Vorverfahren ist nur bei Baugenehmigungen entbehrlich'],
        ['Recht','Wie wehrt sich der Veranstalter gegen eine sofort vollziehbare Auflage?','Antrag auf Wiederherstellung der aufschiebenden Wirkung nach § 80 Abs. 5 VwGO','Einstweilige Anordnung nach § 123 VwGO','Antrag auf Erlass einer Ersatzvornahme','Dienstaufsichtsbeschwerde bei der Aufsichtsbehörde'],
        ['Recht','Wann kommt eine einstweilige Anordnung nach § 123 VwGO in Betracht?','Wenn der Veranstalter etwas begehrt, etwa eine Erlaubnis ohne die Auflage','Gegen die Auflage selbst','Immer bei sofortiger Vollziehung','Nur gegen Allgemeinverfügungen'],
        ['Recht','Wer nimmt bis zur Übernahme der Einsatzleitung die Aufgabe nach § 37 Abs. 2 BHKG wahr?','Der zuerst eintreffende oder schon tätige Einheitsführer','Der Bürgermeister','Der Kreisbrandmeister','Der Leiter der Leitstelle'],
        ['Recht','Wie ist Gefahr nach § 14 Abs. 1 OBG definiert?','Sachlage, bei der im Einzelfall mit hinreichender Wahrscheinlichkeit in absehbarer Zeit ein Schaden eintritt','Ein bereits eingetretener Schaden für die öffentliche Sicherheit','Eine bloße entfernte Möglichkeit eines Schadens','Jede Sachlage, die einen Anwohner stört'],
        ['Recht','Welche Befugnisnorm gilt für das Betreten eines betroffenen Grundstücks?','§ 44 Abs. 2 Satz 1 BHKG','§ 43 Abs. 2 BHKG','§ 45 Abs. 1 BHKG','§ 48 BHKG'],
        ['Recht','Welche OBG-Norm erlaubt das Betreten von Wohnungen bei gegenwärtiger Gefahr?','§ 24u Abs. 1 Nr. 4 OBG','§ 24o OBG','§ 19 OBG','§ 15 OBG'],
        ['Recht','Wo steht das Zitiergebot für die Einschränkung von Art. 13 GG?','§ 48 BHKG','§ 45 BHKG','§ 44 BHKG','§ 37 BHKG'],
        ['Recht','Welche Norm erlaubt den Platzverweis gegen Personen, die den Einsatz behindern?','§ 24o Abs. 1 Satz 2 OBG','§ 24u OBG','§ 19 OBG','§ 14 OBG'],
        ['Recht','Auf welcher Norm beruht die Inanspruchnahme eines Notstromaggregats bei einem Dritten?','§ 43 Abs. 2 BHKG in Verbindung mit § 19 OBG','§ 44 Abs. 2 Satz 2 BHKG','§ 45 Abs. 1 BHKG','§ 24o OBG'],
        ['Recht','Welche Norm ist die Grundlage des Entschädigungsanspruchs?','§ 45 Abs. 1 BHKG','§ 43 Abs. 1 BHKG','§ 44 Abs. 2 BHKG','§ 19 OBG'],
        ['Recht','Wer schuldet die Entschädigung nach § 45 Abs. 2 BHKG?','Die Gemeinde des Schadensortes','Der Störer','Das Land NRW','Die Aufsichtsbehörde'],
        ['Recht','Wie ordnest du die Zusammenarbeit mit dem THW rechtlich ein?','Amtshilfe nach Art. 35 Abs. 1 GG, §§ 4 und 5 VwVfG NRW','Auftragsverwaltung nach Art. 85 GG','Selbsteintrittsrecht der Feuerwehr','Innerbehördliche Zusammenarbeit der Gemeinde'],
        ['Recht','Wann liegt ein Dienstvergehen vor?','Bei schuldhafter Verletzung der Dienstpflichten (§ 47 Abs. 1 Satz 1 BeamtStG)','Bei jeder Pflichtverletzung, auch ohne Verschulden','Nur bei einer Straftat','Nur bei Verletzung der Dienstzeitregelung'],
        ['Recht','Wo ist die Nebentätigkeit geregelt, die eine Genehmigung braucht?','§ 40 BeamtStG, §§ 49 und 52 LBG NRW','§ 42 BeamtStG','§ 34 Satz 3 BeamtStG','§ 17 LDG NRW'],
        ['Recht','Welche Norm betrifft die Annahme von Geschenken in Bezug auf das Amt?','§ 42 BeamtStG','§ 40 BeamtStG','§ 47 BeamtStG','§ 13 LDG NRW'],
        ['Recht','Was ist bei Verdacht auf ein Dienstvergehen zu tun?','Unverzüglich der dienstvorgesetzten Stelle melden','Den Kollegen selbst disziplinieren','Abwarten, bis ein Schaden eintritt','Direkt Strafanzeige bei der Polizei erstatten'],
        ['Recht','Welche Maßnahme ist im LDG NRW nicht als Disziplinarmaßnahme vorgesehen?','Abmahnung','Verweis','Geldbuße','Zurückstufung'],
        ['Recht','Was regelt § 45 BHKG im Unterschied zu § 43 BHKG?','§ 45 ist die Folge (Entschädigung), § 43 die Inanspruchnahme','§ 45 ist die Inanspruchnahme, § 43 die Entschädigung','Beide regeln das Betreten von Grundstücken','§ 45 regelt den Platzverweis, § 43 die Einsatzleitung'],
        ['Management','Welche drei Besonderheiten hat das Haushaltswesen gegenüber einem Unternehmensbudget?','Langer Weg, Jährlichkeitsprinzip, Entscheidung bei der Politik','Kurzer Dienstweg, Mehrjahresbudget, Entscheidung beim Amtsleiter','Gewinnorientierung, Jährlichkeit, Entscheidung beim Aufsichtsrat','Langer Weg, Rücklagenbildung, Entscheidung bei der Verwaltung'],
        ['Management','Wie lange kann der Weg von der Bedarfsanmeldung bis zum veröffentlichten Haushalt dauern?','Bis zu 18 Monate','Bis zu 3 Monate','Bis zu 6 Monate','Mindestens 5 Jahre'],
        ['Management','Was bedeutet das Jährlichkeitsprinzip?','Mittel gelten für ein Haushaltsjahr und verfallen, wenn sie nicht rechtzeitig verwendet werden','Mittel werden automatisch ins nächste Jahr übertragen','Jede Beschaffung muss jährlich neu ausgeschrieben werden','Der Haushalt wird jährlich von der Aufsicht neu erstellt'],
        ['Management','Wer macht im Haushaltsverfahren was?','Verwaltung schlägt vor, Rat beschließt, Aufsichtsbehörde genehmigt','Rat schlägt vor, Verwaltung beschließt, Aufsichtsbehörde genehmigt','Aufsichtsbehörde schlägt vor, Rat beschließt, Verwaltung genehmigt','Verwaltung beschließt und veröffentlicht allein'],
        ['Management','Was gilt bis zur Veröffentlichung des Haushalts?','Vorläufige Haushaltsführung, keine Vergabe','Freie Vergabe nach Bedarf','Vergabe bis zur Höhe des Vorjahres','Vergabe nur im Katastrophenfall'],
        ['Management','Wie wird der Ist-Personalfaktor berechnet?','8.760 Stunden im Jahr geteilt durch die Netto-Jahresarbeitszeit einer Person','Netto-Jahresarbeitszeit geteilt durch 8.760 Stunden','Anzahl der Stellen geteilt durch die Zahl der Wachen','Wochenstunden mal 52 geteilt durch 12'],
        ['Management','Wie viele Personen braucht eine rund um die Uhr besetzte Funktion bei etwa 2.503 Jahresstunden?','Rund 3,5 Personen','Rund 2,5 Personen','Rund 4,8 Personen','Rund 5,2 Personen'],
        ['Management','Welche Zielgröße gilt für den Erfüllungsgrad im Kennzahlencontrolling?','95 bis unter 100 Prozent','50 bis 60 Prozent','80 bis 85 Prozent','Über 110 Prozent'],
        ['Management','Aus welchen drei Teilen besteht ein Planungsziel?','Planungsfrist, taktische Einheiten, Erreichungsgrad','Hilfsfrist, Fahrzeugzahl, Wachenstandort','Schutzziel, Haushaltsmittel, Personalstärke','Einsatzzeit, Einsatzmittel, Einsatzbefehl'],
        ['Management','Worauf gründet die Feuerwehrbedarfsplanung?','Auf Bemessungsszenarien wie dem kritischen Wohnungsbrand','Auf dem Haushaltsvolumen des Vorjahres','Auf der Zahl der Einsätze eines Jahres','Auf dem Personalbestand der Nachbarwehr'],
        ['Management','Wofür steht der Utilitarismus bei der Bedarfsplanung?','Größter Nutzen für die meisten','Gleiche Hilfe für alle','Möglichst wenig staatlicher Eingriff','Vorrang für besonders Schutzbedürftige'],
        ['Management','Wie ist die Hilfsfrist rechtlich geregelt?','Nur in zwei Bundesländern gesetzlich definiert, sonst kommunaler Gestaltungsspielraum','In allen Bundesländern einheitlich geregelt','Bundesweit durch die FwDV 100','Ausschließlich durch die AGBF'],
        ['Management','Wie oft wird ein Brandschutzbedarfsplan in der Regel fortgeschrieben?','Meist alle fünf Jahre','Jährlich','Alle zehn Jahre','Nur bei Neubau einer Wache'],
        ['Management','Welche Werte nennt das AGBF-Schutzziel für den Erstangriff?','10 Funktionen innerhalb von 8 Minuten','6 Funktionen innerhalb von 8 Minuten','10 Funktionen innerhalb von 13 Minuten','16 Funktionen innerhalb von 5 Minuten'],
        ['Management','Wann sollen nach dem AGBF-Schutzziel weitere 6 Funktionen eintreffen?','Nach 13 Minuten','Nach 8 Minuten','Nach 5 Minuten','Nach 18 Minuten'],
        ['Management','Wie hat sich der Erreichungsgrad des AGBF-Schutzziels entwickelt?','1998 95 Prozent, 2015 gesenkt auf 90 Prozent','1998 90 Prozent, 2015 angehoben auf 95 Prozent','1998 100 Prozent, 2015 gesenkt auf 80 Prozent','Er ist seit 1998 unverändert bei 85 Prozent'],
        ['Management','Welches Leitszenario liegt dem AGBF-Schutzziel zugrunde?','Der kritische Wohnungsbrand','Der Großbrand im Industriebetrieb','Der Verkehrsunfall mit mehreren Verletzten','Der Dachstuhlbrand'],
        ['Management','Welchen Status hat das AGBF-Schutzziel?','Orientierung, kein Rechtsmaßstab','Verbindliche Rechtsnorm','Bundesgesetzlich festgelegte Hilfsfrist','Verbindliche Vorgabe der Bezirksregierung'],
        ['Management','Wie wird im Unterschied zum Brandschutz der Katastrophenschutz geplant?','Qualitativ, über Szenarien','Quantitativ, über feste Zeiten und Zahlen','Gar nicht, nur reaktiv','Ausschließlich nach Einwohnerzahl'],
        ['Management','Nach welchen Kriterien werden KatS-Szenarien bewertet?','Eintrittswahrscheinlichkeit, Schadensausmaß, Exposition, Leistungsfähigkeit der Kräfte','Kosten, Dauer, Personalbedarf','Hilfsfrist, Einsatzmittel, Erreichungsgrad','Medieninteresse, Bevölkerungszahl, Jahreszeit'],
        ['Management','Wer ist für die KatS-Bedarfsplanung zuständig?','Die untere Katastrophenschutzbehörde','Das Bundesamt für Bevölkerungsschutz','Die Leitstelle','Die Bezirksregierung allein'],
        ['Management','Was kennzeichnet die Kameralistik?','Zahlungsorientiert, bildet Einnahmen und Ausgaben ab','Doppelte Buchführung mit Bilanz','Erfassung des Ressourcenverbrauchs mit Abschreibungen','Vollständiger Vermögensausweis mit Pensionsrückstellungen'],
        ['Management','Welcher Gedanke steht hinter der Doppik?','Generationengerechtigkeit','Gewinnmaximierung','Schuldenfreiheit des Staates','Schnellere Genehmigung durch die Aufsicht'],
        ['Management','Was versteht man unter indirekter Wertschöpfung der Feuerwehr?','Der vermiedene Schaden, der Wert erhält','Gewinn aus Gebühren','Einnahmen aus Brandsicherheitswachen','Der Verkauf ausgesonderter Fahrzeuge'],
        ['Management','Was bedeutet „neutral“ beim Leistungsverzeichnis?','Es beschreibt, was beschafft werden soll, nicht welches Fabrikat','Es nennt ein bevorzugtes Fabrikat mit dem Zusatz „oder gleichwertig“','Es wird erst nach dem Zuschlag erstellt','Es enthält keine technischen Angaben'],
        ['Management','Was gilt vor der Ausschreibung?','Markterkundung ist erlaubt, Absprachen mit Anbietern nicht','Absprachen mit einem Anbieter sind erlaubt','Markterkundung ist verboten','Die Ausschreibung kann vor Freigabe der Mittel erfolgen'],
        ['Management','Auf welches Angebot erfolgt der Zuschlag?','Auf das wirtschaftlichste Angebot','Auf das billigste Angebot','Auf das Angebot des ortsansässigen Anbieters','Auf das zuerst eingegangene Angebot']
      ]
    },
    kl2:{
      title:'Klausur 2 (Vorbeugender Brandschutz und Stabsarbeit)',
      lead:'VB: Fehler im Brandschutzkonzept aus Feuerwehrsicht erkennen, geordnet nach dem Prüfraster 7 + 2, dazu einige Eckwerte und die Anforderungen der Industriebaurichtlinie. Dazu Stabsarbeit mit HEIKAT und dem Fallbeispiel. Du kannst nach Teil filtern.',
      key:'kl2',
      q:[
        ['VB','Zu wie vielen Punkten musst du in der VB-Klausur mindestens Stellung nehmen?','Zu mindestens 5 von 8 Punkten','Zu allen 8 Punkten','Zu mindestens 3 von 8 Punkten','Zu allen 24 Lösungsvorschlägen'],
        ['VB','Was gehört in der VB-Klausur zu jedem Punkt?','Problem, Begründung aus Feuerwehrsicht, Lösung','Paragraf, Zitat, Urteil','Ursache, Schuldiger, Strafe','Kosten, Nutzen, Frist'],
        ['VB','Wie sind die 24 Lösungsvorschläge der VB-Klausur zu verstehen?','Als Prüfervorgaben, nicht als 24 Fehler','Als 24 Pflichtpunkte','Als Fehlerliste, von der mindestens 20 zu nennen sind','Als Auswahl, aus der genau einer gewertet wird'],
        ['VB','Welche Zeit gilt in der VB-Klausur?','Etwa 30 Minuten Einlesen und 90 Minuten Bearbeitung','Etwa 60 Minuten Einlesen und 60 Minuten Bearbeitung','Etwa 15 Minuten Einlesen und 45 Minuten Bearbeitung','Etwa 30 Minuten Einlesen und 150 Minuten Bearbeitung'],
        ['VB','Welche sieben Prüfpunkte hat das Raster 7 + 2 der Brandschutzdienststelle?','Löschwasserversorgung, Löschwasserrückhaltung, Zugang und Zufahrt, Anleiterstellen, Brandbekämpfungsanlagen, Brandmeldeanlage und Alarmierung, betrieblicher Brandschutz','Baustoffklassen, Feuerwiderstandsklassen, Gebäudeklassen, Brandabschnitte, Rettungswege, Wärmeschutz, Schallschutz','Standsicherheit, Brandwände, Treppenräume, Flurlängen, Rauchwarnmelder, Blitzschutz, Aufzüge','Eigenschutz, Rettung, Löschangriff, Nachforderung, Versorgung, Presse, Dokumentation'],
        ['VB','Welche zwei Zusatzpunkte hat das Raster 7 + 2?','Abweichungen und Sonderbauten','Gebäudeklassen und Hochhäuser','Brandwände und Brandabschnitte','Rettungswege und Sicherheitstreppenräume'],
        ['VB','Woran misst du in der VB-Klausur jedes Problem aus Feuerwehrsicht?','An den Schutzzielen: Ausbreitung vorbeugen, Rettung, wirksame Löscharbeiten','An den Baukosten und der Wirtschaftlichkeit des Vorhabens','An der Standsicherheit und dem Wärmeschutz des Gebäudes','An der Bauzeit und der Dauer des Genehmigungsverfahrens'],
        ['VB','Im Konzept liegt der nächste Hydrant etwa 140 m vom Gebäude entfernt, der Richtwert der Feuerwehr sind 75 m Lauflinie. Was ist das Problem?','Lange Schlauchstrecken kosten im Erstangriff Zeit und Personal; ein näherer Hydrant oder ein Behälter ist nötig','Der Hydrant steht zu weit vom Bauteil entfernt und gefährdet die Standsicherheit der Außenwand','Die Wasserqualität im Hydranten reicht für den Löschangriff nicht aus','Der Hydrant muss in Gebäudeklasse 4 in einer feuerbeständigen Hülle liegen'],
        ['VB','Zugesagt sind 400 l/min Löschwasser, in dem Gebäude halten sich viele Personen auf. Was ist das Problem?','Ein B-Rohr braucht etwa 800 l/min; mit 400 l/min sind mehrere Rohre und eine Riegelstellung nicht möglich, Menge neu festlegen oder Behälter ergänzen','Die Menge ist zu hoch und belastet das Wassernetz, sie sollte gesenkt werden','Die Menge ist ausreichend, weil ein C-Rohr nur 100 l/min braucht und die Feuerwehr nie mehrere Rohre einsetzt','Die Zusage steht nicht in der Baugenehmigung, deshalb muss die Bauaufsicht neu prüfen'],
        ['VB','Im Konzept fehlen Menge, Dauer und Quelle (Netz oder Behälter) der Löschwasserzusage. Was ist das Problem?','Die Zusage ist für den Einsatz nicht nachprüfbar; Menge, Dauer, Entnahmestelle und Quelle benennen und mit dem Versorger bestätigen','Die Angaben sind nur für die Abrechnung des Wasserversorgers wichtig, für die Feuerwehr unerheblich','Es fehlt der Nachweis, dass die Leitungen aus nichtbrennbaren Baustoffen bestehen','Die Feuerwehr bringt das Wasser immer im Tanklöschfahrzeug mit, die Angaben sind überflüssig'],
        ['VB','Das Konzept sieht keinen Rückhalteraum für verunreinigtes Löschwasser vor. Was ist das Problem?','Belastetes Wasser gelangt in Kanal und Gewässer, die Einsatzleitung müsste die Löschtaktik einschränken; Rückhaltevolumen bemessen und nachweisen','Das Löschwasser greift die Bodenplatte an, deshalb muss eine höhere Betongüte gewählt werden','Das Löschwasser kühlt das Gebäude zu stark ab, ein Wärmedämmverbundsystem ist nötig','Es entsteht nur ein Kostenproblem für den Eigentümer, für den Einsatz ist es unerheblich'],
        ['VB','Das Rückhaltevolumen im Konzept ist nicht aus der zugesagten Löschwassermenge abgeleitet. Was ist das Problem?','Das Wasser läuft über, weil das Volumen nicht zu Menge und Dauer des Einsatzes passt; Volumen aus dem Löschwasserbedarf ableiten und begründen','Das Volumen ist unerheblich, solange der Raum aus nichtbrennbaren Baustoffen besteht','Das Volumen muss immer genau 100 m³ betragen, unabhängig vom Objekt','Das Volumen muss mit der Zahl der Parkplätze auf dem Grundstück abgestimmt werden'],
        ['VB','Die Absperrung der Löschwasserrückhaltung ist nur von Hand zu bedienen und schwer auffindbar. Was ist das Problem?','Im Einsatz geht Zeit verloren oder der Schieber wird zu spät geschlossen; kennzeichnen, im Feuerwehrplan eintragen, ohne Gefährdung bedienbar machen','Handbetätigte Schieber sind in Gebäudeklasse 5 grundsätzlich verboten','Der Schieber muss aus einem Baustoff der Klasse A1 bestehen','Es gibt kein Problem, die Absperrung ist Sache des Betreibers und nicht der Feuerwehr'],
        ['VB','Die Zufahrt ist nur 2,80 m breit und für 12 t ausgelegt. Was ist das Problem?','Schleppkurve und Masse der Drehleiter (mindestens 18 t) werden nicht erfüllt, die Fahrzeuge kommen nicht rechtzeitig ans Gebäude; nach DIN 14090 ausbauen','Die Zufahrt ist für Krankenwagen zu schmal, die Feuerwehr ist davon nicht betroffen','Die Zufahrt muss als Brandwand mit Feuerwiderstandsdauer ausgeführt werden','Die Zufahrt ist ausreichend, solange sie asphaltiert und gut beleuchtet ist'],
        ['VB','In der Toreinfahrt zum Schulhof stehen einbetonierte Poller. Was ist das Problem?','Die Feuerwehr erreicht Schulhof und Aula nicht; absenkbare Poller mit Feuerwehrschließung vorsehen oder Poller entfernen','Die Poller verstoßen gegen den Denkmalschutz und müssen gestalterisch angepasst werden','Die Poller müssen aus nichtbrennbarem Baustoff bestehen, sonst gilt die Einfahrt als Brandlast','Poller sind unbedenklich, weil die Feuerwehr über den Gehweg fahren kann'],
        ['VB','Die Aufstellfläche vor dem Gebäude ist nur für Pkw-Last ausgelegt, davor stehen Platanen. Was ist das Problem?','Die Drehleiter braucht etwa 6 t je Abstützpunkt und freien Raum; es droht Einsinken und die Äste behindern das Anleitern, Tragfähigkeit herstellen und Bäume entfernen','Die Bäume sind brennbare Baustoffe und müssen mindestens schwerentflammbar sein','Die Platanen verschatten die Fassade, das ist ein Wärmeschutzproblem','Die Fläche ist nur ein Gestaltungsmangel, für die Rettung spielt sie keine Rolle'],
        ['VB','Die Brüstung der Fenster liegt über 8 m, die 64 Bewohner sind nicht selbstrettungsfähig. Was ist das Problem?','Anleiterbar ist nur bis 8 m, 64 Personen sind einzeln nicht zu retten; zweiten baulichen Rettungsweg schaffen oder horizontal evakuieren','Die Brüstung muss in F90 ausgeführt werden, dann ist die Rettung gesichert','Die Bewohner können sich mit Sprungtüchern selbst retten, ein Rettungsweg genügt','Die Drehleiter erreicht ohnehin 22 m, es gibt kein Problem'],
        ['VB','Die Fenster haben einen Öffnungsbegrenzer, sie lassen sich nur 12 cm kippen. Was ist das Problem?','Durch den Spalt kann niemand gerettet werden, der zweite Rettungsweg ist wirkungslos; Schlüsselsicherung oder Notentriegelung vorsehen','Der Spalt ist ein Lüftungsproblem und senkt den Wärmeschutz','Die Begrenzer sind brennbar und müssen schwerentflammbar sein','Es gibt kein Problem, die Feuerwehr schlägt die Scheibe ein und rettet genauso schnell'],
        ['VB','Am obersten Absatz des Treppenraums fehlt eine Rauchableitung. Was ist das Problem?','Rauch macht Rettungs- und Angriffsweg unbenutzbar; Öffnung mit mindestens 1 m² oben, vom Erdgeschoss und obersten Absatz auslösbar','Der Treppenraum kühlt aus und braucht eine zusätzliche Dämmung','Es fehlt nur die Beleuchtung, die Rauchableitung erledigt die Feuerwehr mit eingeschlagenen Fenstern','Der Treppenraum muss in einer höheren Feuerwiderstandsklasse errichtet werden'],
        ['VB','Die Aula hat keine Rauchableitung an der obersten Stelle. Was ist das Problem?','Heißer Rauch füllt die Halle von oben, die Besucher verlieren die Sicht und die Feuerwehr kann nicht entrauchen; Öffnungen mit mindestens 1 % der Grundfläche, von Hand und über die BMA auslösbar','Die Halle verliert im Winter Wärme, deshalb ist eine Rauchableitung nicht sinnvoll','Die Rauchableitung ist nur bei Gebäuden über 22 m Höhe verlangt','Die Aula braucht stattdessen nur mehr Rauchwarnmelder an der Decke'],
        ['VB','Die Rauchableitung ist geplant, aber eine Zuluft fehlt. Was ist das Problem?','Ohne Nachströmen zieht der Rauch nicht ab, die Anlage wirkt nicht; Zuluft im unteren Raumdrittel vorsehen','Die Zuluft würde den Brand anfachen und darf deshalb nie vorgesehen werden','Die Zuluft ist nur für den Wärmeschutz im Winter wichtig','Es gibt kein Problem, die Rauchableitung wirkt auch in einem geschlossenen Raum'],
        ['VB','Die Brandmeldeanlage ist nicht auf die Leitstelle aufgeschaltet. Was ist das Problem?','Der Notruf verzögert sich oder unterbleibt, besonders nachts; automatische Übertragung auf die Leitstelle herstellen','Die Anlage muss in F90 gekapselt werden, dann ist sie auch ohne Aufschaltung wirksam','Es gibt kein Problem, weil die Nutzer vor Ort ohnehin alarmiert werden','Es fehlt nur der Wartungsvertrag, den die Bauaufsicht verlangt'],
        ['VB','Die BMA-Zentrale liegt im Untergeschoss, es gibt kein Feuerwehr-Anzeigetableau und kein Schlüsseldepot. Was ist das Problem?','Die Trupps suchen im Keller und stehen vor verschlossenen Türen; Anzeigetableau und Bedienfeld am Feuerwehr-Eingang, Schlüsseldepot am Haupteingang','Die Zentrale im Keller verstößt gegen die Baustoffklassen für Untergeschosse','Das Tableau ist nur für den Hausmeister gedacht, die Feuerwehr braucht es nicht','Es gibt kein Problem, die Feuerwehr bricht Türen ohnehin ohne Zeitverlust auf'],
        ['VB','Das Alarmsignal der Schule ist vom Pausensignal nicht zu unterscheiden. Was ist das Problem?','Kinder und Lehrkräfte räumen nicht oder zu spät; eigenes Räumungssignal einführen und im Alarmplan und in der Übung bekannt machen','Das Signal ist zu laut und verstößt gegen den Schallschutz','Es gibt kein Problem, weil die Feuerwehr die Räumung ohnehin selbst durchführt','Das Signal muss aus nichtbrennbaren Bauteilen bestehen'],
        ['VB','Es gibt keine Räumungsübungen, nachts sind zwei Pflegekräfte für 64 Bewohner im Dienst. Was ist das Problem?','Das Personal muss über 60 nicht selbstrettungsfähige Personen allein sichern, bis die Feuerwehr kommt; Räumungskonzept, jährliche Nachtübungen und Nachtbesetzung abstimmen','Die Pflegekräfte sind für die Brandmeldeanlage zuständig, daher fehlt die Wartung','Zwei Personen genügen immer, weil die Feuerwehr nach 5 Minuten vor Ort ist','Die Bewohner müssen in F90-Räumen untergebracht werden, dann entfällt die Räumung'],
        ['VB','Räumungsübungen finden nur alle zwei Jahre statt. Was ist das Problem?','Wissen verblasst, neue Kinder und neue Räume bedeuten neue Fluchtwege; mindestens jährlich üben, Sammelplätze festlegen, Übung auswerten','Es gibt kein Problem, zwei Jahre sind nach der Bauordnung ausreichend','Die Übungen belasten den Unterricht, sie sollten nur alle fünf Jahre stattfinden','Das Problem ist nur, dass die Übungen nicht in den Schulferien liegen'],
        ['VB','Der Sicherheitsstrom versorgt nur die Sicherheitsbeleuchtung. Was ist das Problem?','Bei Stromausfall fallen BMA, Alarmierung und Brandfallsteuerung aus, die Feuerwehr verliert die Anzeige; Sicherheitsstrom auch dafür vorsehen','Die Sicherheitsbeleuchtung braucht keinen Sicherheitsstrom, sie hat eigene Brandschutzklasse','Es gibt kein Problem, weil die Feuerwehr eigene Lampen mitbringt','Der Sicherheitsstrom muss die Heizung und die Küche mitversorgen'],
        ['VB','Ein größerer Brandabschnitt wird allein aus wirtschaftlichen Gründen gewählt, ohne Ausgleich. Was ist das Problem?','Mehr Fläche für Feuer und Rauch, mehr gefährdete Personen; nur mit Begründung und Ausgleich zulassen (zum Beispiel BMA mit Aufschaltung, Sprinkler), sonst Brandwand ergänzen','Wirtschaftliche Gründe genügen immer, die Abweichung ist damit gerechtfertigt','Der Brandabschnitt muss genau die doppelte Fläche haben, damit er wirtschaftlich bleibt','Es gibt kein Problem, solange der Brandabschnitt aus schwerentflammbaren Baustoffen besteht'],
        ['VB','Eine Aula mit 310 Plätzen wird nicht als Versammlungsstätte behandelt. Was ist das Problem?','Über 200 Besucher gelten strengere Anforderungen (Rettungswegbreiten nach Personenzahl, Bestuhlungsplan, Alarmierung); als Versammlungsstätte bewerten oder sinngemäß anwenden','Die Aula braucht nur eine Brandwand, ein Versammlungsstättenrecht gibt es nicht','Die Schwelle liegt bei 1.000 Besuchern, die Aula ist deshalb unbedenklich','Versammlungsstätten gelten nur für Gebäude über 22 m Höhe'],
        ['VB','Beide Ausgänge der Aula münden in ein Foyer, das als Pausenhalle dient. Was ist das Problem?','Brennt oder verraucht das Foyer, gibt es keinen zweiten Weg ins Freie; weiteren, vom Foyer unabhängigen Rettungsweg direkt ins Freie schaffen','Das Foyer ist als Pausenhalle brennbar, es muss in A1 ausgebaut werden','Ein Rettungsweg genügt, das Foyer ist ausreichend sicher','Die Ausgänge müssen mindestens 3 m breit sein, die Zahl der Wege ist unerheblich'],
        ['VB','Wie bewertest du in der VB-Klausur eine Abweichung im Konzept?','Ich prüfe, ob sie kompensiert wird und ob die Kompensation im Einsatz wirkt','Abweichungen sind immer unzulässig und werden gestrichen','Abweichungen gelten als genehmigt, sobald der Bauherr zustimmt','Abweichungen sind zulässig, wenn sie wirtschaftlich günstiger sind'],
        ['VB','Das Konzept nennt keine Räumungsübungen und keinen Brandschutzbeauftragten. Welchem Prüfpunkt ordnest du das zu?','Betrieblicher Brandschutz (7)','Brandbekämpfungsanlagen (5)','Anleiterstellen und Aufstellflächen (4)','Löschwasserrückhaltung (2)'],
        ['VB','Im Konzept fehlen Wandhydranten und eine Rauchableitung. Welchem Prüfpunkt ordnest du das zu?','Brandbekämpfungsanlagen (5)','Zugang und Zufahrt (3)','Löschwasserversorgung (1)','Betrieblicher Brandschutz (7)'],
        ['VB','Wie viele Rettungswege braucht eine Nutzungseinheit mit Aufenthaltsräumen?','Zwei','Einen','Drei','Vier'],
        ['VB','Welche Mindestmaße hat ein Fenster als Rettungsweg?','0,90 m × 1,20 m','0,60 m × 0,90 m','1,00 m × 1,50 m','0,50 m × 1,00 m'],
        ['VB','Ab welcher Rettungshöhe ist eine Feuerwehrzufahrt erforderlich?','Über 8 m','Über 5 m','Über 13 m','Über 22 m'],
        ['VB','Wann ist eine Brandmeldeanlage für die Feuerwehr wirksam?','Mit Aufschaltung auf die Leitstelle oder eine ständig besetzte Stelle','Sobald sie installiert ist','Wenn sie im Keller steht','Wenn sie nur die Nutzer alarmiert'],
        ['VB','Ab wie vielen Besuchern gilt die Versammlungsstättenverordnung?','Mehr als 200 Besucher','Mehr als 50 Besucher','Mehr als 500 Besucher','Mehr als 1.000 Besucher'],
        ['VB','Wie viel Prozent der Grundfläche soll die Rauchableitung in Hallen von Schulen betragen?','1 Prozent','10 Prozent','0,1 Prozent','5 Prozent'],
        ['VB','Welche Löschwassermenge verlangt ein B-Rohr etwa?','Etwa 800 l/min','Etwa 100 l/min','Etwa 400 l/min','Etwa 2.000 l/min'],
        ['VB','Nach welcher Norm wird eine Zufahrt für die Feuerwehr ausgebaut?','DIN 14090','DIN 4102','DIN 18230','DIN EN 13501'],
        ['VB','Wie groß muss die Rauchableitungsöffnung am Treppenraum mindestens sein, wenn sie oben liegt?','Mindestens 1 m²','Mindestens 0,10 m²','Mindestens 0,50 m²','Mindestens 5 m²'],
        ['VB','Nach welcher Richtlinie beurteilst du in der VB-Klausur einen Industriebau?','Nach der Industriebaurichtlinie (IndBauR NRW)','Nach der Versammlungsstättenverordnung','Nach der Schulbaurichtlinie','Nach der Hochhausrichtlinie'],
        ['VB','Für welche Industriebauten gilt die Industriebaurichtlinie nicht?','Für Industriebauten mit Aufenthaltsräumen höher als 22 m und für Reinraumgebäude','Für Industriebauten mit mehr als 5.000 m² Grundfläche','Für alle Lagergebäude','Für Industriebauten mit Werkfeuerwehr'],
        ['VB','Wonach richtet sich die zulässige Brandabschnittsfläche nach der IndBauR?','Nach Sicherheitskategorie, Feuerwiderstand der Bauteile und Geschosszahl','Nur nach der Grundstücksgröße','Nur nach der Zahl der Beschäftigten','Nur nach der Gebäudehöhe'],
        ['VB','Wie viele Sicherheitskategorien kennt die IndBauR?','K 1, K 2, K 3.1 bis K 3.4 und K 4','Nur K 1 bis K 3','K 1 bis K 10','Zwei: mit und ohne Sprinkleranlage'],
        ['VB','Was kennzeichnet die Sicherheitskategorie K 1?','Keine besonderen Maßnahmen für Brandmeldung und Brandbekämpfung','Selbsttätige Brandmeldeanlage','Werkfeuerwehr in Staffelstärke','Selbsttätige Feuerlöschanlage'],
        ['VB','Was kennzeichnet die Sicherheitskategorie K 2?','Selbsttätige Brandmeldeanlage','Keine besonderen Maßnahmen','Werkfeuerwehr in Gruppenstärke','Selbsttätige Feuerlöschanlage'],
        ['VB','Was kennzeichnet die Sicherheitskategorie K 4?','Selbsttätige Feuerlöschanlage','Selbsttätige Brandmeldeanlage allein','Werkfeuerwehr mit 3 Staffeln','Ständig besetzte Pforte'],
        ['VB','Welche Voraussetzung gilt für die Werkfeuerwehr der Kategorien K 3.1 bis K 3.4?','Staatlich anerkannt, Einsatzstelle jederzeit spätestens 5 Minuten nach Alarmierung erreichbar','Ehrenamtliche Kräfte, Einsatzstelle in 15 Minuten erreichbar','Anerkannt durch den Betreiber, Einsatzstelle in 10 Minuten erreichbar','Nur ein Brandschutzbeauftragter, jederzeit telefonisch erreichbar'],
        ['VB','Welche Brandabschnittsfläche gilt bei erdgeschossigen Bauten mit nichtbrennbaren tragenden Bauteilen in K 1?','1.800 m²','2.700 m²','4.500 m²','10.000 m²'],
        ['VB','Welche Brandabschnittsfläche gilt bei erdgeschossigen Bauten mit nichtbrennbaren tragenden Bauteilen in K 4?','10.000 m²','4.500 m²','3.600 m²','2.700 m²'],
        ['VB','Welche Bedingungen gelten bei K 1 bis K 3.4 für den Tabellenwert der Brandabschnittsfläche?','Gebäudebreite bis 40 m und Wärmeabzugsfläche von mindestens 5 %','Gebäudebreite bis 20 m und Wärmeabzugsfläche von mindestens 1 %','Gebäudebreite bis 60 m und keine Wärmeabzugsfläche','Höhe bis 10 m und Sprinklerschutz'],
        ['VB','Welcher Löschwasserbedarf gilt nach der IndBauR bei Abschnittsflächen bis 2.500 m²?','Mindestens 96 m³/h über zwei Stunden','Mindestens 48 m³/h über eine Stunde','Mindestens 192 m³/h über vier Stunden','Mindestens 400 l/min über 30 Minuten'],
        ['VB','Wie viel Löschwasser verlangt die IndBauR bei Abschnittsflächen über 4.000 m²?','Mindestens 192 m³/h über zwei Stunden','Mindestens 96 m³/h über zwei Stunden','Mindestens 48 m³/h über eine Stunde','Mindestens 500 m³/h über eine Stunde'],
        ['VB','Wie wird der Löschwasserbedarf zwischen 2.500 m² und 4.000 m² Abschnittsfläche ermittelt?','Linear zwischen 96 und 192 m³/h interpoliert','Es gilt immer der höhere Wert','Es gilt immer der niedrigere Wert','Nach Ermessen des Betreibers'],
        ['VB','Ab welcher Grundfläche verlangt die IndBauR eine befahrbare Umfahrt?','Bei insgesamt mehr als 5.000 m²','Bei mehr als 1.600 m²','Bei mehr als 2.000 m²','Bei mehr als 30.000 m²'],
        ['VB','Ab welcher Raumgröße verlangt die IndBauR Wandhydranten Typ F?','In Räumen mit mehr als 1.600 m² Grundfläche','In Räumen mit mehr als 200 m² Grundfläche','In Räumen mit mehr als 5.000 m² Grundfläche','In jedem Raum, unabhängig von der Größe'],
        ['VB','Ab welcher Summe der Grundflächen sind Feuerwehrpläne anzufertigen?','Über 2.000 m²','Über 200 m²','Über 5.000 m²','Über 30.000 m²'],
        ['VB','Ab welcher Summe der Grundflächen ist ein Brandschutzbeauftragter erforderlich?','Über 5.000 m²','Über 2.000 m²','Über 1.600 m²','Über 200 m²'],
        ['VB','Wie oft sind Betriebsangehörige nach der IndBauR zu belehren?','Bei Beginn und danach mindestens alle zwei Jahre','Nur bei Beginn der Tätigkeit','Jährlich','Alle fünf Jahre'],
        ['VB','Ab welcher Grundfläche braucht ein Geschoss nach der IndBauR mindestens zwei bauliche Rettungswege?','Über 1.600 m²','Über 200 m²','Über 5.000 m²','Über 2.000 m²'],
        ['VB','Wie weit darf nach der IndBauR ein Hauptgang von jeder Stelle höchstens entfernt sein?','15 m Lauflänge','35 m Lauflänge','50 m Lauflänge','5 m Lauflänge'],
        ['VB','Welche Entfernung zum Ausgang gilt bei mittlerer lichter Höhe bis 5 m ohne Alarmierungseinrichtung?','Höchstens 35 m','Höchstens 50 m','Höchstens 70 m','Höchstens 15 m'],
        ['VB','Wie weit darf die tatsächliche Lauflänge zum Ausgang von der Luftlinie abweichen?','Höchstens das 1,5-fache','Höchstens das Doppelte','Höchstens das 1,1-fache','Überhaupt nicht'],
        ['VB','Wie groß muss die Rauchableitungsöffnung eines innenliegenden Treppenraums nach der IndBauR mindestens sein?','Mindestens 1 m² freier Querschnitt, bedienbar vom Erdgeschoss und vom obersten Absatz','Mindestens 0,10 m², nur vom obersten Absatz bedienbar','Mindestens 5 m², nur automatisch auslösbar','Mindestens 0,50 m², nur im Erdgeschoss bedienbar'],
        ['VB','Ab welcher Grundfläche müssen Produktions- und Lagerräume nach der IndBauR entraucht werden können?','Über 200 m²','Über 1.600 m²','Über 5.000 m²','Über 2.000 m²'],
        ['VB','Welche Rauchableitung gilt für Räume bis 1.600 m²?','Öffnungen oben mit 1 % der Grundfläche oder im oberen Drittel der Außenwand mit 2 %, dazu Zuluft','Öffnungen mit 10 % der Grundfläche, ohne Zuluft','Keine Rauchableitung nötig','Nur maschinelle Anlagen mit 30.000 m³/h'],
        ['VB','Wie wird eine Rauchabzugsanlage ausgelöst?','Automatisch und von Hand von einer jederzeit zugänglichen Stelle','Nur von Hand durch den Betriebsleiter','Nur automatisch, ohne Handauslösung','Nur durch die Feuerwehr mit Schlüssel'],
        ['VB','Welche Brandmeldeanlage rechnet die IndBauR an?','Flächendeckend, selbsttätig, mit Maßnahmen gegen Falschalarme und Meldung zur Leitstelle','Jede Brandmeldeanlage, auch ohne Aufschaltung','Nur Handfeuermelder in den Fluren','Nur Rauchmelder im Büro'],
        ['VB','Welche Lagerabschnittsgröße gilt nach der IndBauR ohne selbsttätige Feuerlöschanlage in Lagergebäuden?','Höchstens 1.200 m², getrennt durch Freiflächen','Höchstens 5.000 m²','Höchstens 200 m²','Unbegrenzt bei Brandmeldeanlage'],
        ['VB','Ab welcher Lagerguthöhe sind in Lagergebäuden selbsttätige Feuerlöschanlagen vorgeschrieben?','Über 7,5 m','Über 2 m','Über 4,5 m','Über 22 m'],
        ['VB','Der Betreiber erhöht die Brandlast, die Sicherheitskategorie sinkt dadurch. Was gilt?','Es liegt eine Nutzungsänderung vor, bei höheren Anforderungen sind Bauantrag und Baugenehmigung nötig','Es ist nichts zu veranlassen','Es genügt eine Mitteilung an die Feuerwehr','Es genügt ein neuer Feuerwehrplan'],
        ['Stab','Welches Modell gilt bei Großeinsatzlage und Katastrophe in NRW?','Zwei-Stäbe-Modell: Einsatzleitung und Krisenstab','Ein-Stab-Modell unter dem Einsatzleiter','Drei-Stäbe-Modell mit Bezirksregierung','Stabsmodell nur für die Leitstelle'],
        ['Stab','Wer führt nach dem Zwei-Stäbe-Modell administrativ-organisatorisch?','Der Krisenstab (§ 36 BHKG)','Die Einsatzleitung (§ 37 BHKG)','Die Leitstelle','Der Kreisbrandmeister'],
        ['Stab','Wer entscheidet, ob eine Großeinsatzlage oder Katastrophe vorliegt?','Der HVB, beraten vom Kreisbrandmeister','Der Einsatzleiter allein','Die Leitstelle','Die Bezirksregierung'],
        ['Stab','Wofür steht die Führungsstufe D?','Führen mit Führungsstab','Führen ohne Führungsstab','Führen im Trupp','Führen durch den Gruppenführer'],
        ['Stab','Was ist ein SAE?','Stab für außergewöhnliche Ereignisse in kreisangehörigen Kommunen','Sondereinsatzeinheit der Polizei','Stab für administrative Einsätze im Kreis','Sachgebiet für Einsatzerfassung'],
        ['Stab','Welche Aufgabe hat das Sachgebiet S 2?','Lage','Personal und Innerer Dienst','Versorgung','Presse und Medienarbeit'],
        ['Stab','Welche Aufgabe hat das Sachgebiet S 4?','Versorgung','Lage','Einsatz','IuK'],
        ['Stab','Welche Aufgabe hat das Sachgebiet S 5?','Presse und Medienarbeit','Versorgung','Lage','IuK'],
        ['Stab','Welche Aufgabe hat das Sachgebiet S 6?','IuK (Information und Kommunikation)','Presse und Medienarbeit','Einsatz','Personal'],
        ['Stab','Wie legt man Sachgebiete bei knappem Personal zusammen?','S4 mit S1, S2 mit S3, S5 zu S2, S6 zu S3','S1 mit S2, S3 mit S4, S5 mit S6','Alle Sachgebiete zu einem zusammenfassen','S3 mit S5, S4 mit S6'],
        ['Stab','Was ist der erste Punkt des Sieben-Punkte-Plans bei Arbeitsaufnahme des Stabes?','Einsatzraum strukturieren','Eigenschutz veranlassen','Nachforderung kalkulieren','Kommunikation schaffen'],
        ['Stab','Was ist das Einsatztagebuch?','Ein urkundlicher, chronologischer Nachweis, gerichtsfest','Eine persönliche Notiz des Einsatzleiters','Eine Kräfteübersicht','Ein Pressetext'],
        ['Stab','Welche Farben hat der Vierfach-Nachrichtenvordruck?','Weiß, gelb, rot, grün','Weiß, blau, rot, grün','Weiß, gelb, rot, blau','Gelb, grün, blau, schwarz'],
        ['Stab','Welche fünf Punkte hat das Befehlsschema?','Lage, Auftrag, Durchführung, Versorgung, Führung und Kommunikation','Ziel, Mittel, Weg, Frist, Kontrolle','Wo, Wann, Was, Wie, Wer','Lage, Beurteilung, Entschluss, Planung, Kontrolle'],
        ['Stab','Wer beruft den Krisenstab ein?','Der HVB','Der Einsatzleiter','Die Leitstelle','Der Kreisbrandmeister allein'],
        ['Stab','Wann ist die Sofortmeldung nach dem Meldeerlass NRW abzugeben?','Spätestens 30 Minuten nach Bekanntwerden','Spätestens 2 Stunden nach Bekanntwerden','Spätestens 12 Stunden nach Bekanntwerden','Erst am nächsten Werktag'],
        ['Stab','Ab wie vielen Personen ist eine Räumung oder Evakuierung nach dem Meldeerlass meldepflichtig?','Mehr als 50 Personen','Mehr als 10 Personen','Mehr als 500 Personen','Mehr als 1.000 Personen'],
        ['Stab','Was geht mit Arbeitsaufnahme des Krisenstabs auf ihn über?','Das Meldewesen und die Bevölkerungswarnung','Die operativ-taktische Führung','Die Aufgaben der Leitstelle','Die Einsatzleitung vor Ort'],
        ['Stab','Wie läuft der Führungsvorgang nach FwDV 100 ab?','Lagefeststellung, Planung, Befehlsgebung, danach von vorn','Befehlsgebung, Planung, Lagefeststellung','Planung, Befehlsgebung, Nachbereitung','Alarmierung, Anfahrt, Einsatz'],
        ['Stab','Wofür steht das F in FOR-DEC?','Facts','Fehler','Führung','Fristen'],
        ['Stab','Welches Risiko birgt die Gruppenentscheidung?','Illusion der Einstimmigkeit','Zu viele kritische Stimmen','Zu lange Informationssuche','Zu große Risikofreude durch Einzelne'],
        ['Stab','Wie arbeitet man in der Stabsarbeit mit der Zeit?','Zeitstrahl mit Rückwärtsplanung','Planung nur für den worst case','Planung ohne Zeitannahmen','Starre Zeitvorgaben ohne Annahmen'],
        ['Stab','Wie ist ein Second Hit nach HEIKAT definiert?','Ein zeitlich versetzter Zweitanschlag','Anschläge an verschiedenen Orten zur Überlastung der Gefahrenabwehr','Anschläge mit verschiedenen Tatmitteln','Ein Anschlag ausschließlich auf Einsatzfahrzeuge'],
        ['Stab','Wie ist ein Multiple Hit nach HEIKAT definiert?','Miteinander verbundene Anschläge an verschiedenen Orten, um die Gefahrenabwehr zu überlasten','Ein zeitlich versetzter Zweitanschlag am selben Ort','Anschläge mit verschiedenen Tatmitteln','Ein Anschlag mit mehreren Tätern an einem Ort'],
        ['Stab','Wie ist ein Combined Hit nach HEIKAT definiert?','Anschläge mit verschiedenen Tatmitteln','Ein zeitlich versetzter Zweitanschlag','Verbundene Anschläge an verschiedenen Orten','Ein Anschlag mit einer Waffe'],
        ['Stab','Was hat in der ersten Phase nach HEIKAT oberste Priorität?','Die Beurteilung, ob es ein Anschlag sein könnte, und was das für die Ordnung des Raumes bedeutet','Die Einrichtung der Patientenablage','Die Pressemitteilung','Die Alarmierung weiterer Feuerwehren'],
        ['Stab','Gibt es nach HEIKAT einen Ja/Nein-Algorithmus zur Erkennung eines Anschlags?','Nein, es gibt nur Indikatoren wie viele Verletzte ohne ersichtlichen Grund oder ungewöhnliche Verletzungsmuster','Ja, eine Checkliste mit festen Ja/Nein-Fragen','Ja, die Leitstelle entscheidet nach einem Schema','Nein, die Feststellung ist allein der Polizei vorbehalten'],
        ['Stab','Wofür steht das erste A in AAAACEEEE nach dem HEIKAT-Abkürzungsverzeichnis?','Angstreaktion','Atemgifte','Atomare Gefahren','Ausbreitung'],
        ['Stab','Reicht die Gefahrenmatrix AAAACEEEE bei einem Anschlag nach HEIKAT in der bisherigen Tiefe aus?','Nein, die Gefahr eines Anschlags und die bewusste Schädigung von Einsatzkräften sind darin nicht erfasst','Ja, sie deckt alle Gefahren ab','Ja, aber nur bei Bränden','Nein, sie ist bei Anschlägen nicht anzuwenden'],
        ['Stab','Welche Tatmittel nennt HEIKAT?','USBV, Schusswaffen, Messer und Fahrzeuge','Nur Schusswaffen','Nur Sprengstoff','Nur ABC-Stoffe'],
        ['Stab','Wer legt die Zonen bei einer Bedrohungslage nach der AGBF-Fachempfehlung fest?','Die Polizei','Die Einsatzleitung der Feuerwehr','Der Rettungsdienst','Der Krisenstab'],
        ['Stab','Wer arbeitet im roten Bereich nach HEIKAT?','Ausschließlich die Polizei','Polizei und Feuerwehr gemeinsam','Der Rettungsdienst mit Polizeischutz','Alle Kräfte der Gefahrenabwehr'],
        ['Stab','Wie verhalten sich nichtpolizeiliche Kräfte, die sich im roten Bereich befinden, nach HEIKAT?','Rückzug unter Nutzung von Deckung, minimale Einsatzdauer und minimaler Kräfteeinsatz','Sie bleiben und beginnen mit der Versorgung','Sie bleiben im Fahrzeug und warten','Sie bilden eine Patientenablage'],
        ['Stab','Was dürfen Kräfte im roten Bereich bei einzelnen Verletzten tun?','Sie nehmen sie im Rückzug nach eigenem Ermessen mit, solange der Eigenschutz gewahrt bleibt','Sie müssen alle Verletzten vorsichten','Sie müssen alle Verletzten zurücklassen','Sie leisten umfassende Erstversorgung'],
        ['Stab','Was steht im gelben Bereich nach HEIKAT im Vordergrund?','Lebensrettende Sofortmaßnahmen und schnelle Überführung in den sicheren Bereich','Umfassende Behandlung der Verletzten','Die Durchsuchung nach Sprengmitteln','Die Betreuung Unverletzter'],
        ['Stab','Wer räumt den roten Bereich nach HEIKAT?','Die Polizei','Die Feuerwehr','Der Rettungsdienst','Die Einsatzleitung'],
        ['Stab','Du bemerkst bei einem Verletzten eine Waffe oder ein Sprengmittel. Was tust du nach HEIKAT?','Nicht berühren, sofort der polizeilichen Einsatzleitung melden und zurückziehen','Entschärfen oder wegbringen','Dem Verletzten abnehmen und sichern','Ignorieren und weiter versorgen'],
        ['Stab','Was bedeutet das Auffinden von Waffen oder Sprengmitteln für den gelben Bereich?','Er wird zum roten Bereich','Er bleibt gelb','Er wird zum grünen Bereich','Er wird aufgelöst'],
        ['Stab','Wo werden Behandlungs- und Betreuungsplätze nach HEIKAT eingerichtet?','Erst im grünen, sicheren Bereich','Im roten Bereich','Im gelben Bereich','Überall nach Bedarf'],
        ['Stab','Wie viele Patientenablagen sollen nach HEIKAT besonders in dynamischen Lagen eingerichtet werden?','Nur eine','Mindestens zwei','Eine je Zone','So viele wie Verletztengruppen'],
        ['Stab','Wohin gehen nach HEIKAT die Erkenntnisse der Erkundung?','Detailliert und zeitnah an die alarmierende Stelle, damit keine weiteren Kräfte in den Gefahrenbereich einfahren','Nur an die Presse','Nur an den nächsten Rettungswagen','Erst nach dem Einsatz in den Bericht'],
        ['Stab','Was ist das „Rote Telefon“ nach HEIKAT?','Eine freie Kommunikationsleitung zwischen den Leitstellen mit festen Ansprechpartnern','Ein Notruf für Bürger','Ein Funkkanal der Einsatzkräfte','Ein Alarmgerät im Stab'],
        ['Stab','Auf welchen Führungsebenen empfiehlt HEIKAT Verbindungspersonen?','Auf allen Ebenen','Nur im Krisenstab','Nur an der Einsatzstelle','Nur in der Leitstelle'],
        ['Stab','Wer führt den Einsatz bei Bedrohungs- und Schadenlagen nach dem HEIKAT-Plakat?','Die Polizei','Die Feuerwehr','Der Rettungsdienst','Das THW'],
        ['Stab','Was ist bei Straßensperrungen der Polizei nach HEIKAT zu beachten?','Sie dürfen die Einsatzmöglichkeiten der Gefahrenabwehr nicht übermäßig beeinträchtigen','Sie sind ohne Abstimmung hinzunehmen','Sie sind von der Feuerwehr aufzuheben','Sie gelten nur für Zivilfahrzeuge'],
        ['Stab','Wofür steht die Führungsstufe D im Fallbeispiel Stabsarbeit?','Führen mit Führungsstab','Führen ohne Führungsstab','Führen im Trupp','Führen mit Krisenstab allein'],
        ['Stab','Wie lautet im Fallbeispiel Stabsarbeit die Aufgabe des S3 in Themenfeld 2?','Entschluss fassen, Einsatzschwerpunkte bilden und eine Einsatzstruktur erarbeiten','Pressetexte entwerfen','Die Verpflegung planen','Das Einsatztagebuch führen'],
        ['Stab','Was ist in Themenfeld 3 des Fallbeispiels Stabsarbeit gefordert?','Ein Einsatzbefehl für einen beliebigen Einsatzabschnitt nach FwDV 100','Ein Zeitstrahl der Lage','Eine Pressemitteilung','Eine Kräfteübersicht für den Krisenstab'],
        ['Stab','Wer stellt im Fallbeispiel die Zonen ein und passt sie an?','Die Polizei, die Zonen sind nicht statisch','Die Feuerwehr einmalig bei Eintreffen','Der Rettungsdienst','Der HVB']
      ]
    }
  };
  const VIEW={ibk:'v-lb-ibk-mc',rm:'v-lb-feuak-mc',kl2:'v-lb-vb-mc'};
  const SFX={ibk:'-lbi',rm:'-lbr',kl2:'-lbk'};
  const shuffle=a=>{ const r=a.slice(); for(let i=r.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [r[i],r[j]]=[r[j],r[i]]; } return r; };
  const quizzes={};

  // Fragen im Format der IdF-Klausur: Teil = Themenbereich, richtige Antwort steht zufällig verteilt
  function toQuiz(set){
    return set.q.map((x,i)=>{
      const o=shuffle([0,1,2,3]), opts=o.map(k=>x[2+k]);
      return {id:i+1,cat:x[0],type:'mc',q:x[1],opts:opts,correct:o.indexOf(0),exp:'Richtig: '+x[2]};
    });
  }
  // Gleicher Aufbau wie die IdF-Klausur (Lernmodus mit „Antwort prüfen“, Prüfungsmodus, Filter, Lernstand)
  function markup(k){
    const s=SFX[k], G='LBQ_'+k;
    const ic='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">';
    return ''
    +'<div class="quiz-disclaimer">Die Fragen fragen die Stichpunkte ab. Die falschen Antworten sind thematisch passend gewählt. Die Klausur selbst ist anwendungsorientiert, die Tests ersetzen das Üben der Klausuraufgaben nicht.</div>'
    +'<div class="quiz-topcat" id="quiz-topcat'+s+'" role="group" aria-label="Teil wählen"></div>'
    +'<div class="quiz-mode-bar">'
    +'<button class="quiz-mode-btn active" id="quiz-mode-learn'+s+'" onclick="'+G+'.setMode(\'learn\')">'+ic+'<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg> Lernmodus</button>'
    +'<button class="quiz-mode-btn" id="quiz-mode-exam'+s+'" onclick="'+G+'.setMode(\'exam\')">'+ic+'<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg> Prüfungsmodus</button>'
    +'</div>'
    +'<div id="quiz-learn'+s+'" class="quiz-panel"><div class="quiz-learn-inner" id="quiz-learn-inner'+s+'">'
    +'<div class="quiz-progress-bar"><div class="quiz-progress-fill" id="quiz-progress'+s+'" style="width:0%"></div></div>'
    +'<div class="quiz-meta"><span class="quiz-cat" id="quiz-cat'+s+'"></span><span class="quiz-counter" id="quiz-counter'+s+'"></span><span class="quiz-retry-tag" id="quiz-retry-tag'+s+'"></span>'
    +'<button class="quiz-bm-btn" id="quiz-bm-btn'+s+'" onclick="'+G+'.toggleBookmark()" title="Frage merken">☆</button></div>'
    +'<div class="quiz-type-badge" id="quiz-type-badge'+s+'"></div>'
    +'<div class="quiz-q" id="quiz-q'+s+'"></div>'
    +'<div class="quiz-img hidden" id="quiz-img'+s+'"></div>'
    +'<div class="quiz-src" id="quiz-meta'+s+'"></div>'
    +'<div id="quiz-opts'+s+'"></div>'
    +'<div class="quiz-exp hidden" id="quiz-exp'+s+'"></div>'
    +'<div class="quiz-note hidden" id="quiz-note'+s+'"></div>'
    +'<div class="quiz-actions"><button class="quiz-back-btn hidden" id="quiz-back'+s+'" onclick="'+G+'.back()">← Zurück</button>'
    +'<button class="quiz-skip-btn" id="quiz-skip'+s+'" onclick="'+G+'.skip()">Überspringen →</button>'
    +'<button class="quiz-next-btn hidden" id="quiz-next'+s+'" onclick="'+G+'.next()">Weiter →</button></div>'
    +'<button class="quiz-report-btn" onclick="SHELL.reportQuiz(\''+s+'\')">Fehler in dieser Frage melden</button>'
    +'</div><div class="quiz-summary hidden" id="quiz-summary'+s+'"></div>'
    +'<div class="quiz-filter-panel" id="quiz-filter-panel'+s+'"><button class="quiz-filter-toggle" id="quiz-filter-toggle'+s+'" onclick="'+G+'.toggleFilters()">'
    +'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="11" y1="18" x2="13" y2="18"/></svg>'
    +'<span class="qft-label">Filter</span><span class="qft-status" id="qft-status'+s+'"></span><span class="qft-chevron" id="qft-chevron'+s+'">▼</span></button>'
    +'<div class="quiz-filter-body" id="quiz-filter-body'+s+'">'
    +'<div class="quiz-filter-group"><div class="quiz-filter-group-label">Modus</div><div class="quiz-filter-bar-inner">'
    +'<button class="quiz-filter-btn active" id="quiz-filter-all'+s+'" onclick="'+G+'.setFilter(\'all\')">Alle</button>'
    +'<button class="quiz-filter-btn" id="quiz-filter-bm'+s+'" onclick="'+G+'.setFilter(\'bookmarked\')">★ Gemerkte</button>'
    +'<button class="quiz-filter-btn" id="quiz-filter-wrong'+s+'" onclick="'+G+'.setFilter(\'wrong\')">✗ Falsche</button>'
    +'<button class="quiz-filter-btn" id="quiz-filter-due'+s+'" onclick="'+G+'.setFilter(\'due\')">↻ Fällig</button></div></div>'
    +'<div class="quiz-filter-group"><div class="quiz-filter-group-label">Teil</div><div class="quiz-cat-bar" id="quiz-cat-bar'+s+'"></div></div>'
    +'<div class="quiz-filter-footer"><div class="quiz-filter-status" id="quiz-filter-status'+s+'"></div><button class="quiz-shuffle-btn" onclick="'+G+'.reshuffle()">⇄ Mischen</button></div>'
    +'</div></div>'
    +'<div class="quiz-tools-row"><button class="quiz-mastery-open-btn" onclick="'+G+'.openMastery()">'
    +'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="6" height="18" rx="1"/><rect x="9" y="8" width="6" height="13" rx="1"/><rect x="16" y="13" width="6" height="8" rx="1"/></svg> Lernstand</button></div>'
    +'</div>'
    +'<div id="quiz-exam'+s+'" class="quiz-panel hidden">'
    +'<div class="quiz-exam-timer-bar hidden" id="quiz-exam-timer-bar'+s+'"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg><span id="quiz-exam-time'+s+'">45:00</span><span class="qetb-label">verbleibend</span></div>'
    +'<div id="quiz-exam-questions'+s+'"></div>'
    +'<div id="quiz-exam-footer'+s+'"><button class="quiz-submit-btn" onclick="'+G+'.submitExam()">Abgeben ✓</button><div class="quiz-exam-warn hidden" id="quiz-exam-warn'+s+'"></div></div>'
    +'<div class="quiz-result hidden" id="quiz-result'+s+'"></div>'
    +'</div>'
    +'<div class="quiz-mastery-modal hidden" id="quiz-mastery-modal'+s+'" onclick="if(event.target===this)'+G+'.closeMastery()"><div class="quiz-mastery-modal-box" onclick="event.stopPropagation()">'
    +'<div class="quiz-mastery-modal-header"><span class="quiz-mastery-title">Lernstand</span><div class="quiz-mastery-modal-actions"><button class="quiz-mastery-reset" onclick="'+G+'.resetMastery()">Zurücksetzen</button><button class="quiz-mastery-close" onclick="'+G+'.closeMastery()" title="Schließen">✕</button></div></div>'
    +'<div class="quiz-mastery-grid" id="quiz-mastery-grid'+s+'"></div>'
    +'<div class="quiz-mastery-legend"><span class="qml qml-ok"></span>Richtig&nbsp;<span class="qml qml-err"></span>Falsch&nbsp;<span class="qml qml-un"></span>Noch nicht gesehen</div>'
    +'<div class="quiz-mastery-cats" id="quiz-mastery-cats'+s+'"></div></div></div>';
  }
  return {
    SETS,
    init(key){
      const v=document.getElementById(VIEW[key]); if(!v) return;
      if(!quizzes[key]){
        const host=v.querySelector('.lbmc'); if(!host) return;
        host.className='lbmc quiz-html';
        host.innerHTML=markup(key);
        const G='LBQ_'+key, n='bvi_lbq_'+key+'_';
        quizzes[key]=window[G]=makeQuiz({G:G,view:VIEW[key],sfx:SFX[key],minutes:45,topCats:true,shuffle:true,
          keys:{bm:n+'bm',mastery:n+'mastery',srs:n+'srs',stats:n+'stats',cat:n+'cat'},
          Q:toQuiz(SETS[key])});
      }
      quizzes[key].init();
    }
  };
})();
