---
applyTo: "**/*.tsx,**/*.ts"
---

# Component Development

Existing components are the reference: before writing or changing one, read a similar component in `src/components/ui/` (`button` for variants, `switch` for a Radix wrapper, `select` for controlled / uncontrolled state) and follow its shape.

## Conventions

- **Refs**: accept `ref` as a regular prop (React 19 ref-as-prop). Do not add `React.forwardRef`; only 1.x on the `v1` branch still uses it, for React 18. Type props with `React.ComponentProps<"button">`, which includes `ref`, not `ComponentPropsWithoutRef`
- **Radix**: import from the `radix-ui` meta package (`import { Switch as SwitchPrimitive } from "radix-ui"`), not from `@radix-ui/react-*`
- **Variants**: define them with CVA and derive the prop types from `VariantProps`
- **State**: support both controlled and uncontrolled use. When Radix does not handle it, use `src/lib/use-controllable-state.ts`
- **Buttons**: set `type="button"` unless the button submits a form, because the HTML default is `submit`. Use the native `<button>` so Enter and Space work without a key handler
- **`"use client"`**: add it only when the component needs it, and keep the component's `README.md` in step

## Styling

Use Sparkle Design tokens from `src/app/sparkle-design.css`, not the shadcn/ui defaults. Code taken from shadcn/ui arrives with classes such as `bg-primary`, `text-muted-foreground`, and `text-sm font-medium`; replace them:

```tsx
// Color: <property>-<category>-<role>-<level>-<state>
"bg-surface-primary-high-enabled hover:bg-surface-primary-high-hover text-text-inverse"

// Typography: character-* sets size, weight, line height, and letter spacing together
"character-3-bold-pro"
```

As a design guideline, give controls such as buttons and switches a touch target of at least 24 × 24px. When the visual size is smaller, widen the hit area with a pseudo-element, as `switch` does. WCAG 2.5.8 exempts links inside text and targets with enough spacing, so leave those as they are.

## Accessibility

Prefer the semantic element or Radix primitive over hand-written ARIA. Every control needs an accessible name (visible text, `<label>`, or `aria-label`) and a visible focus state. For a review against WCAG, use the `accessibility-checker` skill.

## Checks

```bash
pnpm lint
pnpm type-check
pnpm test
pnpm format
```
