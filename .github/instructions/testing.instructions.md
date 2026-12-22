---
applyTo: "**/*.test.tsx"
---

# コンポーネントのテスト

t_wada さんのテストの考え方に沿って書きます。テスト名を読めば何を保証しているかが分かり、1 つのテストで 1 つのことを確かめ、内部実装を作り替えても振る舞いが同じなら落ちないテストにします。主要な機能のカバレッジは 90% 以上を目安にします。

## 実行

```bash
pnpm test                                          # unit テストをすべて
pnpm test src/components/ui/button/index.test.tsx  # 1 ファイルだけ
pnpm test:watch
```

unit テストの環境は `vitest.config.ts` で jsdom に設定済みなので、ファイル先頭の `@jest-environment jsdom` は要りません（既存のファイルに残っているものは、そのままで構いません）。

## 基本の形

テストは `src/components/ui/<name>/index.test.tsx` に置き、描画・イベント・属性の確認には `src/test/helpers.ts` の共有ヘルパーを使います。足りない操作があれば、テストごとに回避策を書かずヘルパーに足します。

```tsx
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { EventHelpers, TestContainer } from "@/test/helpers";
import { Button } from "./index";

describe("Button", () => {
  let testContainer: TestContainer;

  beforeEach(() => {
    testContainer = new TestContainer();
    testContainer.setup();
  });

  afterEach(() => {
    testContainer.cleanup();
  });

  it("クリックで onClick を呼ぶ", () => {
    const handleClick = vi.fn();
    testContainer.render(<Button onClick={handleClick}>保存</Button>);

    EventHelpers.click(testContainer.queryButton());

    expect(handleClick).toHaveBeenCalledOnce();
  });
});
```

ヘルパーは `TestContainer`（描画と要素の取得）、`EventHelpers`（`act()` で包んだイベントの発火）、`A11yHelpers`（ARIA 属性と無効状態）、`StyleHelpers`（クラスの有無）、`AsyncHelpers`（待機）の 5 つです。

## 確かめること

コンポーネントが持つものに応じて、次から選びます。

- 描画と既定値、`className` などの props が届くこと
- variant / size / status ごとのクラス
- 操作と通知（`onClick`、`onValueChange` など）、無効のときに通知しないこと
- controlled と uncontrolled の両方
- role・アクセシブルネーム・`aria-*`

## つまずきやすい点

- **クラス名は CVA の定義からそのまま取る**: 見た目は、`index.tsx` の CVA に書かれた実際のクラス（例: `border-border-negative-extra-high-enabled`）で確かめます
- **キーボード操作**: jsdom はネイティブの `<button>` に Enter や Space を送っても click を起こしません。ブラウザの標準動作に任せている部分は確かめられないので、コンポーネントが自分で処理している `onKeyDown` などをテストします
- **無効の要素**: jsdom では無効の入力にもプログラムから値を入れられます。値が変わらないことではなく、`disabled` や `aria-disabled` を確かめます
- **`Icon`**: `data-icon` 属性はありません。`span[aria-hidden="true"]` を取り、`textContent` がアイコン名（例: `plus`）であることを確かめます
- **Portal を使うもの**（Dialog / Modal / Select など）: 中身は `testContainer` の外に描画されるので、Testing Library の `screen` で取ります。開閉などの最小限のテストを書き、jsdom で安定しないものは `it.todo` に確かめたい内容を残します
