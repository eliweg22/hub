/* ============ HIER PFLEGST DU ALLES ============
   Beschreibung und Changelog: Markdown wie bei Modrinth, Text zwischen Backticks ` ` (mehrzeilig möglich).
   Neues Projekt = einen Block kopieren, anpassen, fertig.
   typ: 'mod' | 'tp' | 'modpack'
   datei: 'mods/name.jar' (Ordner im Repo) ODER ein kompletter Link (MediaFire, Drive ...)
   loader (nur Mod/Modpack): 'fabric' | 'forge' | 'neoforge' | 'quilt'
   umgebung: 'client' | 'server' | 'beides'
   Optionale Felder einfach weglassen: youtube, icon, galerie, links, abhaengigkeiten, changelog */
const SEITE = {
  name: 'EliWeg22 Hub',
  logo: 'logo.png',                // Logo (fehlt es, wird der Name angezeigt)
  home: 'https://eliweg22.github.io/'
};

const PROJEKTE = [
  {
    id: 'beispiel-mod',
    typ: 'mod',
    titel: 'Beispiel-Mod',
    kurz: 'Eine kurze Zeile für die Übersicht.',
    beschreibung: `
## Was kann die Mod?
Beschreibung mit **fett**, *kursiv* und [Links](https://eliweg22.github.io/).

- Punkt eins
- Punkt zwei

> Hinweis oder Zitat

| Feature | Status |
|---|---|
| Server | ja |
| Client | ja |

![Bild](bilder/shot1.png)
`,
    youtube: 'dQw4w9WgXcQ',        // ID oder kompletter Link, optional
    icon: 'bilder/beispiel-mod.png',
    autor: 'EliWeg22',
    kategorien: ['Technologie', 'Optimierung'],
    umgebung: 'beides',
    links: { Quellcode: 'https://github.com/eliweg22', Discord: '', Wiki: '' },
    galerie: [{ bild: 'bilder/shot1.png', titel: 'Screenshot 1' }],
    abhaengigkeiten: [
      { name: 'Fabric API', kurz: 'Beliebige kompatible', link: 'https://modrinth.com/mod/fabric-api' }
    ],
    versionen: [
      { name: '1.1.0', mc: ['1.21.1', '1.21'], loader: ['fabric'], datei: 'mods/beispiel-1.1.0.jar', datum: '2026-12-15', changelog: 'Fehler behoben.' },
      { name: '1.0.0', mc: ['1.20.1'], loader: ['fabric', 'forge'], datei: 'https://www.mediafire.com/file/xyz', datum: '2026-11-01', changelog: 'Erste Version.' }
    ]
  },

   
{
    id: 'sam-pvp-pack',
    typ: 'tp',
    titel: 'Sam__345 PvP Pack',
    kurz: 'PvP-Texturepack für Sam__345 mit angepassten Waffen, HUD und Mod-GUIs.',
    beschreibung: `
## Was steckt im Pack?
PvP-Texturepack für **Sam__345** mit angepassten Texturen und Modellen für den Kampf sowie zahlreichen GUI-Anpassungen.

- **PvP & Items:** Schwerter, Bogen, Armbrust, Enderperle, Goldener Apfel, Pfeile, Schild, Feuer sowie Totem-Partikel und HUD/Herz-Sprites[cite: 1]
- **Mod-Support:** Zahlreiche angepasste GUI-Texturen (u. a. AE2, Mekanism, Refined Storage, Twilight Forest, Iron Furnaces, Sophisticated Core)[cite: 1]
`,
    icon: 'bilder/sam-pvp-pack.png',
    autor: 'EliWeg22',
    kategorien: ['PvP', 'GUI'],
    versionen: [
      { name: '1.0', mc: ['1.21.11'], datei: 'tp/sam-pvp-pack.zip', datum: '2026-12-17', changelog: 'Erste Version des PvP-Packs für Sam__345.' }
    ]
  },

  {
    id: 'beispiel-modpack',
    typ: 'modpack',
    titel: 'Beispiel-Modpack',
    kurz: 'Vanilla+ mit 40 Mods.',
    beschreibung: 'Beschreibung des Modpacks.\n\nEnthaltene Mods: Sodium, Lithium, ...',
    icon: 'bilder/beispiel-pack.png',
    autor: 'EliWeg22',
    kategorien: ['Abenteuer'],
    umgebung: 'beides',
    versionen: [
      { name: '1.0', mc: ['1.21.1'], loader: ['fabric'], datei: 'modpacks/beispiel-1.0.mrpack', datum: '2026-12-12', changelog: 'Release.' }
    ]
  }
];
