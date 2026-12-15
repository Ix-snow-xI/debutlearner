#!/usr/bin/env bash
set -euo pipefail

npm run build
npm test

if [ -f scripts/puzzles/validate.mjs ] && [ -f public/puzzles/starter-tactics.json ]; then
  npm run validate-puzzles -- public/puzzles/starter-tactics.json
fi

if [ -f scripts/puzzles/validate.mjs ] && [ -f public/puzzles/5334.json ]; then
  npm run validate-puzzles -- public/puzzles/5334.json
fi

echo "VERIFY_OK"
