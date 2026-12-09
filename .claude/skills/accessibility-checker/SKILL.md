---
name: accessibility-checker
license: Apache-2.0
description: >
  WCAG 準拠のアクセシビリティチェックをチェックリスト駆動で実行するスキル。
  コンポーネント・ページ・PR に対して Pass/Fail/N/A/Needs review の構造化レポートを
  生成し、エビデンスと修正案を提示する。
  「アクセシビリティチェック」「a11y チェック」「WCAG をチェック」「a11y レビュー」
  「アクセシビリティ監査」「WCAG 準拠確認」「アクセシビリティレポート」への言及、
  または PR やコンポーネントのアクセシビリティレビュー依頼で発動する。
  English: "check accessibility", "a11y audit", "a11y check", "WCAG review",
  "accessibility report", "screen reader test", "review for a11y",
  "review this PR for accessibility", "axe audit"
user-invocable: true
---

# Accessibility Checker

## Overview

Run consistent accessibility reviews driven by a CSV checklist, producing verifiable reports with:

- **Results** per checklist item: Pass / Fail / N/A / Needs review
- **Evidence**: File paths, code snippets, story names, URLs, reproduction steps
- **Fixes**: Concrete, actionable changes with implementation details

This skill works with PR diffs, partial context, or full component reviews.

---

## Quick Start

スクリプトは対象リポジトリのルートから、スキル内のパスを指定して実行する。下の例はスキルが `.claude/skills/accessibility-checker/` にある前提なので、プラグインなどで別の場所に入っているときは、そのディレクトリに読み替える。`--output` などの引数は対象リポジトリのルートからの相対パス。

```bash
# Quick static check of a component
python .claude/skills/accessibility-checker/scripts/check_component.py src/components/ui/button/

# Draft a report from the checklist
python .claude/skills/accessibility-checker/scripts/generate_report.py --component button --output docs/pr/button-a11y-review.md
```

The scripts only do basic static analysis and drafting. Read the code and stories for each checklist item, then fill in the report with findings and action items.

---

## Required Inputs

### 1. Scope (What to Check)

- Component(s): `src/components/ui/button/`
- Page(s): `src/app/dashboard/`
- Storybook story(ies): Specific stories or all stories
- PR/branch: GitHub PR number or branch name
- File list: Specific files to review

### 2. Checklist CSV

- **Default location**: `assets/checklist.csv`
- **Format**: Japanese headers (automatically mapped)
- **Columns**:
  - `達成基準` → Success criterion ID (e.g., `2.4.7`)
  - `項目` → Check name/category
  - `レベル` → WCAG level (`A` / `AA` / `AAA`)
  - `確認ポイント` → What to verify
  - `単体チェック可否` → Component-level feasibility
  - `Reactでの実装例` → Implementation hints
  - `デザインチェック可否` → Design review feasibility
  - `備考` → Additional notes

If the checklist is missing or unclear, ask the user for its location and column meanings. If you or the user edited the CSV (or use a different one), validate it before the review:

```bash
python .claude/skills/accessibility-checker/scripts/validate_checklist_csv.py .claude/skills/accessibility-checker/assets/checklist.csv
```

---

## Intended Usage

### 1. Review

Run checklist against target (PR / story / page / component) and produce structured findings report.

### 2. Component-by-Component

Review each component/story, focusing on applicability and evidence collection.

### 3. Fix

Apply minimal, safe code changes per component, then re-check affected items: 該当するチェックリスト項目を再判定し、プロジェクトの lint / test を実行して、結果をレポートの「テスト / 検証」に記録する。

