import { element } from './controls';

// Move existing controls rather than creating duplicates, retaining their state.
export function bindResponsiveLayout(): void {
  const desktop = window.matchMedia('(min-width: 1024px)');
  const toolbar = element<HTMLDivElement>('desktop-toolbar');
  const header = element<HTMLDivElement>('header-actions');
  const moves = [
    { node: element('typography-controls'), target: toolbar },
    { node: element('ratio-controls'), target: toolbar },
    { node: element('dimensions'), target: toolbar },
    { node: element('export-actions'), target: header }
  ].map(move => {
    const anchor = document.createComment('responsive control position');
    move.node.before(anchor);
    return { ...move, anchor };
  });
  function update() {
    const focused = document.activeElement;
    for (const { node, target, anchor } of moves) {
      if (desktop.matches) {
        if (node.parentNode !== target) target.append(node);
      } else if (anchor.nextSibling !== node) {
        anchor.after(node);
      }
    }
    if (focused instanceof HTMLElement && focused !== document.activeElement && focused.isConnected) {
      focused.focus({ preventScroll: true });
    }
  }
  desktop.addEventListener('change', update);
  update();
}
