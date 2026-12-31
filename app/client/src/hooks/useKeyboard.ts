/**
 * Global keyboard shortcuts for a page.
 *
 * Bindings map a KeyboardEvent.key to a handler. Events are ignored when
 * focus is in an input/textarea/select or a modifier is held, so shortcuts
 * never fight with typing in the search box.
 *
 * Bound in a layout effect so the listener is swapped in the same commit that
 * updates the screen. A passive effect can run later, leaving a gap where a
 * key press hits the previous render's bindings.
 */
import { useLayoutEffect } from 'react';

export type KeyBindings = Record<string, (event: KeyboardEvent) => void>;

export function useKeyboard(bindings: KeyBindings): void {
  useLayoutEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;

      const handler = bindings[event.key];
      if (handler) {
        event.preventDefault();
        handler(event);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [bindings]);
}
