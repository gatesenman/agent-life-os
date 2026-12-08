# Agent Life OS

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · **Português** · [Русский](README.ru.md)

Plataforma de observação para pessoas virtuais de IA, com mundo, carteira e um computador em primeira pessoa

**Última versão:** [v0.7.0](https://github.com/gatesenman/agent-life-os/releases/tag/v0.7.0) (pré-lançamento)

**0.5.0** · Uma plataforma de observação para pessoas virtuais de IA: vivem num mundo de ambiente de trabalho com carteira, comunicações, um computador em primeira pessoa e universos paralelos que pode comparar.

*Visão geral / Overview*

*Mundo / World*

*Ambiente de trabalho em primeira pessoa / First-person desktop*

*Carteira / Wallet*

- Visão geral de observação, mundo, vida e dimensões de civilização.
- Carteira e identidade, mais comparação entre linhas do mundo.
- Um ambiente de trabalho de computador em primeira pessoa, incluindo vistas de aprovação, repetição e VNC (ver `docs/screenshot-desktop-*.png`).
- Fluxos de integração e de agente novo. Electron + React + Three.js.

- Electron
- React + Vite + TypeScript
- Three.js / 3d-tiles-renderer

O código está na raiz do repositório. Este repositório não inclui instaladores.

```bash
npm install
npm run dev
npm test
npm run build
```

- [Visão geral](docs/screenshot-overview.png)
- [`设计文档.md`](设计文档.md)
- [`docs/reviews/04-产品经理深度优化.md`](docs/reviews/04-产品经理深度优化.md)
- [Documento de conceção](设计文档.md)

## Capturas de ecrã

![Visão geral](docs/screenshot-overview.png)

*Visão geral*

![Mundo](docs/screenshot-world.png)

*Mundo*

![Ambiente de trabalho na primeira pessoa](docs/screenshot-desktop.png)

*Ambiente de trabalho na primeira pessoa*

![Carteira](docs/screenshot-wallet.png)

*Carteira*

## Funcionalidades

- Resumo de observação, dimensões do mundo, da vida e da civilização.
- Carteira e identidade, mais comparação entre linhas mundiais.
- Um ambiente de trabalho de computador em primeira pessoa, incluindo vistas de aprovação, repetição e VNC (ver `docs/screenshot-desktop-*.png`).
- Fluxos de integração e de novos agentes. Electron + React + Three.js.

## Requisitos

- Electron
- React + Vite + TypeScript
- Three.js / 3d-tiles-renderer

## Instalação

O código está na raiz do repositório. Este repositório não inclui instaladores.

```bash
npm install
npm run dev
npm test
npm run build
```

## Stack tecnológica

- Electron
- React + Vite + TypeScript
- Three.js / 3d-tiles-renderer

## Contribuir

Issues e pull requests são bem-vindos. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Se existir [SECURITY.md](SECURITY.md), reporte problemas de segurança em privado conforme esse ficheiro, e siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) ao participar.

## Licença

Este repositório não inclui um ficheiro LICENSE, pelo que a licença não está especificada.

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

