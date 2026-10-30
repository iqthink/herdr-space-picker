# Space Picker

A native New space dialog that asks where your terminal should start. Search folders, complete paths, and keep favorites and recent choices close at hand.

![Space Picker](preview.png)

## What you see

A centered 640 × 560 dialog using the active Herdr theme. Twenty-pixel padding. An 18px semibold New space title, a short subtitle, a 38px path/search input, and six folder results per page. Favorites, Recent, and Folders are grouped with muted 11px headings; searched paths use Matches. Each 36px row shows a home-shortened path, a favorite star, and a drill-down chevron. The selected row uses `selected`; hover uses `hover`. Below the list are pagination when needed, keyboard hints, and Browse…, Cancel, and Open space buttons. Errors appear above the hints in `blocked` color.

## How it behaves

Opening the dialog focuses search. Empty search lists saved favorites, recent requests, and a bounded set of home folders, deduplicated. On first use, existing common roots are seeded as favorites: code, hq, hq-os, work, life, notes, Documents, Desktop (first six found). Name search matches case-insensitive tokens across the bounded index and ranks leaf prefixes first. Absolute and home-relative paths complete one directory level at a time. Hidden folders appear when the current path prefix starts with a dot. Symlinked folders are included; broken links and ordinary files are omitted.

Up/down select and automatically change the visible page; Tab or a row's chevron completes the selected path with a trailing slash. Click a path to create a space there. Enter/Open space first tries a fully typed path; if it is absent, it tries the highlighted completion. A keyboard-selected row takes precedence. A readable valid path is sent to `space.new {folder}` and the dialog closes. Unreadable/missing folders keep the dialog open with an error. Duplicate requests are blocked while opening. The last 12 validated creation requests persist as recents.

Click an empty star to favorite that folder; click a filled one to unpin. Browse… uses the OS folder picker. Cancel or Escape creates no terminal. No agent statuses are displayed or changed. Remote-machine space creation stays in Herdr's existing controls.

## Built from

One standalone mod, `mods/space-picker/`, with `main.js`, `paths.js`, `folders.py`, and `mod.json`. No layout is shipped. The mod has no required props; Herdr supplies `overlay`. It uses GPUI builders/InputState, `home`, `appHome`, `theme`, `shared`/`setShared`, `exec`, `run`, `pickFolder`, `props`, and `closeOverlay`. Python 3's standard library scans local folders with a five-second timeout per scan through `exec('python3', [helperPath, directory])`, following symlink targets. No shell, network, or generated art.

The optional keys snippet binds `cmd-n` to `mod.open:space-picker`. Adapt to the user's platform and existing bindings. To connect the sidebar + and tab + → New space, clone the user's active layout and relevant shipped `spaces`, `tabs`, and `new-menu` mods with `layout.clone` and `mod.clone`. In the cloned sidebar/menu replace only local New space calls with `openOverlay({mod:'space-picker',kind:'dialog',width:640,height:560})`; keep remote New space actions unchanged. In the cloned tabs point the new-menu overlay at the cloned menu. Update only matching mod references in the cloned layout. Leave other controls, user preferences, and shipped code intact. The mod also works standalone without those clones.

## Watch out

Requires desktop app APIs, not the legacy TUI CLI. Tested on macOS Herdr app 0.1.9. Python 3 must be on the app environment's PATH; filesystem failures or a missing runtime show an unreadable-folder error. Paths are POSIX; Windows and remote browsing are outside this version's scope. Directory scans run off the UI thread and stale query responses are ignored. Do not lexically collapse `..` across symlinks. Do not substitute user paths into shell commands. Shared state is private user data; never ship it. Run returns null, so recents represent validated requests, not confirmed terminal startup. Custom integration clones do not automatically get upstream UI updates.

The filesystem helper is located through `appHome() + '/mods/space-picker/folders.py'`; if installing under a different mod name, update that path too. Herdr ships/replaces its own mods, so integration edits must be in clones. Avoid VirtualListScrollHandle.new() in 0.1.9: its headless checker panics. Six-row paging keeps selection visible without it.

## Done when

- The installed mod passes `herdr-app check` and `npm test` passes in the source repository.
- ⌘N (if installed) and the cloned sidebar's local + open the dialog.
- Searching a known project finds it; typing a partial path and Tab completes it.
- Enter creates a space whose terminal starts in the chosen folder, including names with spaces.
- Symlinked roots appear; dot-prefixed completion includes hidden directories.
- Keyboard navigation into later pages keeps the selection visible.
- A nonexistent typed path with no completion shows an error and creates no space.
- Favorite changes and recent requests survive closing/reopening the dialog.
- Cancel/Escape create no space; existing remote actions remain available.
