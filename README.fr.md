# Agent Life OS

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · **Français** · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Passerelle d'observation pour des personnes virtuelles d'IA, avec un monde, un portefeuille et un ordinateur à la première personne

**Dernière version:** [v0.7.0](https://github.com/gatesenman/agent-life-os/releases/tag/v0.7.0) (préversion)

**0.5.0** · Une passerelle d'observation pour des personnes virtuelles d'IA : elles vivent dans un monde de bureau avec un portefeuille, des communications, un ordinateur à la première personne et des univers parallèles que vous pouvez comparer.

*Aperçu / Overview*

*Monde / World*

*Bureau à la première personne / First-person desktop*

*Portefeuille / Wallet*

- Aperçu d'observation, monde, vie et dimensions de civilisation.
- Portefeuille et identité, plus une comparaison entre les lignes du monde.
- Un bureau d'ordinateur à la première personne, y compris les vues d'approbation, de relecture et VNC (voir `docs/screenshot-desktop-*.png`).
- Flux d'accueil et de nouvel agent. Electron + React + Three.js.

- Electron
- React + Vite + TypeScript
- Three.js / 3d-tiles-renderer

Les sources sont à la racine du dépôt. Ce dépôt ne contient pas d'installeurs.

```bash
npm install
npm run dev
npm test
npm run build
```

- [Aperçu](docs/screenshot-overview.png)
- [`设计文档.md`](设计文档.md)
- [`docs/reviews/04-产品经理深度优化.md`](docs/reviews/04-产品经理深度优化.md)
- [Document de conception](设计文档.md)

## Captures d'écran

![Aperçu](docs/screenshot-overview.png)

*Aperçu*

![Monde](docs/screenshot-world.png)

*Monde*

![Bureau à la première personne](docs/screenshot-desktop.png)

*Bureau à la première personne*

![Portefeuille](docs/screenshot-wallet.png)

*Portefeuille*

## Fonctionnalités

- Aperçu d'observation, dimensions du monde, de la vie et de la civilisation.
- Portefeuille et identité, plus la comparaison entre lignes d'univers.
- Un bureau d'ordinateur à la première personne, y compris les vues d'approbation, de relecture et VNC (voir `docs/screenshot-desktop-*.png`).
- Flux d'accueil et de nouveaux agents. Electron + React + Three.js.

## Prérequis

- Electron
- React + Vite + TypeScript
- Three.js / 3d-tiles-renderer

## Installation

Les sources sont à la racine du dépôt. Ce dépôt ne contient pas d'installeurs.

```bash
npm install
npm run dev
npm test
npm run build
```

## Pile technique

- Electron
- React + Vite + TypeScript
- Three.js / 3d-tiles-renderer

## Contribution

Les issues et les pull requests sont les bienvenues. Voir [CONTRIBUTING.md](CONTRIBUTING.md). Si [SECURITY.md](SECURITY.md) existe, signalez les problèmes de sécurité en privé selon ce document, et respectez [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) lorsque vous participez.

## Licence

Ce dépôt n'inclut pas de fichier LICENSE ; la licence n'est donc pas spécifiée.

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

