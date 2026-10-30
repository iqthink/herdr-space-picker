import { View, div, svg } from 'gpui-kit';
import { h_flex } from 'gpui-base';
import { theme, props, openOverlay, closeOverlay } from 'herdr';

// Opening this mod once installs a kept launcher window in the current layout.
// The window's props bypass this bootstrap when Herdr restores it on startup.
export default class SpacePickerLauncher extends View {
  init(_props, cx) {
    const p = props();
    if (p?.overlay && !p?.launcher) {
      cx.spawn(async () => {
        openOverlay({
          mod: 'space-picker-launcher', props: { launcher: true },
          kind: 'window', key: 'space-picker-launcher', keep: true,
          frame: 'none', width: 174, height: 40, at: { x: 16, y: 260 },
        });
        closeOverlay(p.overlay);
      });
    }
  }

  render() {
    const t = theme();
    return h_flex().id('folder-launcher').w(174).h(40).items_center().rounded(9)
      .bg(t.popover).border_1().border_color(t.border).text_color(t.foreground)
      // Leave the grip's press to the host: it drags this floating window.
      .child(div().w(24).h_full().flex_none().flex().items_center().justify_center()
        .text_size(15).text_color(t.dim).child('⠿'))
      .child(h_flex().id('open-folder-picker').flex_1().h_full().gap(7).items_center()
        .cursor_pointer().hover(s => s.bg(t.hover))
        .on_mouse_down('left', (_event, cx) => cx.stop_propagation())
        .on_click(() => openOverlay({ mod: 'space-picker', kind: 'dialog', width: 640, height: 560 }))
        .child(svg('mods/space-picker-launcher/folder.svg').size(16).text_color(t.accent))
        .child(div().text_size(12).font_medium().child('New space')))
      .child(div().id('hide-folder-launcher').w(26).h_full().flex_none().flex().items_center().justify_center()
        .text_size(15).text_color(t.dim).cursor_pointer().hover(s => s.text_color(t.foreground))
        .on_mouse_down('left', (_event, cx) => cx.stop_propagation())
        .on_click(() => closeOverlay(props().overlay)).child('×'));
  }
}
