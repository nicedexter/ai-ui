# FS.19.BE — Filesystem Explorer Skill

**Component:** BE (Agent)
**Status:** Draft
**Author:** Manuel Spuhler
**Date:** 2026-03-08
**Dependencies:** FS.14 (Data Observatory), desktop-commander MCP

---

## Objectif

Créer un skill d'exploration de filesystem intelligent qui va au-delà du scan structurel actuel (`filesystem_scan`) pour produire un **résumé sémantique** du contenu d'un répertoire : de quoi parlent les fichiers, quels domaines/thèmes sont présents, quelle est la "carte mentale" du dossier.

Le skill utilise **desktop-commander** (MCP server) comme couche d'accès filesystem, permettant à un agent LLM d'explorer, lire et analyser les fichiers de manière autonome.

---

## Problème actuel

Le `filesystem_scan` (tools.ts) fait un `fs.readdir` récursif et retourne :
- Compteurs (fichiers, dossiers, taille totale)
- Distribution par type d'extension
- Top dossiers par taille
- Fichiers récents / plus gros
- Timeline de croissance

**Ce qui manque :**
- Aucune lecture du contenu → on ne sait pas *de quoi parlent* les fichiers
- Les noms de dossiers/fichiers sont le seul signal sémantique
- Pas de regroupement thématique (un dossier "formation" et un dossier "ecogestes" pourraient être liés au Green IT)
- Pas de résumé en langage naturel exploitable

---

## Architecture

### Pipeline en 3 passes

```
┌─────────────────────────────────────────────────────┐
│  Passe 1 : Scan structurel                          │
│  (desktop-commander → list_directory, file_info)     │
│  → arborescence complète + métadonnées              │
├─────────────────────────────────────────────────────┤
│  Passe 2 : Échantillonnage sémantique               │
│  (desktop-commander → read_file sur échantillon)     │
│  → extraits de contenu pour fichiers clés           │
├─────────────────────────────────────────────────────┤
│  Passe 3 : Synthèse                                 │
│  (LLM → résumé structuré + classification)          │
│  → DomainReport JSON                                │
└─────────────────────────────────────────────────────┘
```

### Passe 1 — Scan structurel

Via desktop-commander MCP tools :
- `list_directory` récursif (profondeur configurable, défaut 5)
- Pour chaque fichier : nom, extension, taille, date de modification
- Pour chaque dossier : nombre d'enfants, taille agrégée

