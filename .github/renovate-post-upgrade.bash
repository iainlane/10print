#!/bin/bash
# Post-upgrade task for Renovate (see .github/renovate.json5).
#
# A wrangler bump changes the generated worker-configuration.d.ts, and CI
# checks the generated types are up to date, so the types must be
# regenerated after every dependency update.
#
# Renovate only refreshes the lockfile (`pnpm install --lockfile-only`),
# so node_modules — and the `wrangler` binary — are not present when this
# runs. Install the locked dependencies first, then regenerate the types.

set -euo pipefail

cd "$(dirname "$0")/.."

pnpm install --frozen-lockfile
pnpm types:wrangler