> **Fix は既定の動作ではない**
>
> このスキルの既定の成果物は、レポート（下の Workflow の "Generate Report"、`references/workflow.md` の "3. Review"）まで。a11y の指摘は公開 API や見た目に波及しやすく、ユーザーが範囲を選ばないまま直すと、意図しない変更がレビューに紛れ込むため。コードの書き換え（`workflow.md` の "4. Fixes"）は次を満たしたときだけ行う。ステップ番号は SKILL.md と `workflow.md` で振り方が違うので、止まる位置は名前で判断する。
>
> - ユーザーが「直して」「修正して」と明示的に依頼した場合に限る。「a11y チェックして」「レビューして」は修正の承認ではない
> - 修正に入る前に、Fail / Needs review の一覧を提示し、どれを直すかユーザーに選んでもらう
> - 触るのは選ばれた対象のスコープ内だけ。レビュー中に見つけた別コンポーネントや別ファイルの問題は、直さずレポートの「フォローアップ候補」に積む
> - Fail の指摘が正しくても、修正が公開 API の変更（props の削除・リネーム・挙動変更）を伴う場合は実装せず提案に留める（[references/project-policy.md](references/project-policy.md) の段階的な deprecate の方針）
>
> English: Reporting is the default deliverable. Only modify code when the user explicitly asks for
> fixes, and only within the scope they approved — never fix everything you found on your own initiative.

---

## Workflow

For detailed workflow (including status updates), see:
- **[references/workflow.md](references/workflow.md)** - Step-by-step procedures
- **[references/project-policy.md](references/project-policy.md)** - Project-specific policies (Figma-guaranteed color/contrast, progressive deprecation of risky APIs)

### Quick Workflow Summary

#### Step 1: Confirm Scope

- **Ask or infer**: What artifacts are in scope?
- **PR**: Prioritize changed UI surfaces and related stories/tests
- **Storybook**: Use as primary evidence source
- **Code only**: Provide best-effort review, mark unverifiable as Needs review

#### Step 2: Execute Checks

For each checklist item:

1. **Determine applicability**: If item doesn't apply, mark **N/A** with reason
2. **When failing**:
   - Capture evidence (location, problem, manifestation)
   - Propose fix with minimal, safe changes
3. **When passing**:
   - Record evidence briefly (what was checked)

Color/contrast criteria (1.4.1 / 1.4.3 / 1.4.11) follow [references/project-policy.md](references/project-policy.md): Pass by default as design-system guaranteed, Needs review when tokens are deviated from.

**Do not claim** tools or tests were executed unless they actually were. If unverifiable, use **Needs review**.

#### Step 3: Generate Report

レポートは対象リポジトリのルートの `docs/pr/<component>-a11y-review.md` に書き出す（例: `button-a11y-review.md`、`segmented-control-a11y-review.md`）。既存のレポートと同じ場所に置くと、比較と `export_summary.py` での集計ができるため。スキル内の `examples/` はテンプレート置き場で、成果物の保存先ではない。同名のレポートがあれば上書き更新する（履歴は git log で追える）。

下の Report structure の 8 セクションに沿って書く（既存レポート `docs/pr/tabs-a11y-review.md` 等と同じ構成）。`examples/` のテンプレートや `scripts/generate_report.py` の出力は下書きの起点として使ってよいが、最終形は Report structure に合わせる。

```bash
# テンプレートから始める場合の例（対象リポジトリのルートで実行することを想定）
cp .claude/skills/accessibility-checker/examples/component-report.md docs/pr/button-a11y-review.md
```

**Report structure**:
1. **対象 / Target**: コンポーネント名 + 関連ファイル + レビュー契機
2. **参照したチェックリスト / 方針**: checklist パス + project policy + 使っている primitive（Radix 等）が自動提供する ARIA
3. **チェック結果**: ID / 項目 / Level / 確認ポイント / Result / Evidence / Fix / Notes の 7 列テーブル（`assets/checklist.csv` の全項目）。最後の `Fix / Notes` は 1 列で、列名は既存レポート（`docs/pr/tabs-a11y-review.md` 等）に合わせる
4. **Summary**: Pass / Fail / Needs review / N/A の件数
5. **対応内容**: Fail / Needs review への対処方針
6. **Regression 確認**（refactor 後のレビューの場合）: 変更前後の挙動差分
7. **テスト / 検証**: 関連テスト件数と内容
8. **フォローアップ候補**: 後続で確認したい事項

