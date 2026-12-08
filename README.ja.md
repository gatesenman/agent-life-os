# Agent Life OS

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · **日本語** · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

世界、ウォレット、一人称コンピュータを備えた、AI 仮想人物の観測デッキ

**最新リリース:** [v0.7.0](https://github.com/gatesenman/agent-life-os/releases/tag/v0.7.0) (プレリリース)

**0.5.0** · AI 仮想人物の観測デッキ：財布、通信、一人称コンピュータ、比較できる平行宇宙を備えたデスクトップ世界に住みます。

*概要 / Overview*

*世界 / World*

*一人称デスクトップ / First-person desktop*

*財布 / Wallet*

- 観測の概要、世界、生活、文明の次元。
- 財布と身元、および世界線をまたいだ比較。
- 一人称のコンピュータデスクトップ。承認、再生、VNC ビューを含みます（`docs/screenshot-desktop-*.png` を参照）。
- 案内と新しいエージェントの流れ。Electron + React + Three.js。

- Electron
- React + Vite + TypeScript
- Three.js / 3d-tiles-renderer

ソースはリポジトリのルートにあります。本リポジトリにインストーラーは含まれません。

```bash
npm install
npm run dev
npm test
npm run build
```

- [概要](docs/screenshot-overview.png)
- [`设计文档.md`](设计文档.md)
- [`docs/reviews/04-产品经理深度优化.md`](docs/reviews/04-产品经理深度优化.md)
- [設計文書](设计文档.md)

## スクリーンショット

![概要](docs/screenshot-overview.png)

*概要*

![ワールド](docs/screenshot-world.png)

*ワールド*

![一人称のデスクトップ](docs/screenshot-desktop.png)

*一人称のデスクトップ*

![ウォレット](docs/screenshot-wallet.png)

*ウォレット*

## 機能

- 観察の概要、世界、生活、文明の次元。
- ウォレットと身元に加え、世界線を横断した比較。
- 一人称のコンピュータデスクトップ。承認、再生、VNC ビューを含みます（`docs/screenshot-desktop-*.png` を参照）。
- オンボーディングと新規エージェントの流れ。Electron + React + Three.js。

## 動作環境

- Electron
- React + Vite + TypeScript
- Three.js / 3d-tiles-renderer

## インストール

ソースはリポジトリのルートにあります。本リポジトリにインストーラーは含まれません。

```bash
npm install
npm run dev
npm test
npm run build
```

## 技術スタック

- Electron
- React + Vite + TypeScript
- Three.js / 3d-tiles-renderer

## 貢献

Issue とプルリクエストを歓迎します。詳細は [CONTRIBUTING.md](CONTRIBUTING.md) を参照してください。 [SECURITY.md](SECURITY.md) がある場合は、その手順に従ってセキュリティ問題を非公開で報告し、参加時は [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) を守ってください。

## ライセンス

このリポジトリには LICENSE ファイルがなく、ライセンスは未指定です。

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

