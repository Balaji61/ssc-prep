"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { Button } from "./Button";
import { Icon } from "./Icon";
import { cn } from "./cn";

export type ConfirmDialogProps = {
  title: string;
  /** Plain strings keep their line breaks, so existing confirm() messages carry over unchanged. */
  description?: ReactNode;
  confirmLabel?: string;
  /** Pass null for a single-button notice (replacement for alert()). */
  cancelLabel?: string | null;
  /** "danger" = irreversible action: red confirm button, and Cancel is focused first. */
  tone?: "primary" | "danger";
  onConfirm: () => void;
  /** Called for Cancel, the Escape key and a tap on the dimmed backdrop. */
  onCancel: () => void;
};

/**
 * Accessible modal built on the native <dialog> element: it traps focus,
 * closes on Escape, sits above everything else and needs no dependency.
 *
 * Render it ONLY while it should be visible (it opens on mount and closes on
 * unmount). Most code should use `useDialogs()` instead of this directly.
 *
 * Phones: slides up as a full-width bottom sheet. 640px and wider: centred card.
 */
export function ConfirmDialog({
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  tone = "primary",
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pressStartedOnBackdrop = useRef(false);
  const titleId = useId();
  const descriptionId = useId();
  const isNotice = cancelLabel === null;
  const isDanger = tone === "danger";

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;

    if (!dialog.open) dialog.showModal();
    // showModal() focuses the first focusable element (Cancel). Move focus to
    // the intended default instead: Cancel for destructive dialogs, Confirm
    // otherwise (matching a native confirm(), where Enter means OK).
    dialog.querySelector<HTMLElement>("[data-autofocus]")?.focus();
    root.style.overflow = "hidden"; // stop the page scrolling behind the dialog

    return () => {
      root.style.overflow = previousOverflow;
      if (dialog.open) dialog.close();
      previouslyFocused?.focus?.();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      onCancel={(event) => {
        // Escape key. Let React state decide when to close.
        event.preventDefault();
        onCancel();
      }}
      onPointerDown={(event) => {
        pressStartedOnBackdrop.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        // Only a full tap that STARTED and ENDED on the backdrop dismisses,
        // so selecting text and releasing outside does not close the dialog.
        if (
          event.target === event.currentTarget &&
          pressStartedOnBackdrop.current
        ) {
          onCancel();
        }
        pressStartedOnBackdrop.current = false;
      }}
      className={cn(
        "m-0 mt-auto max-h-[85dvh] w-full max-w-none overflow-y-auto rounded-t-2xl",
        "bg-surface p-0 text-fg shadow-xl backdrop:bg-ink/50",
        "sm:m-auto sm:max-w-md sm:rounded-card",
      )}
    >
      <div className="p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))] sm:p-6">
        <div className="flex items-start gap-3">
          <span
            className={cn(
              "flex size-10 shrink-0 items-center justify-center rounded-full",
              isDanger ? "bg-wrong-tint text-wrong" : "bg-brand-tint text-brand",
            )}
          >
            <Icon name={isDanger ? "alert-triangle" : "info"} size={22} />
          </span>

          <div className="min-w-0 pt-0.5">
            <h2 id={titleId} className="text-lg font-semibold text-ink">
              {title}
            </h2>
            {description && (
              <div
                id={descriptionId}
                className="mt-2 whitespace-pre-line text-base leading-relaxed text-fg-muted"
              >
                {description}
              </div>
            )}
          </div>
        </div>

        {/* On phones the main action is on top (flex-col-reverse), thumb-reachable. */}
        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          {!isNotice && (
            <Button
              variant="secondary"
              onClick={onCancel}
              data-autofocus={isDanger || undefined}
              className="sm:min-w-28"
            >
              {cancelLabel}
            </Button>
          )}
          <Button
            variant={isDanger ? "danger" : "primary"}
            onClick={onConfirm}
            data-autofocus={!isDanger || undefined}
            className="sm:min-w-28"
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </dialog>
  );
}
