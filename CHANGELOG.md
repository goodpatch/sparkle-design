# 変更履歴

本プロジェクトの主な変更点を記録します。
このファイルは [Keep a Changelog](https://keepachangelog.com/ja/1.1.0/) に基づいて作成されています。

## [Unreleased]

## [2.0.0-beta.12] - 2026-12-24

### Changed

- gray/50 を `#f3f5f6` から `#f6f8f8`、gray/500 を `#8796a7` から `#8090a2` にしました（primary が `blue` のとき）。placeholder・薄いアイコン・入力欄の枠が少し濃くなり、薄い背景が少し明るくなります。利用側は `sparkle-design-cli@beta generate` で再生成してください（#457）

## [2.0.0-beta.11] - 2026-12-24

### Changed

- 太字を 700 から 600、`character-*` の字間を 5% から 2.5% にし、このリポジトリの既定のフォントを Inter だけから Inter + Noto Sans JP（英数字は Inter、日本語は Noto Sans JP）にしました。sparkle-design-cli 2.5.0-beta.16 で作り直した `sparkle-design.css` と `SparkleHead.tsx` に入っています。利用側は `sparkle-design-cli@beta generate` で再生成してください。フォントを変えるには `sparkle.config.json` の `font-pro` を `["Inter", "Noto Sans JP"]` にします（#455）

### Fixed

- Card: 無効の ClickableCard で、タイトルだけでなく本文も薄くしました（#453）
- Breadcrumb: リンク・現在のページ・区切りの文字を 14px（`character-2-regular-pro`）にそろえました（#454）

### Security

- 開発・CI・リリースに使う Node.js を 26.15.1 に上げました（2026-12-17 告知の JSON.parse の脆弱性 CVE-2026-143945、critical。Node 26 のみ）

### Dependencies

- 開発用の依存の脆弱性を直しました（vite 6.4.6、probe-image-size 7.5.0、hono 4.13.28 ほか。#438・#449・#451・#452）

## [2.0.0-beta.10] - 2026-12-14

### Changed

- Icon の太さを 500 から 400 にしました。Figma の Icon（Material Symbols Rounded の `wght` 400、テキストスタイル `icon/N/fill:0` / `fill:1`）に合わせています。Icon に付けるクラスを `font-medium` から `font-normal` にし、親要素（Button の太字のラベルなど）の太さを継承しないよう明示するのはこれまでどおりです。あわせて `sparkle-design.css` のトークン（`--font-weight-icon` / `-fill-0` / `-fill-1`）と `SparkleHead.tsx` の Google Fonts の URL も 400 になります。利用側は `sparkle-design-cli@beta`（2.5.0-beta.15 以降）の `generate` で再生成してください（CLI 側は goodpatch/sparkle-design-cli#134） (#396)
- 読ませる文字の作例とガイドで、`text-text-neutral-low`（白に対して約 3.0:1）をやめて `text-text-neutral-middle` にしました。Card の JSDoc・Storybook・Code Connect の説明文、`add-sparkle-component` / `setup-sparkle-design` のスキル（`text-muted-foreground` の移行先も middle に）、`docs/migration-2.0.md` が対象です。`text-text-neutral-low` は placeholder・アイコン・装飾だけに使います。コンポーネント本体は変わりません (#398)
- 開発とリリースに使う Node.js を 26.15.0 に上げました (#423)

## [2.0.0-beta.9] - 2026-12-10

### Security

- `glob` を `dependencies` から `devDependencies` に移し、^14.0.6 に上げました。`glob` はレジストリをまとめるビルド用のスクリプトでだけ使っています。利用側のプロジェクトの実行時の依存に、glob 11 と minimatch 10（GHSA-c6wh-w8c3-cv3g・GHSA-3g3m-2fjr-6pw4・GHSA-c859-jr93-m5j4・GHSA-g3hv-75wg-m249）を持ち込まなくなります。あわせて開発用の依存の `cross-spawn` を overrides で 7.1.2 にしました (#416)
- `pnpm.overrides` の `tar` を ^7.5.24 に上げました（GHSA-ph3c-p786-j4rp）。devDependencies 経由なので、パッケージの利用者には影響しません (#419)
- 開発とリリースに使う Node.js を 22.24.0 に上げました（2026-12-09 のセキュリティリリース） (#418)

### Changed

- 公開しているエージェント用のスキル（`.claude/skills`）から、重複・強調語・二重の確認を削りました。境界のルールは残し、理由を添えています (#415, #417)

## [2.0.0-beta.8] - 2026-12-07

### Fixed

- `TooltipTrigger` など `asChild` のトリガーで `Switch` や `TabsTrigger` を包むと、オンのスイッチ・選択中のタブの見た目が消えていたのを直しました。Radix の Slot が渡すトリガーの `data-state`（`closed` など）で、部品自身の `data-state`（`checked` / `active`）が上書きされていたためです。外から来た `data-state` は捨てます（#413）
- `RadioItem` と `Checkbox` で `id` を省くと、`label` がコントロールに関連付かず、ラベルの文字を押しても選択できず、読み上げにもラベルが入らなかったのを直しました。`id` を省いたときは `React.useId()` で作った id を使います。`id` を渡したときはこれまでどおりその id を使います（#412）

### Security

- 依存の `zod` を `^4.6.6` に上げました（GHSA-mrhx-c7xc-m3w5）。開発用の `next` を 15.5.29 に上げ、overrides で `fast-uri` / `hono` / `@hono/node-server` / `qs` / `body-parser` を修正版にそろえました（#408）

## [2.0.0-beta.7] - 2026-11-18

### Changed

- Dialog と Overlay のアニメーションを、モーショントークン（`--motion-*`）で動かすようにしました。`sparkle.config.json` の `motion-weight` で選んだ重さに合わせて動きます。Dialog のパネルは下から出て、中身はパネルより少し遅れてフェードインします。Overlay は閉じるとき、パネルより少し遅れて消えます。sparkle-design-cli の `motion-weight` 対応版で生成した CSS が必要です
- Modal のアニメーションも、Dialog と同じくモーショントークンで動かすようにしました。パネルは下から出て、中身（Header・Body・Footer）はパネルより少し遅れてフェードインします
- Tooltip のアニメーションをモーショントークン（Small）で動かすようにしました。表示する側に応じてアンカーの側から出て、文字は箱より少し遅れてフェードインします。文字は `data-slot="tooltip-text"` の要素で包むようになりました
- Select のアニメーションをモーショントークンで動かすようにしました。リストはトリガーの側から出て、閉じるときは退場のアニメーションを再生してから閉じます。トリガーの矢印は開閉に合わせて 180° 回ります。項目を選ぶと、その項目が点滅（160ms）してから閉じます。点滅と退場は見た目だけで、`onValueChange` と `onOpenChange` は操作した時点で呼ばれます。`open` を制御している場合も、`false` にすると退場を再生してから閉じます
- Switch のつまみの移動とトラックの色の変化を、モーショントークン（Small）で同じタイミングで動かすようにしました。ホバーの色はトラックに重ねた層（`::after`）で表し、ホバーの出入りではすぐ切り替わります
- Tabs の選択中の見た目（solid の塗り・line の下線・ghost の背景と枠）を、タブとは別のインジケーター（`data-slot="tabs-indicator"`）で表すようにしました。選択が変わると、インジケーターが状態変化のスプリング（`--motion-settle-*`）で次のタブへ移動します。トリガーのホバー・フォーカス・無効時の色は、これまでどおりトリガー自身が持ち、すぐ切り替わります。インジケーターは位置を測ってから表示するので、測れるまで（SSR で JS が動くまでなど）は、これまでどおりトリガーが選択中の見た目を持ちます
- InlineMessage を、後から表示されたときに上から出るようにしました（モーショントークン）。ページを開いた時点で（SSR で）描かれていたものは動きません。閉じるときの退場のアニメーションは無く、`onClose` は閉じるボタンを押した時点で呼ばれます
- Toast の出現・退場と、複数あるときの重なりのずれを、sonner 標準のアニメーションからモーショントークンに置き換えました。トーストは画面の上端の外（要素の高さの 140%）から入り、退場でそこへ戻ります。sonner は閉じてから 200ms で要素を外すため、退場の時間は 200ms までに抑えます（super-heavy の 240ms は 200ms になります）。`Toaster` は sonner の `Toaster` をそのまま再エクスポートするのをやめ、モーションのクラスを `toastOptions.className` に加える薄いラッパーにしました（props は同じです）
- `TabsList` の `scrollable` で、隠れたタブがある側の端をフェード（2rem）させるようにしました。スクロールバーを隠しているので、続きがあることを示すためです。見えていないタブを選ぶと、端のフェードに掛からない位置までリストだけをスクロールします（ページは動きません。`prefers-reduced-motion: reduce` では一瞬で動きます）。リストには `data-fade-left` / `data-fade-right` が付きます（RTL でも物理方向の左右）。最初の選択がはみ出しているときも、表示した時点でそのタブが見える位置まで動かします
- ホバーやフォーカスで色が変わるときのトランジション（`transition-colors`）をなくし、色がすぐ切り替わるようにしました。対象は Badge・Button・Card・Checkbox・IconButton・Input・Link・Radio・Select（トリガー）・Slider・Tabs です。Checkbox と Radio の選択時の色も、同じくすぐ切り替わります。状態の変化に伴う色（Switch のトラックなど）は、各コンポーネントのモーション対応で `--motion-color-*` に置き換えます

### Fixed

- Windows のハイコントラストなど強制カラーモード（`forced-colors: active`）で、Switch のつまみが見えず、オン・オフがわからなくなっていたのを直しました。トラックとつまみを背景色で描いていたため、地の色に置き換えられていました。このモードではシステムカラーで描きます（オフは枠と CanvasText のつまみ、オンは Highlight の塗りと HighlightText のつまみ、無効は GrayText）。通常の表示は変わりません
- 強制カラーモードで、Select のリストのうちキーボードで移動中の項目がわからなくなっていたのを直しました。ネイティブの選択肢と同じく Highlight / HighlightText で示します。通常の表示は変わりません
- 強制カラーモードで、Select のトリガーにキーボードでフォーカスしても見えなかったのを直しました（フォーカスリングは box-shadow で、このモードでは消されます）。フォーカス時の `outline-none` を `outline-hidden` にして、このモードでは outline を出します
- Windows のハイコントラストなど強制カラーモード（`forced-colors: active`）で、Tabs の選択中のインジケーター（solid の塗り・line の下線）が見えなくなっていたのを直しました。背景色で描いていたため、地の色に置き換えられていました。このモードでは border で印を描きます（solid は下に 3px、line はリストの下線と見分けられるよう 4px）。通常の表示は変わりません
- Tooltip の拡大の支点がアンカー側にならず、中央から拡大していた不具合を直しました。`origin-[--radix-…]` は Tailwind v4 では有効な CSS にならないため、`origin-(--radix-tooltip-content-transform-origin)` に書き換えました
- Windows のハイコントラストなど強制カラーモード（`forced-colors: active`）で、`Radio` の選択中の点と `Slider` の塗りの範囲・トラックが見えなくなっていたのを直しました。背景色で描いていたため、ブラウザに地の色へ置き換えられていました。点と塗りはシステムカラー（`Highlight`、無効時は `GrayText`）で塗り、トラックには寸法を変えないアウトラインを付けます。通常の表示は変わりません
- 強制カラーモードで、`Button` にキーボードでフォーカスしても見えなかったのを直しました。フォーカスリングは box-shadow で、このモードでは消されます。フォーカス時だけ `outline-hidden` にして、このモードでは outline を出します
- 強制カラーモードで、solid の `Button` / `IconButton` / `Tag` が ghost / subtle と見分けられなくなっていたのを直しました。このモードだけ 1px の枠を描きます
- 強制カラーモードで、チェック中・中間状態の `Checkbox` の箱が消えていたのを直しました。枠を消して背景色で塗っていたためです。このモードでは枠を残し、アイコンの文字の裏に敷かれる地の色の板で枠が隠れないよう、アイコンは CanvasText（無効は GrayText）で描きます
- 強制カラーモードで、`Skeleton` が見えなくなっていたのを直しました。GrayText で塗ります

## [2.0.0-beta.6] - 2026-11-09

### Changed

- `Input` のフォーカスリングを Figma の書き方に揃えました。`ring-offset-2` で白く塗っていた隙間を透明にし、要素の外側 4px に線 2px（`border/ring`）・角丸 `border-radius/lg` で描きます。角丸は要素の角丸に追従しません。`Input` を使う `InputPassword` も同じ見た目になります (#397)
- このリポジトリの既定テーマ（Storybook と setup スキルの初期値）を Figma の新デザインシステムに合わせ、Inter / Reddit Mono / 角丸 lg にしました。パッケージには含まれないため、利用者のテーマは変わりません (#390)
- `Toast` の JSDoc に、sonner を直接使わず Sparkle の `Toast` を使う旨を追記しました (#391)

### Fixed

- `Checkbox` のチェック記号の色を、面のトークン（`text-surface-base-0`）から図形のトークン（`text-object-inverse`）に変えました。どちらも白なので見た目は変わりません。sparkle-design-cli の `semantic-color-usage-mismatch` に検出されていたものです (#379)

## [2.0.0-beta.5] - 2026-10-29

### Fixed

- CardHeader の幅が足りないとき、日本語の CardTitle が 1 文字幅まで縮んで縦書きになる不具合を直しました。CardHeader と CardTitle を `flex-wrap` にし、入りきらないときは CardControl（と CardTitle 内の CardDescription）が次の行に折り返します。折り返した CardControl は右端に寄せます（`ml-auto`） (#371)

### Security

- 開発用の Storybook（`storybook` / `@storybook/*`）を 10.3.5 から 10.6.3 に上げました（2026-10-21〜22 に出た、10.6.2 未満の開発サーバーに対する advisory への追従）。devDependencies なので、パッケージの利用者には影響しません
- 開発用の `react` / `react-dom` を lockfile 上で 19.2.8 から 19.2.9 に上げました（2026-10-14 のセキュリティリリース）。`package.json` の範囲指定（`^19`）は変えていないため、パッケージの利用者には影響しません (#364)
- 開発用の `vite` を 6.4.3 から 6.4.5 に、`vitest` / `@vitest/*` を 4.1.11 から 4.1.12 に上げました（Dependabot の vite 更新と、2026-10-21 の Vitest の advisory への追従）。いずれも devDependencies なので、パッケージの利用者には影響しません

## [2.0.0-beta.4] - 2026-10-22

### Changed

- Button の `size="sm"` の文字を 12px（`character-1-bold-pro`）から 14px（`character-2-bold-pro`）にしました。同じ高さの Input / Select（sm）と文字サイズを揃えるための Figma の最終調整です (#360)

### Fixed

- Modal の `size` ごとの最大幅を Figma とガイドラインに合わせました（md 480px → 512px、lg 640px → 672px、xl 960px → 1024px。sm の 320px は変わりません） (#358)

### Security

- 開発用の `next` を 15.5.28 に上げました（2026-10-14 のセキュリティリリース）。`next` は devDependencies なので、パッケージの利用者には影響しません (#355)
- devDependencies 配下の推移的依存（`undici` / `tar` / `ip-address` / `proxy-addr` / `image-size` / `@hono/node-server`）を、`pnpm.overrides` で patched version に引き上げました。既存の overrides は保ったままです (#357)

## [2.0.0-beta.3] - 2026-10-13

### Security

- `shadcn` を `dependencies` から `devDependencies` に移しました。`shadcn` はレジストリのビルドにだけ使う CLI です。利用側のプロジェクトに `@modelcontextprotocol/sdk` → `express` → `proxy-addr` などの依存（critical の脆弱性を含む）を持ち込まなくなります (#347)
- 開発用の `next` を 15.5.27 に上げ、lockfile 上の `brace-expansion` / `js-yaml` / `qs` / `hono` などを patched version に更新しました。`pnpm.overrides` は保ったままです (#348)

### Changed

- Dependabot と、週次で本番依存を監査するワークフローを追加しました (#344)

## [2.0.0-beta.2] - 2026-10-02

### Fixed

- Tag の省略表示で `g` / `p` / `y` などのディセンダーが欠ける問題を修正しました。文字のクリップ領域に余白を設け、サイズと省略表示を維持します。

## [2.0.0-beta.1] - 2026-10-02

Figma の56ページ・374件の「スタイル更新」注釈を再監査した beta。Gray の色値確認は保留し、既存値を維持しています。

### Changed

- 1.x を React 18 向けの**非推奨（deprecated）メンテナンスライン**とし、`v1` ブランチで続けます。入れるのは不具合・セキュリティの修正と、最新の CLI と噛み合わせるためのトークン・スタイルの追従だけで、新機能と React 19 前提の変更は 2.x にだけ入ります。README に React・CLI との対応表と移行の案内を追加しました
- `Publish to npm` workflow が `v<N>` ブランチ（旧メジャーのメンテナンスライン）からの stage に対応しました。npm の `latest` がより新しいメジャーのときは `latest-<N>` に載せ、`latest` を巻き戻しません。GitHub Release も npm の `latest` でない版には「Latest」を付けません

- Button・入力・Checkbox・Radio・Tabs・Link の文字サイズ、余白、フォーカス表示を注釈に合わせました。
- Dialog／Modal は共通 Overlay を合成し、背景を `surface/overlay`（black 30%）へ統一しました。Radix の開閉制御を維持します。
- Tag のステータスドットとカプセル形状、Badge の5段階サイズ、Slider・Toast のスタイルを更新しました。

### Breaking Changes

- Icon／Spinner は22pxの `size=6` を追加。従来の `size=6..12` は実寸維持のため `7..13` へ移行してください。CSS は CLI 2.5.0-beta.6 相当のテンプレートが必要です。
- Badge の従来の8px `xs` は `2xs` へ変更し、新 `xs` は14pxです。
- Textarea のサイズは `md`／`lg`。従来の `sm` は `md` へ移行してください。

### Known limitations

- Gray の値、Information List のホバーはデザイナー確認待ちです。Textarea Counter とカスタム Resize handle は未実装です。詳細は `docs/style-migration-247.md` を参照してください。

## [2.0.0-beta.0] - 2026-10-01

Figma（`7alBZXZf65YgcII41TWT0r`）のスタイル刷新を反映する **beta リリース**です（トラッキング: goodpatch/sparkle-design-internal#247）。`npm install sparkle-design@beta` で導入できます。`latest` は 1.0.7 のままです。

### ⚠️ Breaking Changes

- **React 19 が必須になりました**。全コンポーネントを `React.forwardRef` から ref-as-prop に移行し、`react` / `react-dom` を `dependencies` から `peerDependencies`（`^19`）に移しました。React 18 では `ref` が渡らなくなります (#274)
- **見た目が変わります**。Figma の新セマンティックトークンに合わせて全コンポーネントの配色・影・一部の角丸を置き換えました。主な変化は次のとおりです
  - 状態ごとの色が 1 段濃くなりました（Figma 側で enabled = 600 / hover = 700 / active = 800 に整理されたため）
  - プリミティブ配色 80 値（8 色相 × 10 段）と黒白アルファの一部、シャドウ（`2xs`〜`lg`）を Figma に合わせて再定義しました。未移行のクラスを使っている箇所も色・影が変わります (#299)
  - Card の角丸が `rounded-container`（md プロファイルで 2px → 8px）、Dialog の角丸が `rounded-modal`（8px → 12px）になりました (#330)
  - Button / Icon Button の solid から 1px 枠線を削除し、solid・outline の影を `shadow-base`（影なし）にしました (#303)
  - Tabs の solid のリスト下線が primary からグレー（`border/neutral/low`）になりました (#328)
  - Slider の塗りが `object/info`（青固定）になり、primary に追従しなくなりました。Tag の `status="info"` も同様です (#302, #329)
  - Badge の normal が info から primary 追従（`surface/primary/high/enabled`）になりました (#329)

### Added

- 新セマンティックトークン（`surface/*` `border/*` `object/*` `text/*`）と `--radius-container` を生成 CSS に追加しました。CSS 変数名は Figma のパスをそのまま写しています（例: `surface/primary/high/enabled` → `--color-surface-primary-high-enabled`）。#299 で 100 件、このリリースの再生成で `border/inverse` を加えて計 101 件です (#299)
- `exports` に `./package.json` を追加しました (#308)
- Card のサブコンポーネントに `as` prop と公開型 `CardPartProps` を追加しました（ClickableCard の中では `span` で描画するため）(#320)

### Changed

- 全コンポーネントを新セマンティックトークンへ移行しました。旧トークン（`bg-primary-500` 等）は beta 期間中は併存し、beta 終了時に削除予定です。移行には `npx --yes sparkle-design-cli@beta migrate` が使えます
  - Divider / Link / Inline Message / Form (#301)
  - Input / Textarea / Tag (#302)
  - Button / Icon Button (#303)
  - Checkbox / Radio / Switch (#327)
  - Tabs (#328)
  - Select / Slider / Badge / Breadcrumb (#329)
  - Card / Dialog / Toast / Tooltip (#330)
  - 状態に依存しない旧トークンの一括置換 (#300)
- `sparkle-design.css` を `sparkle-design-cli@2.5.0-beta.4` で再生成しました（`border/warning` が yellow-400 に、`border/inverse` を新設）
- `build:css` を `sparkle-design-cli@beta` で生成するようにしました（beta 期間中のみ）(#299)
- `Publish to npm` workflow が version から dist-tag を決めるようになりました（`-beta.N` → `beta`、`-rc.N` → `next`）(#331)
- npm への公開を trusted publishing（OIDC）による staged publishing に切り替えました。CI は stage までを行い、公開はメンテナーが 2FA で承認します。tag と GitHub Release は承認後に `Publish GitHub Release` workflow で作ります (#335)

### Fixed

- IconButton の `asChild` が子要素を描画しない問題と、native の `disabled` が配色に反映されない問題を修正 (#307)
- Button の `asChild` まわりの挙動を IconButton と揃えました (#312)
- `asChild` で無効化したときに `aria-disabled` 由来の配色が当たらない問題を修正 (#313)
- button 専用の props を button 以外の差し込み先へ転送しないようにしました (#316)
- ClickableCard 内のサブコンポーネントを `span` で描画し、`button` の中に不正な要素が入らないようにしました (#320)
- Slider のつまみ（`role="slider"`）にアクセシブルネームを渡せるようにしました (#321)
- FormItem の列トラックが親の幅を超えてはみ出す問題を修正 (#323)
- Radio のラベルが存在しないトークン（`text-text-medium`）を参照して色が付いていなかった問題を修正 (#327)
- Radio に `isInvalid` を追加し、`aria-invalid` を ARIA 1.2 のサポートロールである radiogroup に付けるようにしました。`FormControl` から渡る `aria-invalid` もエラー配色に反映します。`RadioItem` の `isInvalid` は見た目だけの指定です (#327, #333)
- Tabs で、キーボードフォーカス中のタブに hover の配色が勝ってしまう問題を修正 (#328)
- `cn()` が Sparkle の角丸・影・タイポグラフィ名（`rounded-action` / `shadow-raise` / `character-*` 等）の重なりを解決できず、利用側の `className` による上書きが効かないことがある問題を修正（npm パッケージ利用時。shadcn registry 経由では利用側の `cn()` が使われる）(#334)
- Radio の radiogroup が `<label for>` から `aria-labelledby` で名前を取るようにし、`FormHeader` + `FormControl` で包むだけでグループ名が読み上げられるようにしました（Slider と同じ方式）(#333)
- Slider のロールを持たないルート要素から `aria-disabled` を外しました。無効状態は `role="slider"` のつまみに付きます。ルートの `[aria-disabled]` をスタイルやテストで参照している場合は `[data-disabled]` に置き換えてください (#333)
- Breadcrumb の現在地（`BreadcrumbPage`）から `aria-disabled="true"` を外しました。現在地は `aria-current="page"` で示します (#333)


## [1.0.7] - 2026-07-21

### Security

- Dependabot が検知した devDependencies 経由の脆弱性を `pnpm.overrides` の引き上げで解消 (#293, #294)
  - `vite` を 6.4.2 → 6.4.3 に更新 (#285)
  - `js-yaml` / `undici` / `tar` / `form-data` / `hono` / `qs` / `postcss` / `ip-address` / `@babel/core` / `ws` / `brace-expansion` / `body-parser` の override を最新の patched version まで引き上げ

### Changed

- `Publish to npm` workflow に npm publish 後の git tag 付け・GitHub Release 自動作成ステップを追加（v1.0.6 で GitHub Release 作成が漏れていたため。`sparkle-design-cli` / `sparkle-design-internal` の publish.yml と同じ方式）

## [1.0.6] - 2026-07-14

### Fixed

- `build-sparkle-design-theme.mjs` が `@theme inline` の自己参照で壊れる問題を修正（`sparkle-design-cli` 2.4.1+ の生成物形式変更に追従）(#290)

### Changed

- `sparkle-design-cli` 2.4.2 で `sparkle-design.css` を再生成 (#289)
- `change-sparkle-config` / `setup-sparkle-design` スキルに複数テーマ運用とカスタムブランドカラーの案内を追加 (#287)
- `change-sparkle-config` スキルに `generate --scope` による単一バンドルランタイム切替の案内を追加 (#288)

## [1.0.5] - 2026-06-05

### Fixed

- **Icon: font-weight を 500 に固定し親要素からの継承を防止** (#281, closes goodpatch/sparkle-design-internal#198)
  - Button の bold ラベル等から `font-weight: 700` が継承され、アイコンが疑似ボールド（faux bold）で太く描画される問題を修正
  - `Icon` の span に `font-medium` を明示付与（`className` からの上書きは引き続き可能）

### Changed

- release skill とリリース記録のレビュー指摘を反映 (#277)

### Dependencies

- `vitest` 3.2.3 → 4.1.0 (#279)
  - Vitest 4 の browser provider API へ移行（`@vitest/browser` → `@vitest/browser-playwright`、`browser.name` → `browser.instances`）
  - `@vitest/coverage-v8` を ^4.1.0 に更新

## [1.0.4] - 2026-05-19

### Added

- **Button: `React.forwardRef` 対応** (#275, closes #270)
  - Radix `Trigger asChild`（Popover 等）から Button に直接 `ref` を渡せるように
  - `asChild` で `<a>` 等の非 button 要素を slot するケースに対応するため、ref 型は `HTMLElement` で広く受ける
  - ref forwarding テスト（通常 button / asChild + a）を新規追加

### Changed

- 共有スキルの frontmatter に `user-invocable: true` を追加 (#271)
- Input フォロー修正: `useMergeRefs` の型整理と a11y lint エラー解消 (#272)

### Dependencies

- `next` 15.5.15 → 15.5.18 (#267)
- `brace-expansion` 5.0.5 → 5.0.6 (#269)
- `postcss` 8.4.31 → 8.5.14 (#273)

## [1.0.3] - 2026-05-19

### Added

- **Input まわりの再利用フックを named export** (#272, closes #263)
  - `useInputContainerFocus` / `useMergeRefs` を public API として公開
- **`Input.triggerProps` による ARIA / HTML 属性フォワード** (#272, closes #268)
  - 内部のトリガーボタンに ARIA / HTML 属性を渡せるように

### Notes

- 後方互換は維持

## [1.0.2] - 2026-04-17

### Changed

- README から `@goodpatch/sparkle-design-internal` の言及を削除 (#252)
- v1.0.1 直後のドキュメント修正を npm に反映するためのパッチリリース

## [1.0.1] - 2026-04-16

### Security

- `pnpm.overrides` に追加: `hono ^4.12.14` / `yaml ^2.8.3` / `@eslint/plugin-kit ^0.3.4` / `brace-expansion ^1.1.13`（`<1.1.13` の range）
- `pnpm audit` 残件クリア（prod / dev とも 0）

### Changed

- `@figma/code-connect` を `dependencies` → `devDependencies` に移動
  - consumer の `node_modules` から `lodash` を含む Figma Code Connect のツリーが消える
- `dist` から `*.figma.{js,d.ts}` を除外しパッケージサイズを縮小
- TailwindCSS v4 + npm package 利用時の `@source` 自動検知に関する README 注記を CLI v2.0.6 ベースに更新
- `globals.css` 前提表記を「Tailwind エントリ CSS（`globals.css` / `index.css`）」に整理
- Material Symbols の woff2 を URL 軸縮小で 60〜75% 削減（CLI v2.0.1 の変更を反映）

## [1.0.0] - 2026-04-13

### Changed

- **OSS 公開リリース** 🎉
- npm レジストリを GitHub Packages → npmjs.org に移行
- ドメインを `sparkle-design.goodpatch.com` に統一
- CODE_OF_CONDUCT / SECURITY.md を追加

## [0.0.10] - 2026-03-27

### Added

- **Link: `asChild` prop** — next/link や React Router の Link 等、任意のリンクコンポーネントをルート要素として使用可能に
  - Radix Slot Primitive を使用（Button と同じパターン）
  - `isOpenInNew` アイコンは asChild 使用時も自動付与
  - 非リンク要素（`<span>` / `<div>`）を渡した場合の開発警告を追加

## [0.0.9] - 2026-03-24

### Changed

- `react` / `react-dom` の依存バージョンを `^18 || ^19` に拡張
  - React 19 を使用するプロジェクトで vitest 実行時に発生する JSX ランタイム混在エラーを解消

### Docs

- README に `sparkle-design-cli setup` コマンドの案内を追加
- README の設定オプション一覧を簡潔化（詳細は `--help` に誘導）
- `build:css` のバージョンピン留めを削除（常に最新版を使用）

## [0.0.8] - 2026-03-23

### Changed

- package build の ESM 互換性を改善
  - `dist` を `.js` 出力 + 拡張子付き relative import へ変更し、Node.js ESM / Turbopack / Vitest で解決しやすい形に調整
  - component 単位の subpath exports を追加し、client component を barrel export を経由せず import できるように改善

## [0.0.7] - 2026-03-23

### Changed

- `sparkle-design-cli@1.3.11 generate` を使うよう `build:css` を更新
- shared skill / reference docs の Sparkle CLI コマンド例を最新化
- `CardControl` の docs 説明重複を整理

### Docs

- `setup` の実行例を `npx --yes` / `pnpm dlx` 併記へ更新
- `generate` サブコマンド付きの CLI 例に統一


## [0.0.6] - 2026-03-18

### Changed

- `sparkle-design-cli@1.3.9 generate` を使うよう `build:css` / registry ビルドを更新
- Button 形式に揃えた anti-pattern JSDoc へ更新
- anti-pattern reference を CLI の source-of-truth から同期する運用に変更

### Docs

- README の CLI 利用例を `generate` / `check` サブコマンド前提に更新

## [0.0.5] - 2026-03-12

### 追加

- README のサムネイル画像を絶対 URL に変更し、npm package 上でも参照切れしないよう調整

### 変更

- `sparkle-design-cli@1.3.8` を使うよう `build:css` / registry ビルドを更新
- Tabs の Storybook に `scrollable` オプションを追加
- Badge / Tag などの Docs コメントと skill に anti-pattern ガイドを追加

### 修正

- `sparkle-design-cli@1.3.8` で CSS を再生成し、Material Symbols import の string notation 化と `body` レベルの `font-family` ルールを反映
- npm パッケージが CSS 同梱を前提としないよう、package metadata を CLI 利用前提の形へ整理
- TabsList に `scrollable` を追加し、モバイルで横スクロール可能に改善
- SelectItem のカーソルを `pointer` に修正

## [0.0.2] - 2026-03-06

### 追加

- セマンティックトークンを `:root` に出力（CSS変数として `var()` で直接参照可能に）
- README に npm パッケージ利用時の `@source` ディレクティブ設定方法を追記
- `source-packages` オプションのドキュメントをスキルファイルに追加
- Icon/Spinner の `size` prop に `IconSize` 型（1-12 の union 型）を導入し、無効なピクセル値の指定を型レベルで防止

### 変更

- `sparkle-design-cli` v1.3.x で CSS を再生成（セマンティック `:root` ブロック追加、`subpixel-antialiased` 適用）
- Button / Icon Button コンポーネントに `"use client"` ディレクティブを追加（Turbopack 互換性向上）
- フォントレンダリングを `subpixel-antialiased` に変更（Tailwind v4 デフォルトの `antialiased` を上書き）

## [0.0.1] - 2025-12-12

### 追加

#### UI コンポーネント

- Badge コンポーネントの実装
- Breadcrumb コンポーネントの実装
- Button コンポーネント（複数バリアント対応）
- Card コンポーネントの実装
- Checkbox コンポーネントの実装
- Dialog コンポーネントの実装
- Divider コンポーネントの実装
- Form コンポーネントの実装
- Icon コンポーネントの実装
- Icon Button コンポーネントの実装
- Inline Message コンポーネントの実装
- Input コンポーネントの実装
- Input Password コンポーネントの実装
- Link コンポーネントの実装
- Modal コンポーネントの実装
- Overlay コンポーネントの実装
- Radio コンポーネントの実装
- Select コンポーネントの実装
- Skeleton コンポーネントの実装
- Slider コンポーネントの実装
- Spinner コンポーネントの実装
- Switch コンポーネントの実装
- Tabs コンポーネントの実装
- Tag コンポーネントの実装
- Textarea コンポーネントの実装
- Toast コンポーネントの実装
- Tooltip コンポーネントの実装

#### デザインシステム

- CSS カスタムプロパティの自動生成機能
- Tailwind CSS との統合によるトークンベースのスタイリング

#### 開発ツール

- Storybook 8.6.14 によるコンポーネントカタログの構築 (`72bb0da`)
- アクセシビリティチェック機能の統合（@storybook/addon-a11y） (`a06e66e`)
- Storybook に URL コピー機能を追加 (`9e4c070`)
- Vitest による単体テスト環境の構築
- ESLint による コード品質管理

#### Figma 統合

- Figma Code Connect による デザイン・コード連携機能

#### ビルド・配布

- shadcn/ui 互換のコンポーネントレジストリシステム
- NPM パッケージとしての配布機能
- 公開用レジストリ JSON の自動生成

#### ドキュメント

- 包括的な README.md の作成
- コントリビューションガイドライン（CONTRIBUTING.md）の整備
- MCP（Model Context Protocol）に関するドキュメント
- CHANGELOG の作成 (`7276c4d`)

### 修正

- `sparkle-design-theme.json` の依存関係を削除し、ユーザー定義のテーマを優先するように変更
- Tailwind CSS JIT ビルドエラーの修正（`@utility` から `@layer utilities` への変更）
- Form コンポーネントのレイアウト調整（Grid レイアウトの適用、高さの自動調整）
- Tag コンポーネントの高さが親要素に合わせて伸長しないように修正
- Storybook の型安全性向上とレイアウト改善
