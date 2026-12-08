# 虚拟人生（Agent Life OS）

[English](README.md) · **简体中文** · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

虚拟人生 Agent Life OS — AI 虚拟人观察舱（世界、钱包与第一人称电脑）

**最新发行版:** [v0.7.0](https://github.com/gatesenman/agent-life-os/releases/tag/v0.7.0) (预发布)

**0.5.0** · AI 虚拟人观察舱：让虚拟人在桌面系统里生活，拥有世界、钱包、邮箱/通信与第一人称电脑，并可对照平行世界。

*总览 / Overview*

*世界 / World*

*第一人称桌面 / First-person desktop*

*钱包 / Wallet*

- 观察舱总览、世界、人生与文明维度。
- 钱包与身份；可对比不同世界线。
- 第一人称电脑桌面，含审批、回放与 VNC 等能力（见 `docs/screenshot-desktop-*.png`）。
- 引导流程与新建智能体。Electron + React + Three.js。

- Electron
- React + Vite + TypeScript
- Three.js / 3d-tiles-renderer

源码在仓库根目录。本仓库不包含安装包。

```bash
npm install
npm run dev
npm test
npm run build
```

- [概览](docs/screenshot-overview.png)
- [`设计文档.md`](设计文档.md)
- [`docs/reviews/04-产品经理深度优化.md`](docs/reviews/04-产品经理深度优化.md)
- [设计文档](设计文档.md)

欢迎通过 Issue 和 Pull Request 参与，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。安全问题请按 [SECURITY.md](SECURITY.md) 私下报告。参与时请遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

`package.json` 声明为 MIT。根目录现已提供 [LICENSE](LICENSE) 文件（MIT）。

## 界面截图

![总览](docs/screenshot-overview.png)

*总览*

![世界](docs/screenshot-world.png)

*世界*

![第一人称桌面](docs/screenshot-desktop.png)

*第一人称桌面*

![钱包](docs/screenshot-wallet.png)

*钱包*

## 功能特性

- 观察舱总览、世界、人生与文明维度。
- 钱包与身份；可对比不同世界线。
- 第一人称电脑桌面，含审批、回放与 VNC 等能力（见 `docs/screenshot-desktop-*.png`）。
- 引导流程与新建智能体。Electron + React + Three.js。

## 运行环境

- Electron
- React + Vite + TypeScript
- Three.js / 3d-tiles-renderer

## 安装

源码在仓库根目录。本仓库不包含安装包。

```bash
npm install
npm run dev
npm test
npm run build
```

## 技术栈

- Electron
- React + Vite + TypeScript
- Three.js / 3d-tiles-renderer

## 贡献

欢迎通过 Issue 和 Pull Request 参与，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。安全问题请按 [SECURITY.md](SECURITY.md) 私下报告。参与时请遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全

请通过 [GitHub Security Advisories](https://github.com/gatesenman/agent-life-os/security/advisories/new) 私下报告安全漏洞，不要在公开 Issue 中报告。详见 [SECURITY.md](SECURITY.md)。

## 许可证

本项目使用 MIT 许可证。详见 [LICENSE](LICENSE) 文件。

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

