#!/bin/sh
# Regenerate web/admetric-core.js from the MoonBit core.
# Requires the MoonBit toolchain (moon) on PATH.
set -e
cd "$(dirname "$0")/.."
moon build --target js --release cmd/web
{
  echo "// AdMetric Guard core, compiled from MoonBit (cmd/web) with: moon build --target js --release cmd/web"
  echo "// Do not edit by hand; regenerate with web/build.sh. Registers globalThis.__admetricAnalyze(csvText) -> JSON string."
  cat _build/js/release/build/cmd/web/web.js
} > web/admetric-core.js
echo "web/admetric-core.js regenerated"
