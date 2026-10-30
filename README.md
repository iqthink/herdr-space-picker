# Herdr Space Picker

Open a new Herdr space in the right folder, with search, path completion, favorites, and recents.

![Folder launcher](launcher.png)

![Folder picker](preview.png)

For the **Herdr desktop app**, tested on **0.1.9** on macOS. Requires **Python 3** on PATH. No npm runtime dependencies. POSIX paths only; Windows and remote machines are not supported by this picker.

## Install with your agent

Ask your agent to read this repository's `RECIPE.md` and your installed `~/.config/herdr-app/AGENTS.md`, then install both `mods/space-picker/` and `mods/space-picker-launcher/` in the app's mods folder, without overwriting existing mods. Run `herdr-app check` on both installed folders. No custom layout or cloned built-in controls are needed.

Open the launcher once:

```sh
herdr-app do mod.open '{"name":"space-picker-launcher"}'
```

A small floating **New space** folder button appears over your current layout. Click it to open the picker, drag its dotted grip to reposition it, or click × to hide it. Herdr stores it as a kept window for that layout and restores it on future starts. Run the same command to show it again. It floats over content rather than occupying a reserved sidebar slot; move it if it covers another control. Other layouts need their own one-time launcher activation.

The optional `keys.json` binds ⌘N to the picker. Merge this snippet with your keys; do not replace your entire keys file. The launcher works without any shortcut changes. Herdr's built-in + buttons keep their original behavior.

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

Close the floating launcher with ×, restore your previous New space keybinding if you changed it, and remove the installed `space-picker` and `space-picker-launcher` folders. Shared favorites/recents can remain without affecting other mods.

## Share

Publish this folder to a public GitHub repository and add the topic `herdr-mod`. Herdr indexes mods from their recipe, mod files, and `preview.png`. This is a mod package, not a TUI `herdr-plugin.toml` plugin.
