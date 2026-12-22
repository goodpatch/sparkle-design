---
applyTo: "src/components/ui/**"
---

# 新規コンポーネントの作成

1. `./scripts/setup.sh <component-name>` を実行します（例: `./scripts/setup.sh radio-group`）。shadcn/ui からベースを取り込み、`src/components/ui/<component-name>/` に `index.tsx`・`index.stories.tsx`・`item.json`・`README.md` を作り、`src/index.ts` に export を足します。使えるのは shadcn/ui にある名前だけです
2. `index.tsx` を Sparkle Design の書き方に直します。shadcn/ui の既定のクラスを Sparkle のトークンに置き換え、JSDoc を書きます（`docs/ai-instructions/development.md`、`docs/ai-instructions/comment-style.md`）
3. `item.json` の `description` と依存（`dependencies` / `registryDependencies`）を埋めます
4. Storybook のストーリーと `index.test.tsx` を書きます（`docs/ai-instructions/testing.md`）
5. 新しいコンポーネントの `README.md` の仮の記述（説明、Client / Server Component の別、使い方）を埋めます。`node scripts/generate-readmes.mjs` は全コンポーネントの `README.md` を上書きし、手で足した節も消すので、ここでは使いません
6. `package.json` の `exports` に `./<component-name>` を足します（`./switch` と同じ形）。`setup.sh` は足しません。無いと `sparkle-design/<component-name>` から import できません
7. ルートの `README.md` の「コンポーネント公開状況」に反映します
