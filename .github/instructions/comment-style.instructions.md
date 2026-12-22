---
applyTo: "**/*.tsx,**/*.ts"
---

# コメントスタイルガイドライン

コメントは最低限にします。コメントはテストされないので、コードが変わると古くなり、読む量だけが増えます。伝えたいことは、まず名前・型・関数の切り出し・テスト名で表します。

コメントを書くのは次の 2 つだけです。

- **利用者向けの文書**: ライセンスのヘッダー、公開する Props とコンポーネントの JSDoc（下の 0〜3）。IDE の補完と Storybook の Docs に出るので、日本語と英語（`en:`）で書きます
- **知らずに直すと壊れる箇所の理由**: 下の 4。日本語で 1〜2 行

経緯（「〜で変更した」「以前は〜」）、変更の説明、TODO はコードに書かず、PR 本文・コミットメッセージ・CHANGELOG・issue に書きます。

## コメントの基本ルール

### 0. コンポーネントファイルのヘッダー（必須）
`src/components/ui/**/index.tsx` には、ファイル先頭に以下のヘッダーコメントを追加してください。ライセンスの機械可読性を優先し、`SPDX-License-Identifier` を使用します。

```tsx
/**
 * Copyright 2026 Goodpatch Inc.
 * SPDX-License-Identifier: Apache-2.0
 */
```

補足:

- ルートの `LICENSE` と `NOTICE` を正本とします
- ファイル固有の補足説明は、このヘッダーではなく通常の JSDoc やコードコメントで管理します

### 1. インターフェイスのプロパティ
各プロパティには **日本語のあとに `en:` を付けた英語を続ける** 形式で記述します。

```tsx
export interface ButtonProps extends React.ComponentProps<"button"> {
  /**
   * ボタンを無効化するかどうか
   * en: Disables the button when set to true
   */
  isDisabled?: boolean;
}
```

### 2. コンポーネントの JSDoc
コンポーネントには以下のセクションを使います。`概要` と `使用例` 以外は **書く価値があるときだけ書く** 任意セクションで、**含める場合は以下の順序** に従います。書くことが無いのに節だけ立てることはしません。

1. **概要 / Overview**（必須）— コンポーネントの目的と使用場面を日本語と英語で説明
2. **使用例 / Usage Example**（必須）— 実際の使用例をコードブロックで提示
3. **アンチパターン / Anti-patterns**（任意・含める場合はここ）— やってはいけない使い方とその理由。誤用が起きやすい場合のみ。`✅ Correct` / `❌ Wrong` のコード例を併記すると分かりやすい
4. **アクセシビリティ / Accessibility**（任意・含める場合はここ）— Radix primitive 等で a11y がデフォルト保証されている場合は **書かない**。`asChild` の制約や caller 側の責任で守る必要がある事項など、コンポーネント固有の a11y 注意点があるときだけ書く

最後にそのコンポーネントの props 型を `@param` で 1 行だけ書きます（例: `@param {ButtonProps} props`）。

```tsx
/**
 * **概要 / Overview**
 *
 * - ボタンはフォームの送信、ダイアログの展開、アクションのキャンセル、削除の実行など、アクションやイベントのトリガーとして使用するコンポーネントです。
 * - en: The Button component is used as a trigger for actions and events such as form submission, dialog expansion, action cancellation, and deletion execution.
 *
 * **使用例 / Usage Example**
 *
 * ```tsx
 * <Button variant="solid" size="md" theme="primary" prefixIcon="check">確定</Button>
 * ```
 *
 * **アンチパターン / Anti-patterns**
 *
 * - `<Icon>` を children として渡さないでください。`prefixIcon` / `suffixIcon` props を使用してください。
 *   en: Do not pass `<Icon>` as children. Use `prefixIcon` / `suffixIcon` props instead.
 *
 * **アクセシビリティ / Accessibility**
 *
 * - アイコンのみのボタンなど、`children` のテキストでアクセシブルネームが
 *   担保できない場合は呼び出し側で `aria-label` を付ける必要があります。
 *
 * @param {ButtonProps} props
 */
function Button({ ref, ...props }: ButtonProps) { ... }
```

### 3. JSDoc に書かないこと

以下はコンポーネント JSDoc には **書きません**。利用者にとって必要な情報ではないからです:

- **実装メモ / Implementation Note**: 「Radix を使っている」「内部で setTimeout している」など、内部実装の説明
- **依存ライブラリの説明**: 「@radix-ui/react-radio-group をベースにしている」等
- **代替候補 / 検討メモ**: 「将来 Tabs に置き換える可能性がある」等
- **コミット履歴やバージョン記述**: 「v1.5 で追加」等

これらは必要なら以下に分けて書きます:

- 知らずに直すと壊れる内部実装の理由 → 該当コードの **インラインコメント**（下の 4）。それ以外の内部実装の説明は書かない
- 設計判断の経緯 → **PR 説明** や **CHANGELOG**
- 依存関係 → `package.json` や `item.json`

### 4. インラインコメント

コンポーネント本体の中のコメントは、**コードを正しく読んでも、知らずに直すと壊れる箇所** にだけ書きます。日本語で 1〜2 行にし、英語（`en:`）は付けません。

書いてよいもの:

- 外の仕様の癖（ブラウザ・Radix・Tailwind・WAI-ARIA など）。一次情報があれば URL を添える
- わざと遠回りしている理由（素直に直すと何が壊れるか）
- lint の抑制の理由

```tsx
// アニメーションが無い（className で上書きされた、テスト環境など）ときは animationend が来ないので、待たずに外す
if (!animationName || animationName === "none") finishClose();
```

書かないもの:

- コードの言い直し（`// disabled 状態の管理`、`// アイコンを表示`）
- 区切りのラベル（`// Solid Primary バリアント`）。必要なら関数や定数に切り出して名前で区切る
- 経緯（`// Figma の刷新で削除された`）

### 5. テスト

テストには説明のコメントを書きません。何を確かめるかはテスト名（`it("type 未指定なら type=\"button\" になる")`）で表し、Given / When / Then のコメントも付けません。準備・実行・確認の区切りは空行で十分です。理由が要るのは、テストの書き方がわざと遠回りなとき（例: jsdom が対応していない API を避けている）だけです。

`// @vitest-environment node`・`// @ts-expect-error`・`// eslint-disable-next-line` のような、ツールが読む指示コメントは説明ではないので、テストでも残します。消すと実行環境や検査の結果が変わります。

### 6. 注意点
- コンポーネントの使用例は実際に動作するコードを記述します
- 概要セクションの後に空行を1つ追加します
- コンポーネントの `@param` では型のみを記述し、詳細な説明は各プロパティのインターフェイスで行います
