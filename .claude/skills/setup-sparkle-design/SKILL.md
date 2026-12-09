---
name: setup-sparkle-design
license: Apache-2.0
description: >
  未導入プロジェクト向けの sparkle-design 初期導入・セットアップを支援するスキル。
  npm インストール、sparkle-design-cli による初回 CSS 生成、sparkle.config.json の
  新規作成、AI ガード（Sparkle Design Guard）の導入、コンポーネント選択ガイドまでをカバー。
  導入済みプロジェクトでテーマ（primary / font / radius）を変えたい場合は
  `change-sparkle-config` スキルを使う（この setup スキルは初期導入専用）。
  「Sparkle Design を導入」「sparkle-design をインストール」「デザインシステムをセットアップ」
  「コンポーネントライブラリを追加」「どのコンポーネントを使えばいい」で発動。
  English: "install sparkle-design", "add sparkle design",
  "set up sparkle design", "which component should I use"
user-invocable: true
---

# Skill: setup-sparkle-design

プロジェクトに `sparkle-design` を npm パッケージとして導入し、コンポーネントを利用できる状態にするためのスキル。

> **社内版との違い**: 社内版 `@goodpatch/sparkle-design-internal` を導入する場合は `install-sparkle-design` スキルを使ってください。こちらは公開版 `sparkle-design` 用です。

---

<!-- ========== AI アシスタント向け指示（ユーザーにそのまま見せない） ========== -->

## AI アシスタントへの指示

### 実行方針

パッケージマネージャ（lockfile から）、`sparkle.config.json` の有無、Tailwind エントリ CSS（`globals.css` / `index.css` 等）の場所と内容を確かめ、足りないステップだけを案内する。エラーが出たら `references/troubleshooting.md` を見る。

### 参照ドキュメント

| ドキュメント | いつ参照するか |
|---|---|
| この SKILL.md | 導入・基本設定（常に利用可能） |
| `references/config-reference.md` | primary/radius の選択肢確認・複数テーマ運用の相談時 |
| `references/update-workflow.md` | アップデートが求められたとき |
| `references/component-catalog.md` | コンポーネント選択の相談時 |
| `references/component-selection.md` | コンポーネント置き換え・統一の依頼時 |
| `references/troubleshooting.md` | 導入エラー発生時 |

<!-- ========== ここからユーザーに案内するコンテンツ ========== -->

---

## バージョンの選び方

| プロジェクトの React | 使うバージョン | インストール |
|---|---|---|
| 19 | **2.x**（現行。現在は beta で、`latest` はまだ 1.x） | `npm install sparkle-design@beta`（CLI も `npx --yes sparkle-design-cli@beta`） |
| 18 | **1.x**（非推奨のメンテナンスライン） | `npm install sparkle-design@1` |

2.x は `ref` を通常の props として受け取る React 19 の方式のため、React 18 では `ref` や Radix の `asChild` 経由の組み合わせが正しく動かない（npm では peer 依存の衝突で止まる）。詳細は README の「バージョンと React・CLI の対応」を参照。

## Quick Start（1 コマンド）

```bash
npx --yes sparkle-design-cli setup --assistant claude
```

> 2.x（React 19）を beta で使う間は、この SKILL.md に出てくる `sparkle-design-cli` をすべて `sparkle-design-cli@beta` に読み替える（`setup` / `generate` / `check` とも）。タグなしは 1.x 向けの安定版 CLI を解決し、2.x と噛み合わないトークンを生成する。

このコマンド 1 つで以下が全て実行される:

1. **パッケージマネージャー検出** -- pnpm / yarn / bun / npm を lockfile から自動判定
2. **パッケージインストール** -- `sparkle-design` を dependencies、`tailwindcss` + `@tailwindcss/postcss` を devDependencies に追加（既に入っていればスキップ）
3. **初期ファイル生成** -- `sparkle.config.json` / `postcss.config.mjs` / Tailwind エントリ CSS（Next.js: `globals.css`、Vite: `index.css`）が無ければ作成（既存ファイルは保持）
4. **AI ガード設定** -- `CLAUDE.md` に Sparkle Design Guard ブロックと `lint:sparkle` スクリプトを追加（既存 `AGENTS.md` があれば併用書き込み）
5. **Stop hook 自動設定** -- `--assistant` に応じて `.claude/settings.json` / `.cursor/hooks.json` / `.codex/hooks.json` に `lint:sparkle --strict || exit 2` の Stop hook を投入。findings があれば応答終了をブロックする
6. **`generate` 実行** -- `sparkle-design.css` と `SparkleHead.tsx` を生成（Vite プロジェクトは `index.html` の `<head>` に font `<link>` の managed block も自動注入）

