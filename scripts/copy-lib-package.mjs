// Copies lib.package.json into the built library output so dist-lib/ is a
// complete, consumable package. Runs last in `pnpm build:lib`.
import { copyFile } from 'node:fs/promises'

await copyFile('lib.package.json', 'dist-lib/package.json')
