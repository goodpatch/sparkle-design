#!/bin/bash
# Storybook と shadcn レジストリをビルドし、Cloudflare Workers（sparkle-design-storybook）の静的アセットとしてデプロイする。
# Next.js は使わない。
#
#   ./scripts/deploy-cloudflare.sh            # ビルドしてデプロイ
#   ./scripts/deploy-cloudflare.sh --dry-run  # ビルドして中身を確かめるだけ
#
# CI では v1 への push で .github/workflows/cloudflare-deploy.yml が CLOUDFLARE_API_TOKEN と CLOUDFLARE_ACCOUNT_ID を渡して回す。
# 手元では Cloudflare の会社アカウントでログインした wrangler を使う。
set -euo pipefail

case "${1:-}" in
  "") DRY_RUN=0 ;;
  --dry-run) DRY_RUN=1 ;;
  *)
    echo "使い方: $0 [--dry-run]" >&2
    exit 2
    ;;
esac
if [ "$#" -gt 1 ]; then
  echo "使い方: $0 [--dry-run]" >&2
  exit 2
fi

cd "$(dirname "$0")/.."
WRANGLER="npx --yes wrangler@4.158.0"
OUT=.cloudflare-assets

# 1.x のトークンで生成するため CLI の版を固定する（build:css は最新の CLI を使う）
npx --yes sparkle-design-cli@2.2.2 generate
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
else
  $WRANGLER deploy --config cloudflare/wrangler.jsonc
fi
