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

A standalone picker, `mods/space-picker/`, with `main.js`, `paths.js`, `folders.py`, and `mod.json`. No layout is shipped. The mod has no required props; Herdr supplies `overlay`. It uses GPUI builders/InputState, `home`, `appHome`, `theme`, `shared`/`setShared`, `exec`, `run`, `pickFolder`, `props`, and `closeOverlay`. Python 3's standard library scans local folders with a five-second timeout per scan through `exec('python3', [helperPath, directory])`, following symlink targets. No shell, network, or generated art.

The launcher is a second small mod, `mods/space-picker-launcher/`, containing `main.js`, `mod.json`, and its own folder SVG. Both mods use place none. Opening the launcher with mod.open bootstraps a kept window: `openOverlay({mod:'space-picker-launcher',props:{launcher:true},kind:'window',key:'space-picker-launcher',keep:true,frame:'none',width:174,height:40,at:{x:16,y:260}})`, then closes only the bootstrap overlay by its captured id. Restored windows receive launcher:true and do not bootstrap again. The root has explicit width 174 and height 40; size_full does not reliably size this window in 0.1.9. Theme colors style a rounded, bordered bar: a 24px drag grip, a folder-plus icon and New space button, and a 26px × close control. Mouse-down handlers on the button/close stop window dragging; the grip leaves its press to the host. Click opens the picker dialog; × closes the kept window. Herdr remembers its spot and restores it with its layout on restart. Switching layouts closes it; returning to that layout restores it.

Install both mod folders, check both, and invoke `herdr-app do mod.open '{"name":"space-picker-launcher"}'` once. No layout files or built-in mod clones are needed. The optional keys snippet binds cmd-n to mod.open:space-picker; adapt it to existing user bindings. Exact insertion beside the built-in sidebar + is outside this package: Herdr 0.1.9 documents no action-contribution hook there.

## Watch out

Requires desktop app APIs, not the legacy TUI CLI. Tested on macOS Herdr app 0.1.9. Python 3 must be on the app environment's PATH; filesystem failures or a missing runtime show an unreadable-folder error. Paths are POSIX; Windows and remote browsing are outside this version's scope. Directory scans run off the UI thread and stale query responses are ignored. Do not lexically collapse `..` across symlinks. Do not substitute user paths into shell commands. Shared state is private user data; never ship it. Run returns null, so recents represent validated requests, not confirmed terminal startup. Custom integration clones do not automatically get upstream UI updates.

The filesystem helper is located through `appHome() + '/mods/space-picker/folders.py'`; if installing under a different mod name, update that path too. Herdr ships/replaces its own mods, so integration edits must be in clones. Avoid VirtualListScrollHandle.new() in 0.1.9: its headless checker panics. Six-row paging keeps selection visible without it.

## Done when

- The installed mod passes `herdr-app check` and `npm test` passes in the source repository.
- The floating New space button opens the picker on the original main layout; its grip moves it, and × hides it.
- ⌘N opens the picker if the optional shortcut was installed.
- Searching a known project finds it; typing a partial path and Tab completes it.
- Enter creates a space whose terminal starts in the chosen folder, including names with spaces.
- Symlinked roots appear; dot-prefixed completion includes hidden directories.
- Keyboard navigation into later pages keeps the selection visible.
- A nonexistent typed path with no completion shows an error and creates no space.
- Favorite changes and recent requests survive closing/reopening the dialog.
- Cancel/Escape create no space; existing remote actions remain available.
