# Herdr Space Picker

This project targets the new Herdr desktop app (tested on 0.1.9), not Herdr TUI plugins.
Read the installed `~/.config/herdr-app/AGENTS.md` and `.d.ts` files before changing mod APIs.
Source of truth: `mods/space-picker/`. Copy it to the app's mods directory for live testing.

- Never edit shipped Herdr layouts or mods. Clone before integrating; custom clones are not automatically upgraded.
- Run `npm test` and `herdr-app check ~/.config/herdr-app/mods/space-picker` after changes.
- The filesystem bridge is Python 3 via `exec` with separate argv, never a shell. It follows symlinked directories and supports paths outside home. No network access.
- Preserve `.` and `..` in paths for physical symlink traversal. Resolve the directory through the OS.
- Discovery is bounded: home children and immediate children of common roots. Arbitrary depth is available through path completion.
- `run()` returns null, not an asynchronous command result. Do not invent a success return value.
- VirtualListScrollHandle.new() panics in the 0.1.9 checker. Keep the simple six-row pagination unless a newer version passes the checker and live UI tests.
- Save learnings here, never in hidden agent memory. No attribution trailers in commits.

Personal installation: layout `folder-spaces`, cloned sidebar `folder-spaces-sidebar`, tabs `folder-spaces-tabs`, and menu `folder-spaces-menu`. `cmd-n` opens the picker; original keys are saved at `~/.config/herdr-app/keys.before-space-picker.json`. These integration clones are local and are not the distributed mod.

Release: include RECIPE.md, preview.png, mods/space-picker/, and optional keys.json; no layouts folder. Use the GitHub topic `herdr-mod`. Keep user state and personal paths out of the repository. Public publication is a separate step.
