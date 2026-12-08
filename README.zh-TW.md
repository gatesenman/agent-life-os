# 虛擬人生（Agent Life OS）

[English](README.md) · [简体中文](README.zh-CN.md) · **繁體中文** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

虛擬人生 Agent Life OS — AI 虛擬人觀察艙（世界、錢包與第一人稱電腦）

**最新發行版:** [v0.7.0](https://github.com/gatesenman/agent-life-os/releases/tag/v0.7.0) (預先發行)

**0.5.0** · AI 虛擬人觀察艙：讓虛擬人在桌面系統裏生活，擁有世界、錢包、郵箱/通信與第一人稱電腦，並可對照平行世界。

*總覽 / Overview*

*世界 / World*

*第一人稱桌面 / First-person desktop*

*錢包 / Wallet*

- 觀察艙總覽、世界、人生與文明維度。
- 錢包與身份；可對比不同世界線。
- 第一人稱電腦桌面，含審批、回放與 VNC 等能力（見 `docs/screenshot-desktop-*.png`）。
- 引導流程與新建智能體。Electron + React + Three.js。

- Electron
- React + Vite + TypeScript
- Three.js / 3d-tiles-renderer

源碼在倉庫根目錄。本倉庫不包含安裝包。

```bash
npm install
npm run dev
npm test
npm run build
```

- [概覽](docs/screenshot-overview.png)
- [`設計文檔.md`](设计文档.md)
- [`docs/reviews/04-產品經理深度優化.md`](docs/reviews/04-产品经理深度优化.md)
- [設計文檔](设计文档.md)

歡迎通過 Issue 和 Pull Request 參與，詳見 [CONTRIBUTING.md](CONTRIBUTING.md)。安全問題請按 [SECURITY.md](SECURITY.md) 私下報告。參與時請遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

`package.json` 聲明爲 MIT。根目錄現已提供 [LICENSE](LICENSE) 檔案（MIT）。

## 介面截圖

![總覽](docs/screenshot-overview.png)

*總覽*

![世界](docs/screenshot-world.png)

*世界*

![第一人稱桌面](docs/screenshot-desktop.png)

*第一人稱桌面*

![錢包](docs/screenshot-wallet.png)

*錢包*

## 功能特色

- 觀察艙總覽、世界、人生與文明維度。
- 錢包與身份；可對比不同世界線。
- 第一人稱電腦桌面，含審批、回放與 VNC 等能力（見 `docs/screenshot-desktop-*.png`）。
- 引導流程與新建智能體。Electron + React + Three.js。

## 執行環境

- Electron
- React + Vite + TypeScript
- Three.js / 3d-tiles-renderer

## 安裝

源碼在倉庫根目錄。本倉庫不包含安裝包。

```bash
npm install
npm run dev
npm test
npm run build
```

## 技術棧

- Electron
- React + Vite + TypeScript
- Three.js / 3d-tiles-renderer

## 貢獻

歡迎透過 Issue 和 Pull Request 參與，詳見 [CONTRIBUTING.md](CONTRIBUTING.md)。安全問題請按 [SECURITY.md](SECURITY.md) 私下回報。參與時請遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全性

請透過 [GitHub Security Advisories](https://github.com/gatesenman/agent-life-os/security/advisories/new) 私下回報安全漏洞，不要在公開 Issue 中回報。詳見 [SECURITY.md](SECURITY.md)。

## 授權條款

本專案使用 MIT 授權條款。詳見 [LICENSE](LICENSE) 檔案。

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

