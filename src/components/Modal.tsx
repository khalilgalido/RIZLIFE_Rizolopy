import { useEffect, useRef, type ReactNode } from "react";

const FOCUSABLE =
  "a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),[tabindex='0']";
/** Open dialogs, topmost last. Only the topmost one reacts to the keyboard. */
const stack: object[] = [];

/**
 * A dialog: takes the focus, keeps Tab inside, and gives the focus back when it closes.
 * Escape calls `onClose`; leave it out for dialogs that need an answer.
 */
export function Modal({
  children,
  label,
  cls = "",
  onClose,
}: {
  children: ReactNode;
  label: string;
  cls?: string;
  onClose?: () => void;
}) {
  const box = useRef<HTMLDivElement>(null),
    close = useRef(onClose);
  useEffect(() => void (close.current = onClose));
  useEffect(() => {
    const el = box.current!,
      before = document.activeElement,
      me = {};
    stack.push(me);
    if (!el.contains(before)) el.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (stack.at(-1) !== me) return;
      if (e.key === "Escape" && close.current) {
        e.preventDefault();
        close.current();
      }
      if (e.key !== "Tab") return;
      const all = [...el.querySelectorAll<HTMLElement>(FOCUSABLE)],
        at = document.activeElement,
        edge = e.shiftKey ? all[0] : all.at(-1);
      if (!all.length || at === edge || at === el || !el.contains(at)) {
        e.preventDefault();
        (e.shiftKey ? all.at(-1) : all[0])?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      stack.splice(stack.indexOf(me), 1);
      if (before instanceof HTMLElement && before.isConnected) before.focus({ preventScroll: true });
    };
  }, []);
  return (
    <div className="ov">
      <div
        ref={box}
        className={"mod " + cls}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
      >
        {children}
      </div>
    </div>
  );
}
