#!/bin/bash
# Storybook と shadcn レジストリをビルドし、Cloudflare Workers の静的アセットとしてデプロイする。
# Vercel のビルド（vercel.json の buildCommand）と同じものを作り、Next.js は使わない。
#
#   ./scripts/deploy-cloudflare.sh                 # ビルドしてデプロイ（main では止める）
#   ./scripts/deploy-cloudflare.sh --dry-run       # ビルドして中身を確かめるだけ
#   ./scripts/deploy-cloudflare.sh --preview main  # ビルドして、デプロイせずに版を別名 main で上げる
#
# 手元では Cloudflare の会社アカウントでログインした wrangler を使う（devDependencies には入れない）。
# デプロイは v1 ブランチの同名スクリプトが、v1 への push で .github/workflows/cloudflare-deploy.yml から行う。
# main への push では、同じ workflow が 2.x の版を別名 main で上げる（https://main-sparkle-design-storybook.<サブドメイン>.workers.dev）。
# en: Build Storybook + registry and deploy them as Workers static assets.
set -euo pipefail

USAGE="使い方: $0 [--dry-run | --preview <別名>]"
DRY_RUN=0
ALIAS=""
case "${1:-}" in
  "") ;;
  --dry-run) DRY_RUN=1 ;;
  --preview)
    ALIAS="${2:-}"
    # URL のホスト名の先頭になるので、英小文字・数字・ハイフンだけ
    if ! [[ "$ALIAS" =~ ^[a-z0-9]([a-z0-9-]{0,30}[a-z0-9])?$ ]]; then
      echo "$USAGE" >&2
      exit 2
    fi
    shift
    ;;
  *)
    echo "$USAGE" >&2
    exit 2
    ;;
esac
if [ "$#" -gt 1 ]; then
  echo "$USAGE" >&2
  exit 2
fi

cd "$(dirname "$0")/.."

# 本番の Worker には利用者に出している 1.x（v1 ブランチ）を載せる。main からは中身の確認（--dry-run）と別名の版（--preview）だけにする
if [ "$DRY_RUN" = 0 ] && [ -z "$ALIAS" ]; then
  echo "❌ Worker sparkle-design-storybook へは v1 ブランチから出します（main からは --dry-run か --preview だけ）" >&2
  exit 1
fi
WRANGLER="npx --yes wrangler@4.158.0"
OUT=.cloudflare-assets

# scripts/build-registry-vercel.sh と同じ手順（最後の lint:fix / format は手元の作業ツリーを書き換えるので外す）
pnpm build:css
node scripts/build-sparkle-design-theme.mjs
node scripts/merge-registry.mjs
# shadcn build は public/r を空にしないので、消したコンポーネントが残らないよう先に消す
rm -rf public/r
pnpm build:registry
mkdir -p public/r
cp registry.json public/r/registry.json
cp src/components/sparkle-design-theme.json public/r/
pnpm run build-storybook

rm -rf "$OUT"
mkdir -p "$OUT"
cp -R public/storybook "$OUT/storybook"
cp -R public/r "$OUT/r"
cp cloudflare/_headers cloudflare/_redirects "$OUT/"

if [ ! -f "$OUT/storybook/index.html" ] || [ ! -f "$OUT/r/registry.json" ]; then
  echo "❌ storybook/index.html か r/registry.json がありません" >&2
  exit 1
fi

if [ "$DRY_RUN" = 1 ]; then
  $WRANGLER deploy --config cloudflare/wrangler.jsonc --dry-run
elif [ -n "$ALIAS" ]; then
  # versions upload は本番の版を替えない。/storybook と /r の本番は v1 のデプロイのまま
  $WRANGLER versions upload --config cloudflare/wrangler.jsonc --preview-alias "$ALIAS"
else
  $WRANGLER deploy --config cloudflare/wrangler.jsonc
fi
