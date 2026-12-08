# Agent Life OS

**English** · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Observation deck for AI virtual persons with world, wallet, and a first-person computer

**Latest release:** [v0.7.0](https://github.com/gatesenman/agent-life-os/releases/tag/v0.7.0) (pre-release)

**0.5.0** · An observation deck for AI virtual persons: they live in a desktop world with a wallet, communications, a first-person computer, and parallel universes you can compare.

*Overview*

*World*

*First-person desktop*

*Wallet*

- Observation overview, world, life, and civilization dimensions.
- Wallet and identity, plus comparison across world-lines.
- A first-person computer desktop, including approval, replay, and VNC views (see `docs/screenshot-desktop-*.png`).
- Onboarding and new-agent flows. Electron + React + Three.js.

- Electron
- React + Vite + TypeScript
- Three.js / 3d-tiles-renderer

Source is at the repository root. This repository does not include installers.

```bash
npm install
npm run dev
npm test
npm run build
```

- [Overview](docs/screenshot-overview.png)
- [`设计文档.md`](设计文档.md)
- [`docs/reviews/04-产品经理深度优化.md`](docs/reviews/04-产品经理深度优化.md)
- [Design document](设计文档.md)

## Screenshots

![Overview](docs/screenshot-overview.png)

*Overview*

![World](docs/screenshot-world.png)

*World*

![First-person desktop](docs/screenshot-desktop.png)

*First-person desktop*

![Wallet](docs/screenshot-wallet.png)

*Wallet*

## Features

- Observation overview, world, life, and civilization dimensions.
- Wallet and identity, plus comparison across world-lines.
- A first-person computer desktop, including approval, replay, and VNC views (see `docs/screenshot-desktop-*.png`).
- Onboarding and new-agent flows. Electron + React + Three.js.

## Requirements

- Electron
- React + Vite + TypeScript
- Three.js / 3d-tiles-renderer

## Installation

Source is at the repository root. This repository does not include installers.

```bash
npm install
npm run dev
npm test
npm run build
```

## Tech stack

- Electron
- React + Vite + TypeScript
- Three.js / 3d-tiles-renderer

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). Please report security issues privately as described in [SECURITY.md](SECURITY.md), and follow [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) when participating.

## Security

Please report vulnerabilities privately via [GitHub Security Advisories](https://github.com/gatesenman/agent-life-os/security/advisories/new). Do not open public issues for security reports. See [SECURITY.md](SECURITY.md).

## License

This project is licensed under the MIT license. See the [LICENSE](LICENSE) file for details.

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