`--assistant` は `claude` / `cursor` / `codex` / `generic` から選択可能。部分的に実行したい場合は `--skip-install` / `--skip-scaffold` / `--skip-generate` を使う。CI では `--strict` を付けて silent failure を exit 1 に昇格できる。

#### 実行前後の確認

`setup` は既存の `package.json`・`CLAUDE.md`・`.claude/settings.json` などにも書き込むので、既存プロジェクトでは先に `--dry-run` で変更予定を見せる。実行後は `git status --short`（新規ファイル）と `git diff`（既存ファイルの変更）をユーザーに要約し、`lint:sparkle` が通ることを確かめて完了とする。

### 生成されるファイル

- `sparkle.config.json` -- デザインテーマ設定。初期値は CLI の版で異なる: 2.4.x（いまの `latest`）は blue / BIZ UDPGothic / BIZ UDGothic / md、2.5.0 以降は Figma の新デザインシステムに合わせた blue / Inter / Reddit Mono / lg。どちらも有効な値なので、ユーザーが新しい既定に揃えたいときだけ書き換えて `generate` し直す
- `postcss.config.mjs` -- PostCSS 設定（`@tailwindcss/postcss` プラグインを有効化）
- `src/app/globals.css` / `src/globals.css` / `src/index.css` -- Tailwind エントリ CSS（プロジェクト構成から自動判定。`@import "tailwindcss";` 不在時は canonical な import を自動 prepend）
- `src/app/sparkle-design.css` -- デザイントークン（プリミティブ `:root` + セマンティック `:root` + `@theme inline`）
- `src/app/SparkleHead.tsx` -- フォント読み込み用 React コンポーネント（Next.js 等のレイアウト用）
- `index.html`（Vite のみ） -- `<head>` 内に `<!-- sparkle-design-cli:fonts:start --> ... end -->` の managed block で font `<link>` を upsert
- `CLAUDE.md` / `AGENTS.md`（後者は既存があるときのみ） -- AI ガードブロック（`<!-- sparkle-design-cli:setup:start -->` で囲まれた部分）
- `.claude/settings.json` / `.cursor/hooks.json` / `.codex/hooks.json` -- assistant 別の Stop hook（`--assistant claude` / `cursor` / `codex` 時にそれぞれ生成）

### SparkleHead の配置

生成された `SparkleHead` をルートレイアウトの `<head>` 内に配置する:

```tsx
import { SparkleHead } from "./SparkleHead";

export default function RootLayout({ children }) {
  return (
    <html>
      <head>
        <SparkleHead />
      </head>
      <body>{children}</body>
    </html>
  );
}
```

> **TailwindCSS v4 との互換性**: CLI が Tailwind エントリ CSS に `@source` ディレクティブを自動挿入するため、TailwindCSS v4 でも `node_modules` 内のクラスが正しく検出されます。追加パッケージがある場合は `extend.source-packages` 配列に追加してください。

> Tailwind エントリ CSS がアプリのエントリで import されていることを確認する（Next.js: `src/app/layout.tsx` や `_app.tsx`、Vite: `src/main.tsx` 等）。

### 初期導入時にテーマを決める

初期導入の流れの中で `sparkle.config.json` を編集した場合は、再生成する（導入済みプロジェクトでテーマを変える場合は `change-sparkle-config` スキルを使う）。

```bash
npx --yes sparkle-design-cli generate
```

#### 拡張設定（extend）

フォントのウェイト個別指定やカスタム CSS トークンの読み込みが可能。

```json
{
  "primary": "blue",
  "font-pro": "Montserrat",
  "font-mono": "Roboto Mono",
  "radius": "md",
  "extend": {
    "fonts": {
      "pro": [
        { "family": "Montserrat", "weights": [500, 600, 700] },
        { "family": "Noto Sans JP", "weights": [400, 500, 600, 700] }
      ],
      "mono": [
        { "family": "Roboto Mono", "weights": [400, 700] }
      ]
    },
    "source-packages": [],
    "custom-css": "./src/app/custom-tokens.css"
  }
}
```

