# Guide d'installation de Cursor

**Objectif:** Configurer un espace de travail IA capable de lire vos documents (PDF, Word, Excel), écrire des fichiers et exécuter des commandes.

> **Ce guide utilise Cursor comme exemple, mais les concepts s'appliquent à tous les espaces de travail IA locaux** (GitHub Copilot, Kilo Code, Windsurf, Antigravity, etc.).

---

## Sommaire

### Partie 1: Installation de base

1. [Installer Cursor](#1-installer-cursor)
2. [Configurer la confidentialité](#2-configurer-la-confidentialité)
3. [Installer l'extension Office Viewer](#3-installer-lextension-office-viewer)

### Partie 2: Lecture de documents

4. [Option A: Convertir en Markdown (recommandé)](#4-option-a-convertir-en-markdown)
5. [Option B: Configurer un serveur MCP](#5-option-b-configurer-un-serveur-mcp)

### Compléments

- [Pourquoi un espace de travail IA local?](#pourquoi-un-espace-de-travail-ia-local)
- [Comprendre les formats de fichiers](#comprendre-les-formats-de-fichiers)
- [Outils complémentaires](#outils-complémentaires)
- [Vérifier votre installation](#vérifier-votre-installation)
- [Ressources](#ressources)

---

# Partie 1: Installation de base

Ces trois étapes suffisent pour commencer à travailler.

## 1. Installer Cursor

**Télécharger:** [cursor.com](https://cursor.com)

| OS                | Instructions                                                                   |
| ----------------- | ------------------------------------------------------------------------------ |
| **Windows** | Télécharger `.exe`, lancer l'installateur                                  |
| **macOS**   | Télécharger `.dmg`, ouvrir, glisser dans Applications (version ARM64 pour puces M) |
| **Linux**   | Télécharger l'AppImage, rendre exécutable (`chmod +x`), lancer            |

**Au premier lancement:**

1. Créer un compte ou se connecter (requis pour accéder aux modèles IA)
2. Choisir un thème (modifiable plus tard)
3. Importer des réglages VS Code existants (optionnel)

---

## 2. Configurer la confidentialité

1. Ouvrir **Settings** (icône d'engrenage en haut à droite)
2. Aller dans **General** → section **Privacy**
3. Sélectionner **Privacy Mode**

Ce mode garantit que vos données ne sont pas utilisées pour entraîner les modèles. C'est le standard pour un usage professionnel.

---

## 3. Installer l'extension Office Viewer

1. Ouvrir le panneau Extensions (`Cmd/Ctrl + Shift + X`)
2. Chercher «Office Viewer»
3. Cliquer sur Installer

Cette extension permet de visualiser les fichiers Word, Excel et PDF directement dans Cursor.

---

**À ce stade, vous pouvez travailler avec l'IA sur tous vos fichiers texte** (Markdown, TXT, code). Pour que l'IA puisse aussi lire vos PDF, Word et Excel, passez à la partie 2.

---

# Partie 2: Lecture de documents

L'IA travaille nativement avec du texte. Les PDF, Word et Excel sont des formats binaires qu'elle ne peut pas lire directement. Deux solutions:

| Option                           | Principe                             | Quand l'utiliser                          |
| -------------------------------- | ------------------------------------ | ----------------------------------------- |
| **A. Conversion Markdown** | Convertir une fois, lire à volonté | Documents de référence, usage fréquent |
| **B. Serveur MCP**         | Extraction à la volée              | Lecture ponctuelle, pas de préparation   |

Choisissez l'une ou l'autre selon vos besoins. Les deux peuvent coexister.

---

## 4. Option A: Convertir en Markdown

**Docling** convertit PDF, Word, PowerPoint et Excel en Markdown propre.

### Installer Docling

```bash
# Via pip
pip install docling

# Ou via uv (plus rapide, isolé - voir étape 5a pour l'installer)
uv tool install docling
```

### Utiliser Docling

```bash
docling --to md --output "/chemin/sortie/" "/chemin/document.pdf"
```

Le fichier `.md` généré conserve la structure du document (titres, tableaux) et l'IA peut le lire directement.

### Automatiser avec une règle Cursor

Dans `Cursor Settings > General > Rules and Commands`, ajoutez:

```text
Example conversion using docling:
docling --to md --output "/Users/moi/Documents/" "/Users/moi/Documents/doc.docx"
```

Vous pourrez ensuite simplement dire «Convertis ce fichier [chemin vers le fichier]» et l'IA exécutera elle-même la commande pour convertir.

> **Astuce:** Faites un clic droit sur n'importe quel fichier dans l'explorateur à gauche et choisissez **"Copy Path"** (Copier le chemin) pour l'indiquer précisément à l'IA.

---

## 5. Option B: Configurer un serveur MCP

MCP (Model Context Protocol) permet de donner à l'IA de nouvelles capacités. Le serveur Document Loader lui permet de lire les fichiers binaires à la volée.

### 5a. Installer uv

```bash
# macOS/Linux
curl -LsSf https://astral.sh/uv/install.sh | sh

# Windows (PowerShell)
powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
```

Vérifier: `uvx --version` doit afficher un numéro de version.

### 5b. Configurer le serveur

1. Ouvrir `Cursor Settings > MCP`
2. Cliquer «Add MCP Server»
3. Ajouter cette configuration:

```json
{
  "mcpServers": {
    "awslabs.document-loader-mcp-server": {
      "command": "uvx",
      "args": ["awslabs.document-loader-mcp-server@latest"],
      "env": {
        "FASTMCP_LOG_LEVEL": "ERROR"
      }
    }
  }
}
```

> Sur macOS, si cela ne fonctionne pas, essayez le chemin complet: `/usr/local/bin/uvx` ou `~/.local/bin/uvx`

### 5c. Activer uniquement read_document

Le serveur propose deux outils. N'activez que `read_document`. L'outil `read_image` interfère avec la lecture native d'images des LLM.

### 5d. Tester

Demandez: «Lis ce PDF [chemin] et résume-le.» Si l'IA cite le contenu du document, c'est fonctionnel.

---

# Compléments

## Pourquoi un espace de travail IA local?

| ChatGPT                                         | Plateforme IA locale                                  |
| ----------------------------------------------- | ----------------------------------------------------- |
| Web → accès à vos fichiers via transfert     | Local → accès direct à vos fichiers                |
| Édition de fichier limitée                    | Édition directe et transparente («diffs»)          |
| Un seul fournisseur de modèle                  | Choix du modèle (GPT, Claude, Gemini...)             |
| Mémoire externe limitée                       | Mémoire externe = simple structure de fichiers       |
| Mémoire procédurale limitée (custom GPTs...) | Mémoire procédurale = simple fichier d'instructions |
| Fonctionnement agentique de base                | Fonctionnement agentique puissant, configurable       |
| Intégrations limitées                         | Intégrations illimitées (MCP, API, scripts, etc.)   |
| Open source impossible                          | Open source possible (Kilo Code, Void...)             |

Cursor et ses alternatives (GitHub Copilot, Kilo Code, Windsurf) encapsulent les modèles de langage dans une architecture agentique qui gère la mémoire de conversation, la lecture et l'écriture de fichiers, les recherches web et l'exécution de commandes terminal.

La différence essentielle: vos fichiers, vos instructions et votre contexte sont persistants et sous votre contrôle.

---

## Comprendre les formats de fichiers

| Format                         | Lisible par l'IA | Notes                      |
| ------------------------------ | ---------------- | -------------------------- |
| `.md`, `.txt`, code        | Oui, nativement  | Format idéal              |
| `.pdf`, `.docx`, `.xlsx` | Non, sans outil  | Requiert conversion ou MCP |

Les formats binaires contiennent de la mise en forme et des métadonnées que l'IA ne peut pas interpréter directement.

---

## Outils complémentaires

Cursor excelle pour le travail itératif sur fichiers. Certaines tâches requièrent des outils spécialisés:

| Besoin                    | Outils                                                 |
| ------------------------- | ------------------------------------------------------ |
| Recherche web approfondie | OpenAI Deep Research, Gemini Deep Research, Perplexity |
| Génération d'images     | Midjourney, DALL-E, Ideogram                           |
| Génération vidéo       | Google Veo, Runway, Kling                              |

---

## Vérifier votre installation

| Capacité                   | Test                                                  |
| --------------------------- | ----------------------------------------------------- |
| Voir vos fichiers           | L'explorateur affiche la structure du dossier         |
| Lire des fichiers texte     | Glisser un `.md` dans le chat, demander un résumé |
| Lire des PDF/Word           | Glisser le fichier, interroger l'IA sur le contenu    |
| L'IA écrit des fichiers    | «Crée un fichier test.md avec Hello»               |
| L'IA exécute des commandes | «Liste mes fichiers avec la commande ls dans un terminal»                         |
| Changer de modèle          | Cliquer sur le nom du modèle dans le chat            |

---

## Ressources

- [Documentation Cursor](https://docs.cursor.com)
- [Documentation Docling](https://docling-project.github.io/docling/)
- [Documentation Document Loader MCP](https://awslabs.github.io/mcp/servers/document-loader-mcp-server)
- [Guide AI Swiss: co-pensée humain-IA](https://a-i.swiss)

---

## Note: l'IA comme assistant d'installation

Si vous bloquez sur une étape technique, demandez à l'IA:

- «Comment installer uv sur mon Mac?»
- «J'ai cette erreur: [coller l'erreur]. Que se passe-t-il?»
- «Guide-moi pour ajouter ce JSON à la configuration MCP»

L'IA excelle dans ce type de tâches. Précisez votre niveau si besoin («Explique comme si je n'avais jamais utilisé un terminal») et elle s'adaptera.

### Raccourcis utiles pour le chat

- **Cmd/Ctrl + V**: Colle une URL pour que l'IA puisse la lire comme contexte (si elle a accès au web).
- **Cmd/Ctrl + Shift + V**: Colle le **contenu texte** de l'URL directement, utile pour éviter les erreurs de lecture ou si le site bloque les bots.
- **Clic droit sur fichier > Copy Path**: Pour donner le chemin exact d'un fichier à l'IA.

---

(c) 2026 AI Swiss. Tous droits réservés. Ce matériel de formation ne peut être reproduit ou distribué sans l'autorisation écrite explicite d'AI Swiss.
