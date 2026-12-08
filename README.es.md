# Agent Life OS

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Español** · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Cubierta de observación para personas virtuales de IA, con mundo, monedero y un ordenador en primera persona

**Última versión:** [v0.7.0](https://github.com/gatesenman/agent-life-os/releases/tag/v0.7.0) (prelanzamiento)

**0.5.0** · Una cubierta de observación para personas virtuales de IA: viven en un mundo de escritorio con monedero, comunicaciones, un ordenador en primera persona y universos paralelos que puede comparar.

*Vista general / Overview*

*Mundo / World*

*Escritorio en primera persona / First-person desktop*

*Monedero / Wallet*

- Vista general de observación, mundo, vida y dimensiones de civilización.
- Monedero e identidad, más comparación entre líneas del mundo.
- Un escritorio de ordenador en primera persona, incluidas las vistas de aprobación, repetición y VNC (véase `docs/screenshot-desktop-*.png`).
- Flujos de incorporación y de agente nuevo. Electron + React + Three.js.

- Electron
- React + Vite + TypeScript
- Three.js / 3d-tiles-renderer

El código está en la raíz del repositorio. Este repositorio no incluye instaladores.

```bash
npm install
npm run dev
npm test
npm run build
```

- [Vista general](docs/screenshot-overview.png)
- [`设计文档.md`](设计文档.md)
- [`docs/reviews/04-产品经理深度优化.md`](docs/reviews/04-产品经理深度优化.md)
- [Documento de diseño](设计文档.md)

## Capturas de pantalla

![Resumen](docs/screenshot-overview.png)

*Resumen*

![Mundo](docs/screenshot-world.png)

*Mundo*

![Escritorio en primera persona](docs/screenshot-desktop.png)

*Escritorio en primera persona*

![Monedero](docs/screenshot-wallet.png)

*Monedero*

## Funciones

- Resumen de observación, dimensiones del mundo, la vida y la civilización.
- Cartera e identidad, más comparación entre líneas mundiales.
- Un escritorio de ordenador en primera persona, incluidas las vistas de aprobación, repetición y VNC (véase `docs/screenshot-desktop-*.png`).
- Flujos de incorporación y de agentes nuevos. Electron + React + Three.js.

## Requisitos

- Electron
- React + Vite + TypeScript
- Three.js / 3d-tiles-renderer

## Instalación

El código está en la raíz del repositorio. Este repositorio no incluye instaladores.

```bash
npm install
npm run dev
npm test
npm run build
```

## Stack tecnológico

- Electron
- React + Vite + TypeScript
- Three.js / 3d-tiles-renderer

## Contribuir

Se aceptan incidencias y solicitudes de incorporación. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Si existe [SECURITY.md](SECURITY.md), informe los problemas de seguridad en privado según ese documento, y siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) al participar.

## Licencia

Este repositorio no incluye un archivo LICENSE, por lo que la licencia no está especificada.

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

