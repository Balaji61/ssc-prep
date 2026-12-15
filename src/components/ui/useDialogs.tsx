"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ConfirmDialog, type ConfirmDialogProps } from "./ConfirmDialog";

export type DialogOptions = Pick<
  ConfirmDialogProps,
  "title" | "description" | "confirmLabel" | "cancelLabel" | "tone"
>;

type OpenDialog = DialogOptions & { kind: "confirm" | "notice" };

/**
 * In-page replacement for window.confirm() and window.alert().
 *
 *   const { confirm, notify, dismiss, dialogs } = useDialogs();
 *
 *   async function handleSubmit() {
 *     // was: if (!window.confirm(message)) return;
 *     if (!(await confirm({ title: "Submit test?", description: message }))) return;
 *     ...same code as before...
 *   }
 *
 *   // was: alert(message)
 *   await notify({ title: "Could not submit", description: message });
 *
 *   return (<>... {dialogs}</>);   // render once, anywhere in the component
 *
 * Behaviour that matches the native dialogs:
 *  - confirm() resolves true for the confirm button, false for Cancel,
 *    Escape and a backdrop tap.
 *  - notify() resolves when the person dismisses it any way.
 *
 * Differences the caller must handle (native dialogs blocked everything,
 * this one does not):
 *  - Timers keep running while a dialog is open. If a timer can auto-submit
 *    while a dialog is showing, call dismiss() first. It closes the dialog
 *    and resolves a pending confirm() as false.
 *  - Opening a second dialog resolves the first as false.
 *  - If the component unmounts while open, a pending confirm() resolves false.
 */
export function useDialogs() {
  const [open, setOpen] = useState<OpenDialog | null>(null);
  const resolver = useRef<((value: boolean) => void) | null>(null);

  const settle = useCallback((value: boolean) => {
    const resolve = resolver.current;
    resolver.current = null;
    setOpen(null);
    resolve?.(value);
  }, []);

  const show = useCallback((next: OpenDialog) => {
    return new Promise<boolean>((resolve) => {
      resolver.current?.(false); // settle any dialog that is still open
      resolver.current = resolve;
      setOpen(next);
    });
  }, []);

  const confirm = useCallback(
    (options: DialogOptions) => show({ ...options, kind: "confirm" }),
    [show],
  );

  const notify = useCallback(
    async (options: Omit<DialogOptions, "cancelLabel">) => {
      await show({ ...options, kind: "notice" });
    },
    [show],
  );

  const dismiss = useCallback(() => settle(false), [settle]);

  useEffect(() => {
    return () => {
      resolver.current?.(false);
      resolver.current = null;
    };
  }, []);

  const dialogs: ReactNode = open ? (
    <ConfirmDialog
      title={open.title}
      description={open.description}
      confirmLabel={open.confirmLabel ?? (open.kind === "notice" ? "OK" : "Confirm")}
      cancelLabel={open.kind === "notice" ? null : (open.cancelLabel ?? "Cancel")}
      tone={open.tone}
      onConfirm={() => settle(true)}
      onCancel={() => settle(open.kind === "notice")}
    />
  ) : null;

  return { confirm, notify, dismiss, dialogs, isOpen: open !== null };
}
