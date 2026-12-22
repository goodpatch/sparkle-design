<!-- docs/ai-instructions/context.md から生成。直接編集せず、元を直して make ai-instructions を実行する -->

# Sparkle Design

React component library published as `sparkle-design` on npm and as a shadcn registry. The product is `src/components/ui/`; the Next.js app in `src/app/` only redirects to Storybook and serves the registry.

## Things the code does not tell you

- **Two release lines**: `main` is 2.x (React 19). 1.x for React 18 lives on the `v1` branch and is maintenance-only (see "npm Releases" below)
- **Generated, do not edit by hand**: `public/r/` and `registry.json` (built by `make registry`, git-ignored), `src/app/sparkle-design.css` (built from `sparkle.config.json` by `pnpm build:css`), and the AI tool files listed under "AI Instruction Files"
- **`./scripts/setup.sh` needs a component that exists in shadcn/ui**: it scaffolds by running `shadcn add`

## Read When Needed

- `docs/ai-instructions/development.md` – changing component code
- `docs/ai-instructions/testing.md` – writing or fixing tests
- `docs/ai-instructions/comment-style.md` – writing JSDoc or comments
- `docs/ai-instructions/new-component.md` – adding a component

## Commit and Branch Standards

### Commit Message Rules
- **Language**: Japanese required
- **Format**: Emoji prefix + Conventional Commit format
- **Structure**: Title, blank line, bullet list of changes
- **Reference**: `.github/copilot-commit-message-instructions.md`

### Branch Naming Convention
- **Allowed characters**: English letters, digits, dots, hyphens, underscores, plus a single `/` used only as a separator between a category prefix and name
- **Pattern**: `feature/component-name`, `fix/issue-description`, `chore/update-deps`, etc.

### Quality Checks (Required before commit)
```bash
pnpm lint      # ESLint checks
pnpm format    # Prettier formatting
pnpm test      # Component tests
```

### Git Safety Rules
- **Never amend + force-push**: address review feedback and mistakes with new commits
- **No direct push to `main`**: always go through a PR (admin merge required)
- **PR merges use normal merge (`--merge`)**: never squash-merge (squashing loses commits)
- **Update the lockfile whenever `package.json` changes**: CI runs `pnpm install --frozen-lockfile` and will fail otherwise
- **Use the pinned toolchain**: the Node.js and pnpm versions in `.tool-versions` (newer pnpm majors can rewrite the lockfile)

### npm Releases Use Staged Publishing via OIDC
npm removes direct publishing with granular access tokens in January 2027. CI authenticates with **trusted publishing (GitHub Actions OIDC, no token)** and only **stages** releases:

1. `gh workflow run "Publish to npm" --ref main` stages the version (not public yet; dist-tag is fixed at stage time). `--ref` takes a branch or tag, not a SHA
2. A maintainer approves with 2FA: `npx -y npm@11.21.0 stage approve <stage-id> --registry=https://registry.npmjs.org` (2FA is completed in the browser via web auth; do not add `--otp`) — **agents never run this**
3. After it is public: `gh workflow run "Publish GitHub Release" -f ref=<commit shown in the stage Summary>` creates the tag and GitHub Release

**1.x is a deprecated maintenance line for React 18** on the `v1` branch: bug and security fixes, plus token/style updates needed to stay compatible with the latest sparkle-design-cli (the CLI is never pinned, so 1.x must follow its tokens). No new features or React 19-only code (ref-as-prop). Release CLI token changes to `latest` only after 1.x has followed them. Backport with `git cherry-pick -x` into a PR based on `v1`, and stage with `gh workflow run "Publish to npm" --ref v1` (published under `latest-1` once 2.x is `latest`).

The npm trusted publisher allows **stage only** (`npm trust github sparkle-design --repository goodpatch/sparkle-design --file publish.yml --allow-stage-publish --registry=https://registry.npmjs.org`). See `.claude/skills/release-sparkle-design/SKILL.md`.

### Irreversible Operations Are Blocked by a Hook
`scripts/hooks/irreversible-ops-guard.sh` (a PreToolUse hook wired in `.claude/settings.json`) blocks:

- `npm/pnpm/yarn/bun publish` (an enabled `--dry-run` passes), `unpublish`, `deprecate`, `npm stage approve` / `reject` (also when run through `npx npm@…`)
- `gh pr merge`, `gh release create/delete`, `gh repo create/delete/archive`, publish / release workflows
- Release tag pushes, `--tags`, force pushes (including a `+` refspec), and remote ref deletion (`--delete` / `:ref`)

It also looks inside command substitutions (`$(...)`) and `bash -c "..."`, so those are not a way around it.

- These run **only when the user names the operation**. A broad "release it" / "go ahead" is not approval.
- Once instructed, re-run with `SPARKLE_CONFIRM=1` **in front of that command**. Adding that prefix without an instruction defeats the guard.
- An inherited/exported `SPARKLE_CONFIRM=1` is deliberately ignored — approval is per command, not per session.
- Agents without hook support must follow the same rule — the hook is a backstop, not the rule itself.
- Tests: `pnpm test:hooks`

## AI Instruction Files

`docs/ai-instructions/` is the source. After editing it, run `make ai-instructions` to regenerate `AGENTS.md` (`CLAUDE.md` and `GEMINI.md` are symlinks to it), `.github/instructions/`, `.cursor/rules/`, and `.cursorrules`. Do not edit those directly.
