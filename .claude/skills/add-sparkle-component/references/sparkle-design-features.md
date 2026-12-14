# Sparkle Design Features

This document provides detailed information about Sparkle Design components, including their API conventions, styling approach, and accessibility features.

## Table of Contents

- [Component API Conventions](#component-api-conventions)
- [Styling System](#styling-system)
- [Accessibility](#accessibility)
- [Material Icons](#material-icons)
- [Anti-patterns（やってはいけないパターン）](#anti-patternsやってはいけないパターン)
- [Storybook Integration](#storybook-integration)

---

## Component API Conventions

Sparkle Design components follow consistent naming conventions for props to ensure a predictable and intuitive API across all components.

### Standard Props

| Prop         | Type      | Description                    | Example Values                          |
| ------------ | --------- | ------------------------------ | --------------------------------------- |
| `variant`    | `string`  | Visual style variant           | `"solid"`, `"outline"`, `"ghost"`       |
| `size`       | `string`  | Size variant                   | `"sm"`, `"md"`, `"lg"`                  |
| `theme`      | `string`  | Color theme                    | `"primary"`, `"neutral"`, `"negative"`  |
| `isLoading`  | `boolean` | Loading state                  | `true`, `false`                         |
| `isDisabled` | `boolean` | Disabled state                 | `true`, `false`                         |
| `prefixIcon` | `string`  | Icon before content            | `"check"`, `"arrow_forward"`            |
| `suffixIcon` | `string`  | Icon after content             | `"download"`, `"arrow_downward"`        |

### Variant System

Components use Class Variance Authority (CVA) for variant management. Variants are composable and type-safe.

**Example: Button component**

```tsx
<Button variant="solid" size="md" theme="primary">
  Click me
</Button>

<Button variant="outline" size="lg" theme="neutral">
  Cancel
</Button>

<Button variant="ghost" size="sm" theme="negative">
  Delete
</Button>
```

### State Props

State-related props follow the `is*` prefix convention:

- `isLoading` - Shows loading spinner
- `isDisabled` - Disables interaction
- `isOpen` - Controls open/closed state (modals, dropdowns)
- `isSelected` - Indicates selected state
- `isActive` - Indicates active state

**Example:**

```tsx
<Button isLoading>Submitting...</Button>
<Button isDisabled>Can't click</Button>
```

---

## Styling System

Sparkle Design uses a layered styling approach combining Tailwind CSS, CSS Custom Properties, and CVA.

### Tailwind CSS

All components are built with Tailwind utility classes for maximum flexibility and performance.

**Benefits:**

- JIT compilation for optimal bundle size
- Easy customization through Tailwind config
- Responsive design utilities
- Dark mode support

### CSS Custom Properties

Color tokens are managed through CSS Custom Properties for consistent theming.

**Example: Button colors**

```css
.button-primary {
  background-color: hsl(var(--primary));
  color: hsl(var(--primary-foreground));
}

.button-neutral {
  background-color: hsl(var(--neutral));
  color: hsl(var(--neutral-foreground));
}
```

**Customization:** Colors are defined in `sparkle.config.json` and generated into `sparkle-design.css`.

### Class Variance Authority (CVA)

Components use CVA for type-safe variant composition.

**Example:**

```tsx
const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-md font-medium", // rounded-md = --radius-md（6px）。ホバーの色は transition で動かさない
  {
    variants: {
      variant: {
        solid: "bg-primary text-primary-foreground hover:bg-primary/90",
        outline: "border border-input bg-background hover:bg-accent",
        ghost: "hover:bg-accent hover:text-accent-foreground",
      },
      size: {
        sm: "h-9 px-3 text-sm",
        md: "h-10 px-4 py-2",
        lg: "h-11 px-8 text-lg",
      },
    },
    defaultVariants: {
      variant: "solid",
      size: "md",
    },
  }
);
```

### Responsive Design

All components are responsive by default. Use Tailwind breakpoint prefixes for responsive variants:

```tsx
<Button className="w-full md:w-auto">
  Responsive Button
</Button>
```

---

## Accessibility

Sparkle Design components follow WAI-ARIA guidelines and best practices for accessibility.

### Keyboard Navigation

All interactive components support keyboard navigation:

- **Tab** - Move between interactive elements
- **Enter/Space** - Activate buttons and toggles
- **Escape** - Close modals and dropdowns
- **Arrow keys** - Navigate menus and lists

### Screen Reader Support

Components include appropriate ARIA attributes:

- `aria-label` - Accessible name for controls
- `aria-labelledby` - Associates labels with controls
- `aria-describedby` - Additional descriptions
- `aria-expanded` - Expansion state for collapsible elements
- `aria-disabled` - Disabled state
- `aria-live` - Live region announcements

**Example:**

```tsx
<Button aria-label="Submit form" isLoading aria-live="polite">
  {isLoading ? "Submitting..." : "Submit"}
</Button>
```

### Focus Management

- Visible focus indicators on all interactive elements
- Focus trapping in modals and dialogs
- Logical tab order
- Skip links for navigation

### Color Contrast

All color combinations meet WCAG 2.1 Level AA standards:

- Text contrast ratio ≥ 4.5:1
- Large text contrast ratio ≥ 3:1
- UI component contrast ratio ≥ 3:1

### Testing Considerations

When testing components:

- Test with keyboard only (no mouse)
- Test with screen readers (NVDA, JAWS, VoiceOver)
- Test focus management
- Verify ARIA attributes
- Check color contrast

---

## Material Icons

Sparkle Design uses Material Symbols for icons.

### Icon Name Format

**Important:** Use underscore-separated names (not hyphen-separated)

```tsx
// ✅ Correct - underscore
<Button prefixIcon="arrow_forward">Next</Button>
<Button suffixIcon="arrow_back">Previous</Button>

// ❌ Wrong - hyphen
<Button prefixIcon="arrow-forward">Next</Button>
```

### Common Icons

| Icon Name         | Description     | Usage                  |
| ----------------- | --------------- | ---------------------- |
| `arrow_forward`   | Right arrow     | Next, forward actions  |
| `arrow_back`      | Left arrow      | Back, previous actions |
| `arrow_upward`    | Up arrow        | Upload, scroll up      |
| `arrow_downward`  | Down arrow      | Download, scroll down  |
| `check`           | Checkmark       | Success, confirmation  |
| `close`           | Close/X         | Close, cancel          |
| `add`             | Plus sign       | Add, create            |
| `remove`          | Minus sign      | Remove, delete         |
| `search`          | Magnifying glass| Search                 |
| `settings`        | Gear icon       | Settings, preferences  |
| `menu`            | Hamburger menu  | Menu, navigation       |
| `more_vert`       | Vertical dots   | More options           |
| `more_horiz`      | Horizontal dots | More options           |
| `edit`            | Pencil          | Edit                   |
| `delete`          | Trash can       | Delete                 |
| `download`        | Download icon   | Download               |
| `upload`          | Upload icon     | Upload                 |

**Full icon library:** https://fonts.google.com/icons

### Icon Size Scale

Icon / Spinner の `size` prop はスケール値（1-13）を受け取る。ピクセル値は渡さないこと。

> **1.x（`sparkle-design@1`）は旧スケール（1-12）**。22px が無く、6 → 24px / 7 → 28px … 12 → 54px と 1 つずつずれる。Button の自動設定も lg→6。`package.json` の `sparkle-design` のメジャーを見て読み替えること（下表と以降の例は 2.x）。

| scale | px  | 用途例 |
|-------|-----|--------|
| 1     | 12  | 極小 |
| 2     | 14  | |
| 3     | 16  | インラインアイコン |
| 4     | 18  | ボタン sm |
| 5     | 20  | ボタン md（デフォルト） |
| 6     | 22  | |
| 7     | 24  | ボタン lg |
| 8     | 28  | サイドバーロゴ |
| 9     | 32  | |
| 10    | 36  | |
| 11    | 42  | |
| 12    | 48  | 大型アイコン |
| 13    | 54  | |

```tsx
// Wrong - ピクセル値
<Icon icon="settings" size={24} />

// Correct - スケール値（7 = 24px）
<Icon icon="settings" size={7} />

// Button の prefixIcon/suffixIcon はサイズ自動設定（sm→4（18px）, md→5（20px）, lg→7（24px））
<Button prefixIcon="check">確定</Button>
```

### Icon Customization

Icons can be styled through component props or CSS:

```tsx
// Size variant affects icon size
<Button size="sm" prefixIcon="check">Small</Button>
<Button size="lg" prefixIcon="check">Large</Button>

// Custom icon styling
<Button className="[&>svg]:w-5 [&>svg]:h-5" prefixIcon="check">
  Custom size
</Button>
```

---

## Storybook Integration

Sparkle Design components come with comprehensive Storybook stories.

### Story Structure

Each component follows a consistent story structure:

```tsx
import type { Meta, StoryObj } from "@storybook/react";
import { ComponentName } from "./";

const meta = {
  title: "UI/ComponentName",
  component: ComponentName,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["solid", "outline", "ghost"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    theme: {
      control: "select",
      options: ["primary", "neutral", "negative"],
    },
  },
} satisfies Meta<typeof ComponentName>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: "Example",
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex gap-2">
      <ComponentName variant="solid">Solid</ComponentName>
      <ComponentName variant="outline">Outline</ComponentName>
      <ComponentName variant="ghost">Ghost</ComponentName>
    </div>
  ),
};
```

### Co-location Pattern

Stories are co-located with component files. The exact path depends on your `components.json` configuration:

```text
<ui-alias-path>/<component-name>/
├── index.tsx                      # Component
└── <component-name>.stories.tsx   # Story
```

Example with default configuration (`src/components/ui`):
```text
src/components/ui/<component-name>/
├── index.tsx
└── <component-name>.stories.tsx
```

### Interactive Controls

Storybook provides interactive controls for all component props:

- Select dropdowns for variants and sizes
- Boolean toggles for state props
- Text inputs for content and labels
- Color pickers for theme customization

### Documentation

Stories are automatically documented with:

- Component description
- Prop types and defaults
- Usage examples
- Accessibility notes

---

## Theme Customization

### Configuration File

Theme settings are managed in `sparkle.config.json`:

```json
{
  "primary": "blue",
  "font-mono": "Geist Mono",
  "font-pro": "Geist",
  "radius": "md"
}
```

> npm パッケージとして利用する場合は `extend.source-packages` の指定が必須。詳細は `extend` セクションを参照。

### Generating CSS

After modifying `sparkle.config.json`, regenerate CSS:

```bash
pnpm dlx sparkle-design-cli generate
```

### Custom Colors

Available color options:

- `blue`, `red`, `green`, `yellow`, `purple`, `pink`, `gray`

### Custom Radius

Available radius options（`sparkle-variables/radius.csv` の `name` 列。`full` は入力値として存在しない）:

- `none`, `xs`, `sm`, `md`, `lg`, `xl`, `2xl`, `3xl`

各プロファイルで `--radius-action` / `--radius-container` / `--radius-modal` が指す実寸: `none` 0 / 0 / 0px、`xs` 2 / 4 / 6px、`sm` 4 / 6 / 8px、`md` 6 / 8 / 12px、`lg` 8 / 12 / 16px、`xl` 12 / 16 / 24px、`2xl` 16 / 24 / 24px、`3xl` 24 / 24 / 24px

### Custom Fonts

Specify any installed font family:

```json
{
  "font-pro": "Inter",
  "font-mono": "Fira Code"
}
```

### extend セクション（拡張設定）

プロジェクト固有の拡張（フォント詳細、パッケージスキャン、カスタム CSS）は `extend` セクションにまとめる。`extend` はオブジェクト直書き（推奨）またはファイルパス（例: `"./sparkle.extend.json"`）を指定可能。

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
      ]
    },
    "source-packages": ["@goodpatch/sparkle-design-internal"],
    "custom-css": "./src/app/custom-tokens.css"
  }
}
```

- `extend.fonts` がない場合は `font-pro` / `font-mono` + デフォルトウェイト `[400, 700]` が使われる
- 同じフォントファミリーが pro と mono で重複する場合、ウェイトはマージされ import は 1 行に統合
- `extend.custom-css` で指定した CSS ファイルは `globals.css` に `@import` が自動挿入される。CLI はファイルの中身を一切触らない

---

## Anti-patterns（やってはいけないパターン）

以下は頻繁に発生する誤用パターンです。コンポーネントが提供する専用 props・サブコンポーネントを使ってください。

### CardTitle の補足テキストには CardDescription を使う

```tsx
// ✅ Correct
<CardHeader>
  <CardTitle>
    プロジェクト一覧
    <CardDescription className="character-3-regular-pro text-text-neutral-middle">
      全 12 件
    </CardDescription>
  </CardTitle>
</CardHeader>

// ❌ Wrong — CardTitle 内に span で補足を入れない
<CardHeader>
  <CardTitle>
    プロジェクト一覧
    <span className="text-sm text-neutral-500">(12件)</span>
  </CardTitle>
</CardHeader>
```

CardTitle 内の補足情報や件数は CardDescription を使い、必要な typography / color token は className で明示する。長い説明文は CardContent に配置する。

### Input / Select と横並びの Button はサイズを揃える

```tsx
// ✅ Correct — 同じサイズで統一
<div className="flex gap-2">
  <Input placeholder="検索..." />
  <Button size="md">検索</Button>
</div>

// ❌ Wrong — サイズ不一致で高さが揃わない
<div className="flex gap-2">
  <Input placeholder="検索..." />
  <Button size="sm">検索</Button>
</div>
```

Input / Select / Textarea のデフォルトサイズは md。横並びの Button も原則 md に合わせる。省スペース UI では Input と Button を揃えて sm にしてよい。テーブル内アクションなど独立した Button は sm でよい。

### Badge と Tag を用途で使い分ける

| コンポーネント | 用途 | 例 |
| --- | --- | --- |
| **Badge** | 特定の要素に**数値情報**を付与 | `<Badge>3</Badge>` |
| **Tag** | 情報の**ラベリング / ステータス付与** | `<Tag status="success">完了</Tag>` |

```tsx
// ✅ Correct — ステータス表示には Tag を使う
<Tag variant="outline" status="warning">未紐付け</Tag>

// ❌ Wrong — Badge をステータスラベルに使わない
<Badge>未紐付け</Badge>
```

### shadcn/ui 由来の class / token をそのまま使わない

```tsx
// ✅ Correct — Sparkle Design の typography / color token を使う
<CardDescription className="character-3-regular-pro text-text-neutral-middle">
  全 12 件
</CardDescription>

// ❌ Wrong — shadcn/ui の既定 token や素の font utility を持ち込まない
<CardDescription className="text-sm text-muted-foreground">
  全 12 件
</CardDescription>
<CardDescription className="font-medium text-slate-500">
  全 12 件
</CardDescription>
```

shadcn/ui と混在するプロジェクトでも、`character-*` / `text-text-*` / Sparkle の color token を優先する（`sparkle-design-cli check` はファイル全体のクラス名を検査する）。

### Button: prefixIcon / suffixIcon を使う

```tsx
// ✅ Correct
<Button prefixIcon="check">確定</Button>
<Button suffixIcon="arrow_forward">次へ</Button>

// ❌ Wrong - Icon を children に入れない（レイアウト崩れ・ローディング時に非表示にならない）
<Button><Icon icon="check" /> 確定</Button>

// ❌ Wrong - children なしの Button + prefixIcon は IconButton に置き換える
<Button prefixIcon="close" aria-label="閉じる" />

// ❌ Wrong - asChild では prefixIcon / suffixIcon / isLoading は反映されない
<Button asChild prefixIcon="add">
  <Link href="/items/new">新規作成</Link>
</Button>

// ✅ Correct
<IconButton icon="edit" aria-label="編集" />
<Button asChild>
  <Link href="/items/new">新規作成</Link>
</Button>
```

> Button は size に応じてアイコンサイズを自動設定する（sm→4, md→5, lg→7）。isLoading 時にアイコンを自動で非表示にする。`asChild` 使用時はアイコンやローディング表現をスロット先で組み立てる。

### CardHeader: CardControl を使う

```tsx
// ✅ Correct
<CardHeader>
  <CardTitle>タイトル</CardTitle>
  <CardControl>
    <Button theme="neutral" variant="outline">キャンセル</Button>
    <Button>保存</Button>
  </CardControl>
</CardHeader>

// ❌ Wrong - 手動 flex を使わない（CardHeader は内部で flex justify-between を適用済み）
<CardHeader>
  <div className="flex justify-between">
    <CardTitle>タイトル</CardTitle>
    <Button>アクション</Button>
  </div>
</CardHeader>
```

`CardControl` は既定で `flex items-center gap-2` を持つ。複数アクションでも追加の layout class は不要。

### クリック可能な Card: ClickableCard を使う

```tsx
// ✅ Correct - Card のサブコンポーネントで構成する（自動で as="span" が付与される）
<ClickableCard onClick={handle}>
  <CardHeader><CardTitle>タイトル</CardTitle></CardHeader>
  <CardContent>コンテンツの内容</CardContent>
</ClickableCard>

// ❌ Wrong - <button> / <a> で Card を包まない
<button type="button" onClick={handle}>
  <Card>
    <CardHeader><CardTitle>タイトル</CardTitle></CardHeader>
  </Card>
</button>

// ❌ Wrong - ClickableCard の内側に <div> や対話型要素（CardControl / Button / リンク）を置かない
<ClickableCard onClick={handle}>
  <div className="px-6">タイトル</div>
  <CardControl><Button>編集</Button></CardControl>
</ClickableCard>
```

`ClickableCard` はクリック可能な Card のパターンとして必要なボタンのセマンティクス / キーボード操作 / focus ring を提供する。`<Card>` を `<button>` / `<a>` / `role="button"` で自前ラップしないこと。

`ClickableCard` 自体が `<button>` を描画するため、内側には phrasing content しか置けない。`CardHeader` / `CardTitle` / `CardDescription` / `CardContent` / `CardFooter` で構成すれば有効な HTML になる。ClickableCard の JSX 内に直接書いたものには自動で `as="span"` が付与され、`<span>`（`flex` / `block` 付き）で描画される。独自コンポーネントで包む場合や Promise（非同期）で渡す場合は自動付与が届かないため、`as="span"` を明示する。`<div>` / `<p>` / 見出しを直書きしないこと。また Button やリンクなどの対話型要素はネストされた interactive 要素になりアクセシビリティ違反になるため置かない。カード内に個別の操作が必要なら `Card` を使う。

別ページへ遷移する**ナビゲーション用**のカードには `ClickableCard` を使わない（リンクのセマンティクスが失われる）。通常の `Card` を使い、`CardTitle` 内の見出しテキストを `<a>`（Next.js なら `Link`）にする。

### Icon / Spinner: スケール値（1-13）を使う

```tsx
// ✅ Correct - スケール値
<Icon icon="settings" size={7} />   // 24px 相当

// ❌ Wrong - ピクセル値は受け付けない
<Icon icon="settings" size={24} />
```

> スケール対応表は上記「Icon Size Scale」セクション参照。

### children なしの Button + prefixIcon / suffixIcon を使わない

```tsx
// ✅ Correct
<IconButton icon="close" aria-label="閉じる" />

// ❌ Wrong - children なしの Button + prefixIcon
<Button prefixIcon="close" aria-label="閉じる" />
```

### Material Symbols を直書きしない

```tsx
// ✅ Correct
<Icon icon="content_copy" size={4} />
<IconButton icon="content_copy" size="xs" aria-label="コピー" />

// ❌ Wrong - material-symbols-rounded を直書きしない
<span className="material-symbols-rounded text-sm">content_copy</span>
```

Material Symbols は `Icon` / `IconButton` 経由で使用する。直書きするとフォント読み込みタイミングでアイコン名テキストが見えることがある。

### DialogCancel / DialogAction: Button で二重ラップしない

```tsx
// ✅ Correct - 文字列を渡すだけ（内部で Button を描画）
<DialogCancel>キャンセル</DialogCancel>
<DialogAction>確定</DialogAction>

// ❌ Wrong - 二重ラップ
<DialogCancel><Button>キャンセル</Button></DialogCancel>
```

### Dialog / Modal: 用途を混ぜない

| コンポーネント | ベース | 用途 | 例 |
| --- | --- | --- | --- |
| **Dialog** | `AlertDialog` | アクション確認 | 削除確認、再試行確認、保存前の警告 |
| **Modal** | `Dialog` | フォーム入力・情報表示 | 作成/編集フォーム、詳細表示 |

```tsx
// ✅ Correct - フォーム入力には Modal を使う
<Modal>
  <ModalContent size="md">
    <ModalHeader>
      <ModalTitle>ユーザー作成</ModalTitle>
      <ModalClose />
    </ModalHeader>
    <ModalBody isSpace>
      <Input />
      <Select />
    </ModalBody>
    <ModalFooter>
      <Button variant="ghost">キャンセル</Button>
      <Button>作成</Button>
    </ModalFooter>
  </ModalContent>
</Modal>

// ❌ Wrong - フォーム入力に Dialog を使わない
<Dialog>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>ユーザー作成</DialogTitle>
    </DialogHeader>
    <Input />
    <Select />
    <DialogFooter>
      <DialogCancel>キャンセル</DialogCancel>
      <DialogAction>作成</DialogAction>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

### Input: 組み込みトリガーを使う

```tsx
// ✅ Correct
<Input isTrigger triggerIcon="search" triggerAriaLabel="検索" onIconButtonClick={handleSearch} />

// ❌ Wrong - 手動で IconButton を配置しない
<div className="flex">
  <Input />
  <IconButton icon="search" aria-label="検索" />
</div>
```

### Link: isOpenInNew を使う

```tsx
// ✅ Correct - 自動で open_in_new アイコンが表示される
<Link href="https://example.com" isOpenInNew>外部リンク</Link>

// ❌ Wrong - 手動でアイコンを追加しない
<Link href="https://example.com">外部リンク <Icon icon="open_in_new" /></Link>
```

### Tailwind デフォルト typography を使わない

```tsx
// ✅ Correct — character-* utility を使う
<span className="character-3-regular-pro">テキスト</span>

// ❌ Wrong — Tailwind デフォルトの typography を使わない
<span className="text-sm font-medium">テキスト</span>

// 例外 — character-* に対応するサイズが無い場合は arbitrary value を使うか
// suppress コメントを付けて残す
<span className="text-[10px] text-text-neutral-middle">12px 未満の極小メタ情報</span>
{/* sparkle-disable-next-line tailwind-typography */}
<span className="text-xs">どうしても text-xs で残したいケース</span>
```

Sparkle Design コンポーネント内では `character-*-pro` / `character-*-mono` を使用する。character-1（12px）より小さい指定や、対応 token が無いサイズは Tailwind の arbitrary value (`text-[10px]` 等) で表現するか、同じ行の `// sparkle-disable-line tailwind-typography` / 直前の行の `// sparkle-disable-next-line tailwind-typography` で個別に例外指定する。

`font-medium` / `font-semibold`（500 / 600）は character-* に対応する token が存在しない。`character-N-regular-pro font-semibold` のように Tailwind の font-weight ユーティリティを併用しても、character-* が意図的に Tailwind の後に読み込まれる cascade 設計のため上書きされず効かない。これらのウェイトが必要な場合は `extend.custom-css` で `character-N-semibold-pro` のような独自クラスを定義し、font-family / font-size / letter-spacing / line-height は character-* と同じプリミティブトークンを流用する（詳細は README の「character-* に無いウェイトを使いたい場合」）。

### CardTitle に typography を上書きしない

```tsx
// ✅ Correct — CardTitle はデフォルトで character-4-bold-pro が適用される
<CardTitle>タイトル</CardTitle>

// ❌ Wrong — typography を上書きしない
<CardTitle className="character-2-bold-pro">タイトル</CardTitle>
```

### CardControl にはアクションボタンのみを入れる

```tsx
// ✅ Correct — Button / IconButton を CardControl に入れる
<CardControl>
  <Button>保存</Button>
</CardControl>

// ❌ Wrong — ステータス表示を CardControl に入れない（CardDescription を使う）
<CardControl>
  <Tag status="negative">警告</Tag>
</CardControl>
```

### Card 系コンポーネントの padding を上書きしない

```tsx
// ✅ Correct — デフォルトの padding をそのまま使う
<CardHeader>
  <CardTitle>タイトル</CardTitle>
</CardHeader>

// ❌ Wrong — padding を安易に上書きしない
<CardHeader className="p-4 pb-2">
  <CardTitle>タイトル</CardTitle>
</CardHeader>
```

### CardHeader の見出しの横に Tag と文字のボタンを並べるとき

```tsx
// 💡 内訳をダイアログで開くだけなら、ボタンを置かずカード自身をトリガーにする手もある
// （ClickableCard は <button> なので中は phrasing content だけ。Tag は <div> を描画するので入れない）
<ClickableCard onClick={openBreakdownDialog}>
  <CardHeader>
    <CardTitle>
      解約率
      <CardDescription className="character-3-regular-pro text-text-negative-enabled">
        目標未達
      </CardDescription>
    </CardTitle>
  </CardHeader>
  <CardContent>2.9%</CardContent>
</ClickableCard>

// ⚠️ sparkle-design 1.0.8 以前と 2.0.0-beta.4 以前では、狭い幅で見出しが 1 文字幅の縦書きになる
<Card>
  <CardHeader>
    <CardTitle>
      解約率
      <CardDescription>
        <Tag status="negative" variant="subtle">目標未達</Tag>
      </CardDescription>
    </CardTitle>
    <CardControl>
      <Button variant="ghost" size="sm" prefixIcon="download">エクスポート</Button>
    </CardControl>
  </CardHeader>
  <CardContent>2.9%</CardContent>
</Card>
```

Title + TitleSlot（`CardDescription`）+ ControlSlot（`CardControl`）を全部使う形は Card ガイドラインの既定の形で、そのまま使ってよい。ただし sparkle-design 1.0.8 以前と 2.0.0-beta.4 以前は、幅が足りないと `CardTitle` が 1 文字幅まで縮んで縦書きになるので、修正を含む版に上げる（上げた後は `CardControl` が見出しの下に折り返す）。

`check` は、コードに直接書かれた見出し・Tag・ボタンの文字から「見出しの行を 1 行に並べたときの幅」を見積もり、280px（125% に拡大すると約 350px。スマホ幅に 1 列で置いたカード相当）を超えるときだけ警告する。`{title}` のような式の中身は見積もれないので数えない。上げられないときは、文字を短くするか、ボタンを `CardFooter` に移す。

ボタンがカードの詳細を開くだけなら、ボタンを置かずカード自身をトリガーにすることも検討する（ガイドラインの Don't：情報へのナビゲーションだけのボタンを置かない）。別ページへ遷移するなら `Card` のまま `CardTitle` 内の見出しを `<a>`（Next.js なら `Link`）にし、ダイアログを開くなどページ内の操作なら `ClickableCard` を使う。

### asChild と prefixIcon / suffixIcon / isLoading を併用しない

```tsx
// ✅ Correct
<Button asChild>
  <Link href="/items/new">新規作成</Link>
</Button>

// ❌ Wrong — asChild では prefixIcon は反映されない
<Button asChild prefixIcon="add">
  <Link href="/items/new">新規作成</Link>
</Button>
```

### isDisabled を持つコンポーネントでは disabled を使わない

Button, Input, Checkbox, IconButton など `isDisabled` prop を持つコンポーネントでは、HTML 標準の `disabled` ではなく `isDisabled` を使う。

```tsx
// ✅ Correct
<Button isDisabled>確定</Button>
<Input isDisabled placeholder="無効状態" />

// ❌ Wrong — disabled 属性を直接使わない
<Button disabled>確定</Button>
```

HTML 標準の `disabled` も互換のため受け付けますが、Sparkle Design のコードでは `isDisabled` に統一します。

> **注意**: 全コンポーネントが `isDisabled` を持つわけではない（例: `RadioItem` / `Switch` / `SelectTrigger` は HTML 標準の `disabled` のみを受け付け、`isDisabled` を渡すと型エラーになる）。各コンポーネントの型定義を確認すること。

### Button の prefixIcon / suffixIcon に JSX を渡さない

```tsx
// ✅ Correct — 文字列でアイコン名を渡す
<Button prefixIcon="bolt">アクション</Button>

// ❌ Wrong — JSX を渡さない
<Button prefixIcon={<Icon icon="bolt" size={4} />}>アクション</Button>
```

### Icon の children にテキストを渡さない

```tsx
// ✅ Correct — icon prop を使う
<Icon icon="chevron_left" size={4} />

// ❌ Wrong — children にテキストを渡さない
<Icon size={4}>chevron_left</Icon>
```

### Icon を親の色に合わせるときは text-current を付ける

```tsx
// ✅ Correct — Button の asChild ではスロット先に文字色が付くので、Icon は text-current で追随させる
<Button asChild>
  <Link href="/guidelines">
    ガイドラインを確認
    <Icon icon="arrow_forward" className="text-current" />
  </Link>
</Button>

// ❌ Wrong — Icon は既定で text-object-neutral-high を持つため、ボタンの色に関係なく黒いまま
<Button asChild>
  <Link href="/guidelines">
    ガイドラインを確認
    <Icon icon="arrow_forward" />
  </Link>
</Button>
```

sparkle-design 2.0 から Icon は既定色（`text-object-neutral-high`）を持ち、親の文字色を継承しない。色付きの親（Button の asChild のスロット先・Link・`text-*` を付けた要素）に合わせるなら `className="text-current"` を付ける。

### Select をフォームで使うときは FormControl で SelectTrigger を包む

```tsx
// ✅ Correct — FormControl は SelectTrigger を包む
<FormItem>
  <FormHeader label="プラン" />
  <Select value={field.value} onValueChange={field.onChange}>
    <FormControl>
      <SelectTrigger>
        <SelectValue placeholder="選択してください" />
      </SelectTrigger>
    </FormControl>
    <SelectContent>
      <SelectItem value="free">Free</SelectItem>
    </SelectContent>
  </Select>
</FormItem>

// ❌ Wrong — Select のルートを FormControl で包まない
<FormControl>
  <Select value={field.value} onValueChange={field.onChange}>
    <SelectTrigger>…</SelectTrigger>
    <SelectContent>…</SelectContent>
  </Select>
</FormControl>
```

`FormControl` は Slot で `id` / `aria-describedby` / `aria-invalid` を直下の子に渡す。`Select` のルートは DOM を持たないので id がどこにも付かず、`FormHeader` の `<label for>` が何も指さない（ラベルを押してもフォーカスせず、読み上げでも関連が伝わらない）。

### 単一選択を role="radio" で手組みしない

```tsx
// ✅ Correct — 選択肢が少なく常に 1 つ選ばれている
<Radio aria-label="サイズ" value={value} onValueChange={setValue}>
  <RadioItem value="sm" label="小" />
  <RadioItem value="md" label="中" />
</Radio>

// ✅ Correct — 選択肢が多い・表示スペースが狭い
<Select value={value} onValueChange={setValue}>…</Select>

// ❌ Wrong — button に role="radio" を付けて手組みしない
<div role="radiogroup">
  <button type="button" role="radio" aria-checked={value === "sm"}>小</button>
  <button type="button" role="radio" aria-checked={value === "md"}>中</button>
</div>
```

単一選択は `Radio` / `Select` / sparkle-design-internal の `SegmentedControl`（2〜5 個の切り替え）から選ぶ。手組みの `role="radio"` は矢印キーでの移動や `aria-checked` の同期を自前で実装することになり、漏れやすい。グループには見えるラベル（`FormHeader` など）か `aria-label` / `aria-labelledby` で名前を付ける。

### メニュー・ダイアログ・タブなどのロールを手書きしない

```tsx
// ✅ Correct — 部品を使えば、キーボード操作とロールが最初から揃っている
<Tabs defaultValue="overview">
  <TabsList>
    <TabsTrigger value="overview">概要</TabsTrigger>
    <TabsTrigger value="settings">設定</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">…</TabsContent>
</Tabs>

// ❌ Wrong — role を書いただけでは矢印キーでの移動も aria-selected の同期も付かない
<div role="tablist">
  <button role="tab" aria-selected={tab === "overview"}>概要</button>
  <button role="tab" aria-selected={tab === "settings"}>設定</button>
</div>
```

`role="listbox"` / `"menu"` / `"dialog"` / `"tablist"` / `"switch"` / `"slider"` / `"checkbox"` / `"tree"` などを素の要素に書くと、そのロールが約束するキーボード操作（矢印キー・Esc・フォーカストラップなど）と状態の同期を自前で実装することになる。`role=` を手書きしたくなったら、まず既存の部品を見落としていないか確かめる。

| ロール | 使う部品 |
|---|---|
| `listbox` / `option` / `combobox` | `Select`（複数をチップで見せるなら internal の `InputChip`） |
| `menu` / `menuitem` など | internal の `Menu`（Radix DropdownMenu） |
| `dialog` / `alertdialog` | `Modal` / `Dialog`、internal の `ConfirmDialog` / `Drawer` / `SidePanel` / `Popover` |
| `tablist` / `tab` / `tabpanel` | `Tabs`（縦なら internal の `VerticalTabs`） |
| `switch` / `slider` / `checkbox` | `Switch` / `Slider` / `Checkbox` |

`role="radio"` / `"radiogroup"` は `handwritten-radio-role` が扱う。絞り込みつきの候補リストやツリーのように Sparkle にも Radix にも部品が無いものは、WAI-ARIA APG のパターンに沿って組み、`// sparkle-disable-next-line handwritten-widget-role` で理由を残す。

### フォームのエラー表示は FormErrorMessage を使う

```tsx
// ✅ Correct — エラー文が入力欄の aria-describedby から指され、入力欄に aria-invalid が付く（Form / FormField の内側）
<FormItem>
  <FormHeader label="招待コード" />
  <FormControl>
    <Input {...field} isInvalid={fieldState.invalid} />
  </FormControl>
  <FormErrorMessage />
</FormItem>

// ❌ Wrong — Icon と negative 色でエラー表示を手組みしない
<span className="flex items-center gap-1 text-text-negative-enabled">
  <Icon icon="error" size={3} />
  コードが見つかりません
</span>
```

手組みのエラー表示は見た目が同じでも入力欄との関連が無く、スクリーンリーダーではどの欄のエラーかが伝わらない。入力欄に紐づかないエラーは `InlineMessage` を使う。

`FormErrorMessage` などの Form の部品は react-hook-form の `Form` / `FormField` の内側でだけ動く（コンテキストが無いと実行時エラーになる）。react-hook-form を使わないフォームでは、エラー文に id を付けて入力欄の `aria-describedby` から指し、入力欄に `aria-invalid` を付ける。

### Toast は sonner ではなく sparkle-design/toast から使う

```tsx
// ✅ Correct
import { Toaster, toast } from "sparkle-design/toast";

<Toaster />
<Button onClick={() => toast({ description: "保存しました" })}>保存</Button>

// ❌ Wrong — sonner を直接使うと Sparkle の Toast の見た目（閉じるボタンなど）が外れる
import { Toaster, toast } from "sonner";

<Toaster />
<Button onClick={() => toast("保存しました")}>保存</Button>
```

`sparkle-design/toast` は `Toaster` と `toast()` を出していて、sonner は sparkle-design の
dependencies に入っている。**利用側で sonner を import する必要も、依存に足す必要もない。**
「sonner が依存に無いので Toast が使えない」と判断して InlineMessage などで代用しないこと。
shadcn registry で Toast を入れた場合は、コピーされた `components/ui/toast` から import する（その実装が sonner を使うので、その場合は sonner の依存が要る）。

Sparkle の `toast` はオブジェクト（`title` / `description` / `isCloseTrigger` / `duration` など）を受け取る。
sonner の `toast("…")` や `toast.success(…)` の書き方は使えないので、成功・失敗は文面で伝える。

### 旧セマンティックカラーではなく用途別トークンを使う

新体系は「用途 × 意味 × 強度 × **状態**」で、状態がトークン名に内包される。
そのため**同じ旧クラスでも文脈によって移行先が変わる**。

| if（状況） | then（移行先） |
|---|---|
| 通常状態の背景に `bg-primary-600` | `bg-surface-primary-high-enabled` |
| hover の背景に `hover:bg-primary-700` | `hover:bg-surface-primary-high-hover` |
| variant 接頭辞なしで `bg-primary-200` | **自動変換しない**（`surface-primary-high-disabled` と `surface-primary-middle-active` のどちらか判断が要る） |
| 文字色に `text-primary-600` | `text-text-primary-enabled` |
| 枠線に `border-primary-300` | `border-border-primary-high` |
| アイコン色に `fill-primary-600` | `fill-object-primary-enabled` |

`secondary` は `neutral` に統合された。ユーティリティ接頭辞がそのまま用途に対応する
（`bg-` → surface / `text-` → text / `border-`・`divide-`・`outline-`・`ring-` → border / `fill-`・`stroke-` → object）。

判断が付かないときは推測で置換せず、Figma の該当箇所を確認する。

### Tailwind 既定パレットの色をそのまま使わない

```tsx
// ✅ Correct — 用途別セマンティックトークンを使う
<main className="bg-surface-base-100">
  <h1 className="character-6-bold-pro text-text-negative-enabled">認証エラー</h1>
</main>

// ❌ Wrong — Tailwind 既定パレットの色を直接指定する
<main className="bg-gray-50">
  <h1 className="character-6-bold-pro text-red-600">認証エラー</h1>
</main>
```

Sparkle のプリミティブは Tailwind の同名変数をそのまま参照しているため
（`--color-negative-600: var(--color-red-600)`）、`gray` / `red` / `green` / `yellow` / `blue`
の 5 系統は**置き換えても値が変わらない**。それ以外（`slate` / `zinc` / `emerald` …）は
色味が変わるので、移行先は候補として提示するだけで自動変換はしない。

| if（状況） | then（移行先） |
|---|---|
| 背景に `bg-gray-100` | `bg-surface-base-100`（ページ地の専用トークン） |
| 文字色に `text-red-600` | `text-text-negative-enabled` |
| 枠線に `border-gray-200` | `border-border-neutral-*` |
| アイコン色に `fill-red-600` | `fill-object-negative-enabled` |
| `bg-blue-600` | ブランド色なら `surface-primary-*`、状態表示なら `surface-info-*`。**Figma を見て決める** |
| `text-purple-500` など対応する意味が無い色 | 用途から選び直す。装飾用の面なら `bg-surface-accent-1` 〜 `3` |

`surface-base-*` は `0` / `100` / `200` の 3 段しか無い。`bg-gray-50` のように対応する
段が無いレベルは `surface-neutral-*` 側に案内される。**移行先は check の出力に従うこと**
（この表は用途の考え方を示すもので、レベルごとの対応はコマンドが出す）。

`text-neutral-*` は Sparkle の旧セマンティック層と同名なので、このルールではなく
`legacy-color-token` が扱う（同じ箇所を二重に報告しないため）。

このルールは **Sparkle を使っているファイルにだけ**適用される（Sparkle からの import か
`character-*` の使用がある場合）。素の React コードや、Sparkle と無関係なユーティリティは対象外。

検査対象は `.js` / `.jsx` / `.ts` / `.tsx` のみで、**`.css` の `@apply` は見ていない**
（`legacy-color-token` は `.css` も見るので、そちらとは対象範囲が違う）。CSS 側に
Tailwind 既定パレットの色が残っていないかは手で確認すること。

### 色はユーティリティの用途に合ったものを使う

```tsx
// ✅ Correct — 進捗バーの塗りは面の色
<div className="h-2 rounded-round bg-surface-base-200">
  <div className="h-2 rounded-round bg-surface-primary-high-enabled" />
</div>

// ❌ Wrong — 枠線用の色を面に流用する
<div className="h-2 rounded-round bg-surface-base-200">
  <div className="h-2 rounded-round bg-border-primary-high" />
</div>
```

セマンティックカラーは「用途 × 意味 × 強度 × 状態」で名前が付いていて、用途（`surface` / `text` /
`border` / `object`）がそのまま使い道を表す。Tailwind の theme color として登録されているので
**別の用途の名前もどのユーティリティからでも書けてしまう**が、用途が違う色は強度の段や状態の有無が
揃っておらず、テーマを変えたときに意図しない色になる。

| ユーティリティ | 使う色の用途 | 警告する例 |
|---|---|---|
| `bg-*` | `surface-*`（図形の塗りなら `object-*`） | `bg-border-*` / `bg-text-*` / `bg-divider-*` |
| `text-*` / `placeholder-*` | `text-*`（アイコンなら `object-*`） | `text-surface-*` / `text-border-*` |
| `border-*` / `divide-*` / `outline-*` / `ring-*` | `border-*`（Checkbox のような操作部品の外枠は `object-*`） | `border-surface-*` / `border-text-*` |
| `ring-offset-*` | `surface-*`（隙間に見える背景の色） | `ring-offset-text-*` |
| `fill-*` / `stroke-*` | `object-*`（Tooltip の矢印のように面の一部なら `surface-*`） | `fill-border-*` / `stroke-text-*` |

1〜2px の線を背景で描くとき（`h-px` / `w-0.5` / `h-[2px]` が同じ className にある）は、
`bg-border-*` を使ってよい（Divider や Stepper の連結線と同じ書き方）。太さを別の文字列に
書いていると線と判定できないので、その場合は `sparkle-disable-next-line semantic-color-usage-mismatch` で外す。
枠線系からの `divider-*` は旧トークンとして `legacy-color-token` が扱う。

強度・状態の語は用途ごとに体系が違う（`border-primary-high` に対応する面は
`surface-primary-high-enabled`）。接頭辞だけ付け替えず、Figma で該当する色を確認する。

検査するのはユーティリティクラス（`.css` の `@apply` を含む）だけで、`bg-[var(--color-border-primary-high)]`
のような arbitrary value や、CSS の `background-color: var(--color-border-*)` は見ていない。

### 旧セマンティックカラーの CSS 変数を直接参照しない

```tsx
// ✅ Correct
<div className="ring-2 ring-[var(--color-border-ring)] ring-offset-2" />

// ❌ Wrong — beta 終了時に削除される旧トークン
<div className="ring-2 ring-[var(--color-ring-normal)] ring-offset-2" />
```

フォーカスリングの `--color-ring-normal` は `--color-border-ring`（blue/700 固定）に移行する。
`--color-primary-600` のようなスケール付きの旧変数は、変数名だけでは用途
（surface / text / border / object）が決まらないため**自動変換しない**。

### 削除予定の後方互換エイリアスを直接参照しない

```tsx
// ✅ Correct
<div className="rounded-[var(--radius-container)]" />

// ❌ Wrong — beta 終了時に削除され、角丸がサイレントに消える
<div className="rounded-[var(--radius-halfModal)]" />
```

Figma の `Borders: Semantics` で `halfModal` は `container` にリネームされた。
`--radius-halfModal` は beta 期間だけのエイリアスで、消えても CSS としては
有効なまま（値が空になるだけ）なので**ビルドエラーにならずに角丸だけが失われる**。

### 余白は Figma の Spacing: Primitives のステップだけ使う

Figma の余白は 17 段（0 / 2 / 4 / 6 / 8 / 12 / 16 / 20 / 24 / 32 / 40 / 48 / 56 / 72 / 88 / 104 / 120 px）。
Tailwind の 1 ステップは 4px なので、`p-4` = 16px、`p-6` = 24px が対応する。

```tsx
// ✅ Correct — 6=24px / 4=16px / 8=32px はいずれもスケール上にある
<div className="p-6 gap-4 mt-8" />

// ❌ Wrong — 7 は 28px。24px と 32px の間にステップは無い
<div className="p-7" />
```

**Tailwind の数字と Figma の数字は一致しない。** Figma の `padding/16` は 16px、
Tailwind の `p-16` は 64px で 4 倍違う。Figma の値を見て同じ数字を書かないこと。

| Figma | px | Tailwind |
|---|---|---|
| `padding/8` | 8px | `p-2` |
| `padding/16` | 16px | `p-4` |
| `padding/24` | 24px | `p-6` |
| `padding/120` | 120px | `p-30` |

このスケールは **CSS 変数として出力されていない**。`--spacing-16` のような
名前付きキーを定義すると Tailwind の `p-16` がその値に差し替わり、
既存コードの余白がビルドも警告も通ったまま変わってしまうため。
だから「変数を使う」ではなく「使ってよい値を守る」という形の制約になっている。

デザイン上どうしてもスケール外の値が要る場合は、Figma 側にステップを追加するのが本筋。
個別に外すなら `sparkle-disable-next-line use-figma-spacing-scale` を使う。

---

## Best Practices

### Component Usage

1. **Use semantic HTML** - Components render appropriate HTML elements
2. **Provide labels** - Always label interactive elements
3. **Handle loading states** - Use `isLoading` prop for async actions
4. **Handle errors** - Provide error feedback to users
5. **Test accessibility** - Verify keyboard and screen reader support

### Styling

1. **Use Tailwind utilities** - Leverage Tailwind for custom styling
2. **Don't override base styles** - Extend with `className` prop
3. **Maintain contrast** - Ensure readable text and visible focus
4. **Test responsiveness** - Verify layouts on different screen sizes

### Performance

1. **Import components selectively** - Only import what you need
2. **Use lazy loading** - Load heavy components on demand
3. **Optimize images** - Use appropriate formats and sizes
4. **Monitor bundle size** - Keep an eye on component overhead

---

## Resources

- **Official Documentation:** https://sparkle-design.goodpatch.com/
- **shadcn/ui Documentation:** https://ui.shadcn.com/docs
- **Tailwind CSS Documentation:** https://tailwindcss.com/docs
- **Radix UI Documentation:** https://www.radix-ui.com/
- **Material Symbols:** https://fonts.google.com/icons
- **WAI-ARIA Practices:** https://www.w3.org/WAI/ARIA/apg/