**Output** : `StructuralScan` (même shape que l'actuel `filesystem_scan`, enrichi)

### Passe 2 — Échantillonnage sémantique

L'agent LLM choisit quels fichiers lire en se basant sur le scan structurel. Stratégie d'échantillonnage :

| Type de fichier | Stratégie | Limite |
|-----------------|-----------|--------|
| `.md`, `.txt` | Lire les 50 premières lignes (titre + intro) | Max 20 fichiers |
| `.csv`, `.tsv` | Lire le header + 3 premières lignes de données | Max 10 fichiers |
| `.json` | Lire les clés de premier niveau | Max 10 fichiers |
| `.pdf` | Lire le nom + taille (lecture contenu future via MCP) | Métadonnées seules |
| `.pptx`, `.docx` | Nom + taille | Métadonnées seules |
| Images/Vidéos | Nom + taille + date | Métadonnées seules |
| `README.md` | **Toujours lire** (priorité max) | Tous |

**Budget total** : max ~50 lectures de fichier par exploration (configurable).

L'agent sélectionne les fichiers à lire intelligemment :
1. Tous les `README.md`
2. Un fichier par dossier de premier niveau (le plus récent ou le plus gros .md/.txt)
3. Les fichiers aux noms les plus "parlants" (heuristique LLM)

**Output** : `SemanticSamples[]` — extraits de contenu indexés par chemin

### Passe 3 — Synthèse LLM

Le LLM reçoit le scan structurel + les échantillons et produit un `DomainReport` :

```typescript
interface DomainReport {
  /** Résumé en 2-3 phrases du contenu global */
  summary: string

  /** Thèmes/domaines identifiés */
  domains: DomainCluster[]

  /** Métriques structurelles (repris du scan) */
  metrics: {
    totalFiles: number
    totalFolders: number
    totalSize: string  // formatté
    dominantType: string  // extension la plus fréquente
  }

  /** Fichiers notables (importants, gros, récents) */
  highlights: FileHighlight[]

  /** Suggestions d'actions */
  suggestions: Suggestion[]
}

interface DomainCluster {
  /** Nom du domaine identifié (ex: "Green IT", "Formation", "Rapports annuels") */
  name: string
  /** Description en 1-2 phrases */
  description: string
  /** Dossiers et fichiers qui appartiennent à ce domaine */
  folders: string[]
  /** Nombre de fichiers dans ce cluster */
  fileCount: number
  /** Taille totale */
  size: string
  /** Mots-clés extraits */
  keywords: string[]
}

interface FileHighlight {
  path: string
  reason: string  // "Plus gros fichier", "Modifié récemment", "README principal"
  size: string
  modified: string
  /** Résumé du contenu si échantillonné */
  contentSummary?: string
}

interface Suggestion {
  type: 'cleanup' | 'organize' | 'explore' | 'archive'
  title: string
  description: string
  /** Fichiers/dossiers concernés */
  targets: string[]
}
```

---

## API

### `POST /api/explore`

**Request :**
```json
{
  "path": "/optional/path/to/explore",
  "depth": 5,
  "sampleBudget": 50,
  "language": "fr"
}
```

| Champ | Type | Défaut | Description |
|-------|------|--------|-------------|
| `path` | string | `CONTENT_ROOT` | Répertoire à explorer |
| `depth` | number | `5` | Profondeur max du scan récursif |
| `sampleBudget` | number | `50` | Nombre max de fichiers à lire (passe 2) |
| `language` | string | `"fr"` | Langue du résumé (`"fr"` ou `"en"`) |

**Response :**
```json
{
  "success": true,
  "report": { /* DomainReport */ },
  "scan": { /* StructuralScan brut pour les widgets */ },
  "widgets": [ /* Widget[] prêts à afficher */ ]
}
```

### Intégration Observatory

Le endpoint `/api/observatory` actuel peut déléguer à `/api/explore` pour enrichir ses widgets avec les données sémantiques. Le `DomainReport` alimente :
- Widget "Domain Map" — clusters thématiques en carte
- Widget "Highlights" — fichiers notables avec résumé
- Widget "Suggestions" — actions recommandées

---

## Intégration desktop-commander

### Configuration MCP

```typescript
// packages/agent/src/config/mcp.ts
export const MCP_CONFIG = {
  desktopCommander: {
    command: 'npx',
    args: ['-y', 'desktop-commander'],
  },
  // ...
}
```

### Outils MCP utilisés

| Outil desktop-commander | Usage dans le skill |
|------------------------|---------------------|
| `list_directory` | Passe 1 — scan récursif |
| `read_file` | Passe 2 — lecture d'échantillons |
| `get_file_info` | Passe 1 — métadonnées détaillées |
| `search_files` | Recherche ciblée (README, patterns) |

### Agent OpenAI SDK

L'agent reçoit les outils desktop-commander comme tools MCP et les utilise de manière autonome :

```typescript
const explorerAgent = new Agent({
  name: "Filesystem Explorer",
  model: MODEL,
  instructions: `You are a filesystem explorer. Your job is to understand
    what a directory contains and what it's about.

    Phase 1: Use list_directory to map the structure.
    Phase 2: Use read_file to sample key files (README.md first, then
    one representative file per folder).
    Phase 3: Produce a DomainReport JSON.

    Always respect the sample budget. Prioritize breadth over depth.`,
  tools: [/* desktop-commander MCP tools */],
})
```

---

## Sécurité & Limites

| Règle | Détail |
|-------|--------|
| **Périmètre** | Par défaut restreint à `CONTENT_ROOT`. Chemins hors périmètre rejetés avec erreur 403. |
| **Budget lecture** | Max 50 fichiers lus par exploration (configurable). Empêche un scan trop coûteux. |
| **Taille max par fichier** | Ne lit que les 10 premières KB d'un fichier (suffisant pour header/intro). |
| **Fichiers sensibles** | Skip automatique des `.env`, `.key`, `.pem`, `credentials.*`, `.git/`. |
| **Timeout** | 60s max pour l'exploration complète. Retourne un résultat partiel si timeout. |
| **Profondeur** | Max 10 niveaux (même si demandé plus). |

---

## Différence avec l'existant

| | `filesystem_scan` (actuel) | `filesystem-explorer` (ce ticket) |
|-|---------------------------|-----------------------------------|
| Accès FS | `fs.readdir` direct Node | desktop-commander MCP |
| Lit le contenu | Non | Oui (échantillon) |
| Comprend le sujet | Non | Oui (LLM synthèse) |
| Regroupe par thème | Non (par dossier/extension) | Oui (DomainCluster) |
| Suggestions | Non | Oui (cleanup, organize, archive) |
| Résumé langage naturel | Non | Oui (multilingue) |
| Temps d'exécution | ~1s | ~10-30s (LLM + lectures) |

---

## Plan d'implémentation

1. **Installer et connecter desktop-commander** comme MCP server dans l'agent
2. **Créer `packages/agent/src/routes/explore.ts`** — endpoint Hono
3. **Créer `packages/agent/src/lib/explorer-agent.ts`** — agent OpenAI SDK avec outils MCP
4. **Créer `packages/agent/src/lib/explorer-widgets.ts`** — builders de widgets pour le DomainReport
5. **Brancher sur observatory** — enrichir `/api/observatory` avec les données sémantiques
6. **Tests** — dossier de test avec structure connue pour valider les 3 passes

---

## Open Questions

- **[NEEDS INPUT]** desktop-commander est-il le bon MCP, ou faut-il un MCP filesystem plus léger ? (desktop-commander expose aussi execute_command, qui est plus risqué)
- **[NEEDS INPUT]** Faut-il un cache ? Si l'utilisateur explore le même dossier 5 min plus tard, on re-scanne tout ou on sert un résultat précédent ?
- **[NEEDS INPUT]** La passe 3 (synthèse LLM) est-elle acceptable niveau latence (~10-30s) ou faut-il un mode "fast" sans LLM ?

---

## Critères d'acceptation

- [ ] L'agent explore un dossier via desktop-commander MCP (pas de `fs` direct)
- [ ] Le résumé identifie correctement les thèmes/domaines (testé sur `workspaces/manuel/content/`)
- [ ] Le budget de lecture est respecté (max N fichiers lus)
- [ ] Les fichiers sensibles ne sont jamais lus
- [ ] Le `DomainReport` est valide et parseable
- [ ] Les widgets observatory s'enrichissent avec les données sémantiques
- [ ] Timeout graceful avec résultat partiel
- [ ] Fonctionne en français et en anglais

---

## Références

- FS.14 — Data Observatory (scan structurel actuel)
- `packages/agent/src/lib/tools.ts` — `filesystem_scan` tool existant
- `packages/agent/src/config/mcp.ts` — configuration desktop-commander
- desktop-commander MCP — https://github.com/anthropics/desktop-commander
