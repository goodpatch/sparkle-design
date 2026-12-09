---
name: add-sparkle-component
license: Apache-2.0
description: >
  Sparkle Design の UI コンポーネントを shadcn registry 経由でプロジェクトに追加するスキル。
  パッケージマネージャの自動検出、設定バリデーション、コンポーネントインストール、
  Storybook 統合、CSS セットアップ、トラブルシューティングをカバーする。
  「Sparkle コンポーネントを追加」「sparkle-design のコンポーネントをインストール」
  「@sparkle-design のセットアップ」「コンポーネントをどう追加する」
  「registry の設定」「components.json の設定」への言及で発動する。
  English: "add a sparkle button", "install sparkle-design card",
  "add @sparkle-design/input", "set up components from sparkle registry",
  "how do I install components", "registry setup"
user-invocable: true
---

# Sparkle Design Component Installation

Install Sparkle Design components into a project from the shadcn registry, then make sure they render with Sparkle Design tokens.

## Prerequisites

- `components.json` with the Sparkle Design registry (add it if missing):

  ```json
  {
    "registries": {
      "@sparkle-design": "https://sparkle-design.goodpatch.com/r/{name}.json"
    }
  }
  ```

- `sparkle.config.json` (optional but recommended; it drives the theme CSS)
- Node.js 18.0.0 or higher for consumer projects (sparkle-design itself is developed on Node 22 LTS; the exact patch is pinned in `.tool-versions`)

## Install a Component

Run the line for the project's package manager from the project root. Detect the package manager from the lockfile: `pnpm-lock.yaml` → pnpm, `yarn.lock` → yarn, `bun.lockb` / `bun.lock` → bun, `package-lock.json` or no lockfile → npm.

```bash
pnpm dlx shadcn@latest add @sparkle-design/<component-name>   # pnpm
npx --yes shadcn@latest add @sparkle-design/<component-name>  # npm
yarn dlx shadcn@latest add @sparkle-design/<component-name>   # yarn (Berry / v2+)
bunx shadcn@latest add @sparkle-design/<component-name>       # bun
```

`yarn dlx` exists only in Yarn Berry (v2+). For Yarn Classic (1.x) projects, use the npm line instead. To tell them apart, a `packageManager` pin in `package.json` wins (`yarn@1.x` → Classic, `yarn@2+` → Berry); only without a yarn pin does a `.yarnrc.yml` indicate Berry.

What happens:

- Component files go to the path in the `aliases.ui` field of `components.json` (typically `src/components/ui/<component-name>/index.tsx`)
- Dependencies and related components (Icon, Spinner, etc.) are installed as needed

You do not need to regenerate the theme CSS after adding, removing, or editing components: `sparkle-design.css` only depends on `sparkle.config.json`. To change the theme (primary / font / radius, etc.), use the `change-sparkle-config` skill instead.

### Optional helper scripts

This skill ships Python helpers in its own `scripts/` directory. Paths are relative to the skill directory, so call them with that path from the project root (e.g. `python <skill-dir>/scripts/install_component.py button`). They are a convenience, not a requirement; the commands above do the same thing.

- `install_component.py <component-name> [--path <project>] [--pm pnpm|yarn|bun|npm]` — detects the package manager (including Yarn Classic vs Berry), checks the registry entry, and runs `shadcn add` with a timeout
- `validate_config.py [--path <project>]` — checks `components.json`, `sparkle.config.json`, and the CSS import structure
- `detect_package_manager.py [--path <project>]` — prints `pnpm`, `yarn`, `bun`, or `npm`

## CSS Imports (First Install Only)

`sparkle-design.css` (the single source of truth for theme tokens) is imported by `globals.css`, which is imported by the root layout:

```text
sparkle-design.css  ← SSoT (Single Source of Truth)
      ↑ @import
globals.css         ← Imports sparkle-design.css (Tailwind first, then Sparkle)
      ↑ import
layout.tsx          ← Application entry point
```

For framework-specific setup (Next.js App/Pages Router, Vite, Storybook), see [references/css-structure.md](references/css-structure.md).

## Storybook Story

Stories live next to the component (co-location):

```text
<ui-alias-path>/<component-name>/
├── index.tsx                      # Component
└── <component-name>.stories.tsx   # Story
```

Use the standard pattern: `Meta` + `StoryObj`, `tags: ["autodocs"]`, `argTypes` for `variant`/`size`/`theme`. Material Icons use underscore-separated names (`arrow_forward`, not `arrow-forward`). For the full story template, see [references/sparkle-design-features.md](references/sparkle-design-features.md).

## Done When

`<pm>` is the project's package manager.

- [ ] The component is at the path from `aliases.ui`
- [ ] `git status` / `git diff` shows no existing file was overwritten; if one was, report the diff and let the user decide whether to revert
- [ ] No shadcn/ui defaults such as `text-muted-foreground` / `bg-background` / `font-medium` remain; typography and color use Sparkle Design tokens such as `character-*` / `text-text-*`
- [ ] CSS imports are set up (first install only)
- [ ] The story is created or updated
- [ ] `<pm> run lint` passes (and the type-check script, if the project has one)
- [ ] If the project has `lint:sparkle`, it passes (see below)
- [ ] The component renders in `<pm> run storybook`

## Anti-pattern Guard

If the project has `lint:sparkle`, run it instead of checking anti-patterns by hand. Prefer `lint:sparkle:json`; only if that script does not exist, use `npx --yes sparkle-design-cli check <detected-target> --format json`. Look at both `findings` and `manualReviewReminders`, and read `references/sparkle-design-features.md` only when you need the detailed rule.

If the guard (`lint:sparkle` and the AI guard) is not set up, setting it up belongs to the `setup-sparkle-design` skill (`install-sparkle-design` in the internal environment); point the user there.

## Troubleshooting

**Type errors in stories:**
- Fix import path: `import { Button } from "./"` (import from the component directory)

**Styles not applying:**
- Check CSS import order: Tailwind before Sparkle Design CSS
- Verify `globals.css` imports `sparkle-design.css`

**Looks slightly off when mixed with shadcn/ui:**
- Replace shadcn/ui default classes like `text-muted-foreground`, `bg-background`, `border-border`, `font-medium` with Sparkle Design tokens
- Prefer Sparkle typography classes (`character-*`) over ad-hoc `text-sm` / `leading-*` combinations inside Sparkle components
- Run `pnpm dlx sparkle-design-cli generate` if config was changed

**Component not found:**
- Verify registry URL in `components.json`
- Use `shadcn@latest` for latest CLI version
- Check component name spelling

**Package manager not found:**
- Install the package manager or use `npx` (always available)

**`shadcn add` seems to hang:** it may be waiting for an overwrite confirmation. Run the command in a terminal where you can answer the prompt.

For detailed troubleshooting, see [references/troubleshooting.md](references/troubleshooting.md).

## References

Load these when needed:

- [references/troubleshooting.md](references/troubleshooting.md) — on errors
- [references/sparkle-design-features.md](references/sparkle-design-features.md) — component API, styling, accessibility, anti-patterns
- [references/css-structure.md](references/css-structure.md) — CSS setup for different frameworks

## Related Resources

- [Sparkle Design](https://sparkle-design.goodpatch.com/)
- [shadcn/ui CLI](https://ui.shadcn.com/docs/cli)
