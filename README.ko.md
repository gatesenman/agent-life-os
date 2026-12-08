# Agent Life OS

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · **한국어** · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

세계, 지갑, 1인칭 컴퓨터를 갖춘 AI 가상 인물 관측대

**최신 릴리스:** [v0.7.0](https://github.com/gatesenman/agent-life-os/releases/tag/v0.7.0) (미리 보기 릴리스)

**0.5.0** · AI 가상 인물 관측대: 지갑, 통신, 1인칭 컴퓨터, 비교할 수 있는 평행 우주가 있는 데스크톱 세계에서 살아갑니다.

*개요 / Overview*

*세계 / World*

*1인칭 데스크톱 / First-person desktop*

*지갑 / Wallet*

- 관측 개요, 세계, 삶, 문명 차원.
- 지갑과 신원, 그리고 세계선 간 비교.
- 1인칭 컴퓨터 데스크톱. 승인, 재생, VNC 보기를 포함합니다(`docs/screenshot-desktop-*.png`를 보세요).
- 안내와 새 에이전트 흐름. Electron + React + Three.js.

- Electron
- React + Vite + TypeScript
- Three.js / 3d-tiles-renderer

소스는 저장소 루트에 있습니다. 이 저장소에는 설치 프로그램이 포함되지 않습니다.

```bash
npm install
npm run dev
npm test
npm run build
```

- [개요](docs/screenshot-overview.png)
- [`设计文档.md`](设计文档.md)
- [`docs/reviews/04-产品经理深度优化.md`](docs/reviews/04-产品经理深度优化.md)
- [설계 문서](设计文档.md)

## 스크린샷

![개요](docs/screenshot-overview.png)

*개요*

![세계](docs/screenshot-world.png)

*세계*

![1인칭 데스크톱](docs/screenshot-desktop.png)

*1인칭 데스크톱*

![지갑](docs/screenshot-wallet.png)

*지갑*

## 기능

- 관찰 개요, 세계, 생활, 문명 차원.
- 지갑과 신원, 그리고 세계선 간 비교.
- 1인칭 컴퓨터 데스크톱. 승인, 재생, VNC 보기를 포함합니다(`docs/screenshot-desktop-*.png`를 보세요).
- 온보딩과 새 에이전트 흐름. Electron + React + Three.js.

## 요구 사항

- Electron
- React + Vite + TypeScript
- Three.js / 3d-tiles-renderer

## 설치

소스는 저장소 루트에 있습니다. 이 저장소에는 설치 프로그램이 포함되지 않습니다.

```bash
npm install
npm run dev
npm test
npm run build
```

## 기술 스택

- Electron
- React + Vite + TypeScript
- Three.js / 3d-tiles-renderer

## 기여

이슈와 풀 리퀘스트를 환영합니다. 자세한 내용은 [CONTRIBUTING.md](CONTRIBUTING.md)를 참고하세요. [SECURITY.md](SECURITY.md)가 있으면 그 안내에 따라 보안 문제를 비공개로 보고하고, 참여 시 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)를 지켜 주세요.

## 라이선스

이 저장소에는 LICENSE 파일이 없어 라이선스가 지정되지 않았습니다.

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

