# Cursor Setup Guide

**Goal:** Set up an AI workspace capable of reading your documents (PDF, Word, Excel), writing files, and executing commands.

> **This guide uses Cursor as an example, but the concepts apply to all local AI workspaces** (GitHub Copilot, Kilo Code, Windsurf, Antigravity, etc.).

---

## Table of Contents

### Part 1: Basic Setup

1. [Install Cursor](#1-install-cursor)
2. [Configure Privacy](#2-configure-privacy)
3. [Install the Office Viewer Extension](#3-install-the-office-viewer-extension)

### Part 2: Document Reading

4. [Option A: Convert to Markdown (recommended)](#4-option-a-convert-to-markdown)
5. [Option B: Set Up an MCP Server](#5-option-b-set-up-an-mcp-server)

### Extras

- [Why a Local AI Workspace?](#why-a-local-ai-workspace)
- [Understanding File Formats](#understanding-file-formats)
- [Complementary Tools](#complementary-tools)
- [Verify Your Installation](#verify-your-installation)
- [Resources](#resources)

---

# Part 1: Basic Setup

These three steps are enough to start working.

## 1. Install Cursor

**Download:** [cursor.com](https://cursor.com)

| OS          | Instructions                                                                        |
| ----------- | ----------------------------------------------------------------------------------- |
| **Windows** | Download `.exe`, run the installer                                                  |
| **macOS**   | Download `.dmg`, open, drag to Applications (use ARM64 version for Apple Silicon)   |
| **Linux**   | Download the AppImage, make executable (`chmod +x`), run                            |

**On first launch:**

1. Create an account or sign in (required for AI model access)
2. Choose a theme (can be changed later)
3. Import existing VS Code settings (optional)

---

## 2. Configure Privacy

1. Open **Settings** (gear icon, top right)
2. Go to **General** > **Privacy** section
3. Select **Privacy Mode**

This mode ensures your data is not used to train models. This is the standard for professional use.

---

## 3. Install the Office Viewer Extension

1. Open the Extensions panel (`Cmd/Ctrl + Shift + X`)
2. Search for "Office Viewer"
3. Click Install

This extension lets you view Word, Excel, and PDF files directly in Cursor.

---

**At this point, you can work with AI on all your text files** (Markdown, TXT, code). For the AI to also read your PDFs, Word documents, and Excel files, continue to Part 2.

---

# Part 2: Document Reading

AI works natively with text. PDFs, Word, and Excel are binary formats it cannot read directly. Two solutions:

| Option                          | Approach                        | When to use                                  |
| ------------------------------- | ------------------------------- | -------------------------------------------- |
| **A. Markdown Conversion**      | Convert once, read at will      | Reference documents, frequent use            |
| **B. MCP Server**               | On-the-fly extraction           | Occasional reading, no preparation needed    |

Choose one or the other based on your needs. Both can coexist.

---

## 4. Option A: Convert to Markdown

**Docling** converts PDF, Word, PowerPoint, and Excel to clean Markdown.

### Install Docling

```bash
# Via pip
pip install docling

# Or via uv (faster, isolated - see step 5a to install)
uv tool install docling
```

### Use Docling

```bash
docling --to md --output "/path/to/output/" "/path/to/document.pdf"
```

The generated `.md` file preserves the document structure (headings, tables) and the AI can read it directly.

### Automate with a Cursor Rule

In `Cursor Settings > General > Rules and Commands`, add:

```text
Example conversion using docling:
docling --to md --output "/Users/me/Documents/" "/Users/me/Documents/doc.docx"
```

You can then simply say "Convert this file [file path]" and the AI will run the command itself.

> **Tip:** Right-click any file in the left explorer and choose **"Copy Path"** to give the AI its exact location.

---

## 5. Option B: Set Up an MCP Server

MCP (Model Context Protocol) lets you give the AI new capabilities. The Document Loader server allows it to read binary files on the fly.

### 5a. Install uv

```bash
# macOS/Linux
curl -LsSf https://astral.sh/uv/install.sh | sh

# Windows (PowerShell)
powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
```

Verify: `uvx --version` should display a version number.

### 5b. Configure the Server

1. Open `Cursor Settings > MCP`
2. Click "Add MCP Server"
3. Add this configuration:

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

> On macOS, if this doesn't work, try the full path: `/usr/local/bin/uvx` or `~/.local/bin/uvx`

### 5c. Enable Only read_document

The server offers two tools. Only enable `read_document`. The `read_image` tool interferes with the LLM's native image reading.

### 5d. Test

Ask: "Read this PDF [path] and summarize it." If the AI cites the document's content, it's working.

---

# Extras

## Why a Local AI Workspace?

| ChatGPT                                        | Local AI Platform                                    |
| ---------------------------------------------- | ---------------------------------------------------- |
| Web-based > access files via upload             | Local > direct access to your files                  |
| Limited file editing                            | Direct and transparent editing ("diffs")             |
| Single model provider                           | Choice of model (GPT, Claude, Gemini...)             |
| Limited external memory                         | External memory = simple file structure              |
| Limited procedural memory (custom GPTs...)      | Procedural memory = simple instruction file          |
| Basic agentic behavior                          | Powerful, configurable agentic behavior              |
| Limited integrations                            | Unlimited integrations (MCP, API, scripts, etc.)     |
| Open source impossible                          | Open source possible (Kilo Code, Void...)            |

Cursor and its alternatives (GitHub Copilot, Kilo Code, Windsurf) wrap language models in an agentic architecture that manages conversation memory, file reading and writing, web searches, and terminal command execution.

The key difference: your files, instructions, and context are persistent and under your control.

---

## Understanding File Formats

| Format                        | AI-readable      | Notes                          |
| ----------------------------- | ---------------- | ------------------------------ |
| `.md`, `.txt`, code           | Yes, natively    | Ideal format                   |
| `.pdf`, `.docx`, `.xlsx`      | No, without tools| Requires conversion or MCP     |

Binary formats contain formatting and metadata that the AI cannot interpret directly.

---

## Complementary Tools

Cursor excels at iterative file work. Some tasks require specialized tools:

| Need                         | Tools                                                  |
| ---------------------------- | ------------------------------------------------------ |
| Deep web research            | OpenAI Deep Research, Gemini Deep Research, Perplexity |
| Image generation             | Midjourney, DALL-E, Ideogram                           |
| Video generation             | Google Veo, Runway, Kling                              |

---

## Verify Your Installation

| Capability                    | Test                                                   |
| ----------------------------- | ------------------------------------------------------ |
| See your files                | Explorer shows the folder structure                    |
| Read text files               | Drag a `.md` into chat, ask for a summary              |
| Read PDFs/Word                | Drag the file, ask the AI about the content            |
| AI writes files               | "Create a file test.md with Hello"                     |
| AI executes commands          | "List my files with ls in a terminal"                  |
| Switch models                 | Click the model name in the chat                       |

---

## Resources

- [Cursor Documentation](https://docs.cursor.com)
- [Docling Documentation](https://docling-project.github.io/docling/)
- [Document Loader MCP Documentation](https://awslabs.github.io/mcp/servers/document-loader-mcp-server)
- [AI Swiss guide: human-AI co-thinking](https://a-i.swiss)

---

## Note: AI as Installation Assistant

If you get stuck on a technical step, ask the AI:

- "How do I install uv on my Mac?"
- "I'm getting this error: [paste error]. What's happening?"
- "Walk me through adding this JSON to the MCP configuration"

AI excels at this kind of task. Specify your level if needed ("Explain as if I've never used a terminal") and it will adapt.

### Useful Chat Shortcuts

- **Cmd/Ctrl + V**: Paste a URL for the AI to read as context (if it has web access).
- **Cmd/Ctrl + Shift + V**: Paste the **text content** of a URL directly, useful to avoid reading errors or if the site blocks bots.
- **Right-click file > Copy Path**: To give the AI the exact path of a file.

---

(c) 2026 AI Swiss. All rights reserved. This training material may not be reproduced or distributed without explicit written permission from AI Swiss.
