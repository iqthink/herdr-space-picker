# Herdr Space Picker

Open a new Herdr space in the right folder, with search, path completion, favorites, and recents.

![Folder picker](preview.png)

For the **Herdr desktop app**, tested on **0.1.9** on macOS. Requires **Python 3** on PATH. No npm runtime dependencies. POSIX paths only; Windows and remote machines are not supported by this picker.

## Install with your agent

Ask your agent to read this repository's `RECIPE.md` and your installed `~/.config/herdr-app/AGENTS.md`, then add the mod to your current layout. Copy `mods/space-picker/` into your app's mods folder, without replacing an existing mod. Run `herdr-app check` on the installed folder.

The optional `keys.json` binds ⌘N to the picker. Merge this snippet with your keys; do not replace your entire keys file. The recipe explains how to connect existing New space buttons using personal clones of shipped controls.

To open it without a keybinding:

```sh
herdr-app do mod.open '{"name":"space-picker"}'
```

## Use

- Type a folder name to search home children and immediate children of common roots.
- Type an absolute path or `~/…` for path completion at any depth.
- Use ↑/↓ to select; Tab or › drills into that folder; Enter opens it.
- A valid typed path opens directly. If a partial path is absent, Enter opens the highlighted completion.
- Click ☆ to pin a favorite, ★ to remove it. Recent requests are kept locally, up to 12.
- Browse… opens the system folder browser. Escape or Cancel leaves without creating a space.
- Results are paged six at a time so keyboard selection remains visible. Arrows beside the page count move between pages.

The picker runs a local Python helper to read directory names and follow directory symlinks. It can read folders outside home through your user account. It sends no network requests. Favorites and recents are stored in Herdr shared state under `space-picker.favorites` and `space-picker.recents` (with canonical deduplication identities under `space-picker.identities`).

Herdr's `space.new` command does not provide a terminal-startup success result to mods. Recent entries record validated creation requests; later startup errors are handled by Herdr.

## Develop

```sh
npm test
herdr-app check ~/.config/herdr-app/mods/space-picker
```

`npm test` needs Node and Python 3; users of the installed mod need only Python 3.

## Remove

Restore your previous New space keybinding and the layout/mod references you changed, then remove the installed `space-picker` folder. Shared favorites/recents can remain without affecting other mods.

## Share

Publish this folder to a public GitHub repository and add the topic `herdr-mod`. Herdr indexes mods from their recipe, mod files, and `preview.png`. This is a mod package, not a TUI `herdr-plugin.toml` plugin.
