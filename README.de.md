# Agent Life OS

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · **Deutsch** · [Português](README.pt.md) · [Русский](README.ru.md)

Beobachtungsdeck für KI-virtuelle Personen mit Welt, Geldbörse und einem Computer in der ersten Person

**Aktuelle Version:** [v0.7.0](https://github.com/gatesenman/agent-life-os/releases/tag/v0.7.0) (Vorabversion)

**0.5.0** · Ein Beobachtungsdeck für KI-virtuelle Personen: sie leben in einer Desktop-Welt mit Geldbörse, Kommunikation, einem Computer in der ersten Person und parallelen Universen, die Sie vergleichen können.

*Übersicht / Overview*

*Welt / World*

*Desktop in der ersten Person / First-person desktop*

*Geldbörse / Wallet*

- Beobachtungsübersicht, Welt, Leben und Zivilisationsdimensionen.
- Geldbörse und Identität, plus Vergleich über Weltlinien hinweg.
- Ein Computer-Desktop in der ersten Person, einschließlich Freigabe-, Wiedergabe- und VNC-Ansichten (siehe `docs/screenshot-desktop-*.png`).
- Einführungs- und Neue-Agenten-Abläufe. Electron + React + Three.js.

- Electron
- React + Vite + TypeScript
- Three.js / 3d-tiles-renderer

Der Quellcode liegt im Wurzelverzeichnis des Repositories. Dieses Repository enthält keine Installer.

```bash
npm install
npm run dev
npm test
npm run build
```

- [Übersicht](docs/screenshot-overview.png)
- [`设计文档.md`](设计文档.md)
- [`docs/reviews/04-产品经理深度优化.md`](docs/reviews/04-产品经理深度优化.md)
- [Gestaltungsdokument](设计文档.md)

## Screenshots

![Übersicht](docs/screenshot-overview.png)

*Übersicht*

![Welt](docs/screenshot-world.png)

*Welt*

![Desktop in der ersten Person](docs/screenshot-desktop.png)

*Desktop in der ersten Person*

![Wallet](docs/screenshot-wallet.png)

*Wallet*

## Funktionen

- Beobachtungsübersicht, Welt-, Lebens- und Zivilisationsdimensionen.
- Geldbörse und Identität, plus Vergleich über Weltlinien hinweg.
- Ein Computer-Desktop in der ersten Person, einschließlich Freigabe-, Wiedergabe- und VNC-Ansichten (siehe `docs/screenshot-desktop-*.png`).
- Einführungs- und neue-Agenten-Abläufe. Electron + React + Three.js.

## Voraussetzungen

- Electron
- React + Vite + TypeScript
- Three.js / 3d-tiles-renderer

## Installation

Der Quellcode liegt im Wurzelverzeichnis des Repositories. Dieses Repository enthält keine Installer.

```bash
npm install
npm run dev
npm test
npm run build
```

## Technik

- Electron
- React + Vite + TypeScript
- Three.js / 3d-tiles-renderer

## Mitwirken

Issues und Pull Requests sind willkommen. Siehe [CONTRIBUTING.md](CONTRIBUTING.md). Falls [SECURITY.md](SECURITY.md) vorhanden ist, melden Sie Sicherheitsprobleme vertraulich gemäß dieser Datei, und halten Sie sich beim Mitwirken an [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Lizenz

Dieses Repository enthält keine LICENSE-Datei; die Lizenz ist daher nicht angegeben.

## 版本检查与更新

- **当前版本**：见本仓库 `package.json` / `VERSION` / 应用关于对话框中的版本号。
- **检查最新版**：打开 [GitHub Releases](https://github.com/gatesenman/agent-life-os/releases/latest)，或在桌面应用中使用 **帮助 → 检查更新…**（若提供）。
- **在线更新**：桌面安装版可从关于/帮助入口下载最新 Release 安装包并打开安装；库与 CLI 请使用对应包管理器或 `git pull` 后按文档重新安装。
- **命令行检查（可选）**：

```bash
curl -s https://api.github.com/repos/gatesenman/agent-life-os/releases/latest | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('tag_name'), d.get('html_url'))"
```

## 版权说明

Copyright © 2026 gaosichun540（ken · https://x.com/gaosichun540）