| フィールド | 説明 |
|---|---|
| `extend.fonts.pro` / `extend.fonts.mono` | フォントファミリーごとにウェイトを指定。`font-pro` / `font-mono` より優先 |
| `extend.source-packages` | `@source` で追加スキャンする npm パッケージ名の配列 |
| `extend.custom-css` | プロジェクト固有のカスタムトークン CSS ファイルパス |

`extend` にはファイルパスも指定可能（例: `"extend": "./sparkle.extend.json"`）。

### コンポーネントを使う

```tsx
import { Button, Card, Input } from "sparkle-design";

export function MyPage() {
  return (
    <Card>
      <Input placeholder="名前を入力" />
      <Button>送信</Button>
    </Card>
  );
}
```

どのコンポーネントを使うか迷ったら `references/component-catalog.md` を参照。

---

## sparkle.config.json リファレンス

`primary` / `radius` の選択肢一覧・必須および型検証の挙動・複数テーマ運用したい場合の案内は `references/config-reference.md` を参照。

設定ファイルは [Sparkle Design Theme Settings](https://www.figma.com/community/plugin/1443500367756891364) Figma プラグインからも書き出せる。

---

## 部分的な setup 実行

フルセットアップではなく特定のステップだけ実行したい場合:

```bash
# 既存プロジェクトに AI ガードだけ追加する（パッケージ導入・ファイル生成・generate をスキップ）
npx --yes sparkle-design-cli setup --assistant claude --skip-install --skip-scaffold --skip-generate

# パッケージは別途インストール済みで、scaffold と generate だけやりたい
npx --yes sparkle-design-cli setup --assistant claude --skip-install

# Cursor の rules ファイルだけ追加
npx --yes sparkle-design-cli setup --assistant cursor --skip-install --skip-scaffold --skip-generate
```

`--dry-run` で変更内容のプレビュー、`--target <path>` で lint 対象ディレクトリの明示指定が可能。

### アンチパターン検査

```bash
# テキスト出力
npx --yes sparkle-design-cli check src

# 厳格モード（違反があれば exit 1、CI 向け）
npx --yes sparkle-design-cli check src --strict

# JSON 出力（AI 連携向け、manualReviewReminders も含む）
npx --yes sparkle-design-cli check src --format json
```

検出ルールの一覧は、プロジェクトで使っている CLI（2.x なら `sparkle-design-cli@beta`、1.x ならタグなし）の `rules` コマンドで確認する。`rules` は 2.5.0 以降のコマンドなので、無い版では同じ CLI の `check --help` を見る。件数やルール名をここに書き写さない。`lint:sparkle` があるプロジェクトでは、個別ルールを毎回列挙するより先にコマンドを回す。

---

## トラブルシューティング

CSS が反映されない、CSS 再生成でデザインが崩れる、フォントウェイトが足りない、Next.js で `createContext is not a function`、TailwindCSS v4 でスタイルが当たらない、の原因と対処は `references/troubleshooting.md` にある。

<!-- ========== AI アシスタント向け補足（ユーザーにそのまま見せない） ========== -->

---

## AI アシスタント補足

### AI ガード（Sparkle Design Guard）の浸透

`setup` を使った場合は、CLI が `CLAUDE.md`（既存の `AGENTS.md` があれば併記）に Guard ブロックを自動で入れるので、手動の追記は不要。`setup` を使わずに導入した場合に限り、同じ規則で `CLAUDE.md`（既存の `AGENTS.md` があれば併記）へ最低限以下を追記する:

```markdown
## Sparkle Design Guard

- Sparkle Design を触った PR では `lint:sparkle` を実行する
- `lint:sparkle` が未設定なら `npx --yes sparkle-design-cli check src --strict` を script 化する。AI が直接確認する場合は `npx --yes sparkle-design-cli check src --format json` を優先する
- 機械検出できない使い分けは Sparkle Design の docs / JSDoc を参照する
```

個別ルールの説明を毎回複製するより、まず `lint:sparkle` を回す。Badge/Tag の意味的な使い分けや CardDescription の typography など、機械検出できないものだけ docs で補う。

