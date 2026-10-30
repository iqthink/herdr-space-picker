# Herdr Space Picker

One standalone folder-picker mod for the new Herdr desktop app, tested on macOS app 0.1.9. The user wants the original main layout and Command-N. Floating launchers and copied sidebar/tab controls were tried and rejected; do not reintroduce them.

## Source and validation

- Source: `mods/space-picker/`. Keep its installed copy in `~/.config/herdr-app/mods/space-picker/` synchronized after changes.
- Read the installed app's AGENTS.md and type declarations before changing APIs. Never edit shipped app files or generated declarations.
- Run `npm test`, `herdr-app check` on the installed mod, and inspect live app errors when changing it.
- Save learnings here or in project docs, never hidden agent memory.
- No attribution/co-author trailers. Use squash merges for PRs.

## Implementation constraints

- Python 3 through exec with separate argv is intentional: Herdr 0.1.9 fs/promises is home-scoped and its isDirectory ignores symlinked directories. Confirmed against app source, not just inferred.
- Paths keep . and .. until OS traversal; store friendly chosen paths and canonical identities separately.
- Discovery is bounded. Async completion ignores stale responses; creation captures targets before await. run() returns null, not startup confirmation.
- VirtualListScrollHandle.new() panicked in the 0.1.9 checker. Six-row pagination is the working implementation.
- The helper path contains the mod folder name; update it if renaming the mod.

## Distribution and integration

Ship only mods/space-picker/, RECIPE.md, preview.png, and optional keys.json. Existing Command-N now opens the picker; built-in + buttons keep their original action. Do not overwrite another user's keys file or silently replace a conflicting shortcut. App-managed user data stays out of the repository.

The user wants an inline folder action inside the Spaces header, beside +. Source investigation and a proposed upstream discussion are in docs/integration.md. No inline extension exists in 0.1.9. Docking explicitly skips shipped layouts. Upstream scope should favor a small shipped-mod change using existing shared()/setShared()/run() over a new Rust-core extension framework. No upstream issue or PR has been sent.

Retired task-created app files (folder-spaces layout, three UI clones, floating launcher, old key snapshot) were removed from the live app and moved to `/private/tmp/herdr-retired-picker-ui-jebwsa1x` for recovery. Their source experiments remain recoverable in Git history. Never edit app-owned windows.json just to remove historical position metadata.
