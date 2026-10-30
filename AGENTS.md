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

Personal installation: the user prefers the original `main` layout with the standalone picker on `cmd-n`; verified this overlay works on `main`. Built-in + buttons retain their default behavior. Earlier optional integration remains available but inactive: layout `folder-spaces`, cloned sidebar `folder-spaces-sidebar`, tabs `folder-spaces-tabs`, and menu `folder-spaces-menu`. `cmd-n` opens the picker; original keys are saved at `~/.config/herdr-app/keys.before-space-picker.json`. These integration clones are local and are not the distributed mod.

Release: include RECIPE.md, preview.png, mods/space-picker/, and optional keys.json; no layouts folder. Use the GitHub topic `herdr-mod`. Keep user state and personal paths out of the repository. Public publication is a separate step.

Launcher design review (Claude, 2026-10-29): recommend a separate kept native window launcher (`openOverlay` with kind `window`, key, keep true, frame none) plus shortcut fallback. It is a movable floating button, not a sidebar contribution; it may overlap content and is not anchored to the built-in +. Exact insertion beside + has no documented hook in 0.1.9 and needs cloned controls or an upstream app extension point. mod.json first-install docking is documented but persistence into shipped main is unverified; test in a scratch app home before claiming support. Implemented as `mods/space-picker-launcher/` on 2026-10-30. Live click verified on original main, kept-window record verified in windows.json. Explicit root w(174).h(40) is required: size_full rendered invisible in the floating window despite passing check. Bootstrap only when props.overlay exists and props.launcher is absent; do not focus the floating launcher. Both mods must be installed for distribution.