---

## Automated Tools

### Generate Report

```bash
# Full report from checklist
python .claude/skills/accessibility-checker/scripts/generate_report.py --checklist .claude/skills/accessibility-checker/assets/checklist.csv

# Component-specific report
python .claude/skills/accessibility-checker/scripts/generate_report.py --component button --output docs/pr/button-a11y-review.md

# Use custom template
python .claude/skills/accessibility-checker/scripts/generate_report.py --template .claude/skills/accessibility-checker/examples/component-report.md
```

### Quick Component Check

```bash
# Check component directory
python .claude/skills/accessibility-checker/scripts/check_component.py src/components/ui/button/

# Check specific file with verbose output
python .claude/skills/accessibility-checker/scripts/check_component.py src/components/ui/button/index.tsx --verbose
```

### Export Summary

For README status updates (see "6. Status Updates" in `references/workflow.md`):

```bash
# Export from docs/pr/ where reports live
python .claude/skills/accessibility-checker/scripts/export_summary.py --reports docs/pr/

# Export to file
python .claude/skills/accessibility-checker/scripts/export_summary.py --reports docs/pr/ --output summary.md
```

### Validate Checklist

```bash
# Validate CSV structure (when the checklist was edited or replaced)
python .claude/skills/accessibility-checker/scripts/validate_checklist_csv.py .claude/skills/accessibility-checker/assets/checklist.csv
```

---

## Output Format

### Findings Table

Report structure の「チェック結果」と同じ 7 列で書く。

| ID | 項目 | Level | 確認ポイント | Result | Evidence | Fix / Notes |
|---:|------|-------|--------------|--------|----------|-------------|
| 1.1.1 | Non-text Content | A | Icons have text alternatives | Pass | `button.tsx:42`, has aria-label | - |
| 2.1.1 | Keyboard | A | Keyboard accessible | Fail | No onKeyDown for custom div | Add keyboard handler |
| 2.4.7 | Focus Visible | AA | Focus indicator visible | Pass | `:focus-visible` styles present | - |
| 4.1.2 | Name, Role, Value | A | Accessible name provided | Needs review | Cannot verify without running | Check with screen reader |

---

## Guardrails

- **Prefer correctness over completeness**: "Needs review" is acceptable; flagging uncertainty is better than guessing
- **Don't invent evidence**: No fake audits or tool outputs. Every Pass/Fail needs concrete evidence
- **Avoid long WCAG explanations**: Keep it checklist-driven
- **Be specific**: Provide file paths, line numbers, concrete fixes
- **Verify assumptions**: Check actual code, don't assume

---

## References and Bundled Resources

Load references only when the review needs them:

- **[references/workflow.md](references/workflow.md)** - Detailed operational procedures (review → fix → verify → status update)
- **[references/project-policy.md](references/project-policy.md)** - Sparkle-design specific policies
- **[references/wcag-quick-reference.md](references/wcag-quick-reference.md)** - WCAG 2.1/2.2 criteria with React examples (when checking a specific criterion)
- **[references/common-violations.md](references/common-violations.md)** - Top 10 violations and fixes (when an issue is found)
- **[references/testing-guidelines.md](references/testing-guidelines.md)** - Automated and manual testing approaches (when deciding how to verify)
- **`assets/checklist.csv`**: Project checklist (Japanese headers, auto-mapped)
- **`scripts/`**: `check_component.py` (quick static analysis), `generate_report.py` (report drafting), `export_summary.py` (summary for README updates), `validate_checklist_csv.py` (CSV validation)
- **`examples/`**: Report templates — [component-report.md](examples/component-report.md) (detailed component review), [pr-review-summary.md](examples/pr-review-summary.md) (PR accessibility review), [status-update.md](examples/status-update.md) (README status updates)
