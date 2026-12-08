# Agent Life OS

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · **Русский**

Наблюдательная палуба для виртуальных лиц ИИ с миром, кошельком и компьютером от первого лица

**Последний выпуск:** [v0.7.0](https://github.com/gatesenman/agent-life-os/releases/tag/v0.7.0) (предварительный выпуск)

**0.5.0** · Наблюдательная палуба для виртуальных лиц ИИ: они живут в мире рабочего стола с кошельком, связью, компьютером от первого лица и параллельными вселенными, которые можно сравнивать.

*Обзор / Overview*

*Мир / World*

*Рабочий стол от первого лица / First-person desktop*

*Кошелёк / Wallet*

- Обзор наблюдения, мир, жизнь и измерения цивилизации.
- Кошелёк и личность, плюс сравнение по мировым линиям.
- Компьютерный рабочий стол от первого лица, включая виды утверждения, повтора и VNC (см. `docs/screenshot-desktop-*.png`).
- Потоки ввода и нового агента. Electron + React + Three.js.

- Electron
- React + Vite + TypeScript
- Three.js / 3d-tiles-renderer

Исходный код в корне репозитория. В этом репозитории установщиков нет.

```bash
npm install
npm run dev
npm test
npm run build
```

- [Обзор](docs/screenshot-overview.png)
- [`设计文档.md`](设计文档.md)
- [`docs/reviews/04-产品经理深度优化.md`](docs/reviews/04-产品经理深度优化.md)
- [Документ проектирования](设计文档.md)

## Снимки экрана

![Обзор](docs/screenshot-overview.png)

*Обзор*

![Мир](docs/screenshot-world.png)

*Мир*

![Рабочий стол от первого лица](docs/screenshot-desktop.png)

*Рабочий стол от первого лица*

![Кошелёк](docs/screenshot-wallet.png)

*Кошелёк*

## Возможности

- Обзор наблюдения, измерения мира, жизни и цивилизации.
- Кошелёк и идентичность, плюс сравнение между мировыми линиями.
- Компьютерный рабочий стол от первого лица, включая виды утверждения, повтора и VNC (см. `docs/screenshot-desktop-*.png`).
- Сценарии введения и новых агентов. Electron + React + Three.js.

## Требования

- Electron
- React + Vite + TypeScript
- Three.js / 3d-tiles-renderer

## Установка

Исходный код в корне репозитория. В этом репозитории установщиков нет.

```bash
npm install
npm run dev
npm test
npm run build
```

## Технологии

- Electron
- React + Vite + TypeScript
- Three.js / 3d-tiles-renderer

## Участие

Приветствуются обращения и запросы на слияние. См. [CONTRIBUTING.md](CONTRIBUTING.md). Если есть [SECURITY.md](SECURITY.md), сообщайте о проблемах безопасности конфиденциально по описанной там процедуре и соблюдайте [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Лицензия

В этом репозитории нет файла LICENSE, поэтому лицензия не указана.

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

