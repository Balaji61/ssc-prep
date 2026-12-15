import { useId } from "react";
import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";
import { cn } from "./cn";
import { Icon } from "./Icon";

/*
  Form controls. All text is 16px (text-base) so Android/iOS never zoom the
  page on focus, and every control is at least 48px tall.
*/
const CONTROL =
  "block w-full rounded-control border border-line-strong bg-surface px-4 text-base text-fg " +
  "placeholder:text-fg-muted transition-colors " +
  "focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25 " +
  "aria-invalid:border-wrong aria-invalid:ring-wrong/20 " +
  "disabled:cursor-not-allowed disabled:bg-wash disabled:opacity-70";

type InvalidProp = { invalid?: boolean };

export function Input({
  invalid,
  className,
  ...rest
}: InputHTMLAttributes<HTMLInputElement> & InvalidProp) {
  return (
    <input
      className={cn(CONTROL, "h-12", className)}
      aria-invalid={invalid || undefined}
      {...rest}
    />
  );
}

export function Textarea({
  invalid,
  className,
  ...rest
}: TextareaHTMLAttributes<HTMLTextAreaElement> & InvalidProp) {
  return (
    <textarea
      className={cn(CONTROL, "min-h-32 py-3", className)}
      aria-invalid={invalid || undefined}
      {...rest}
    />
  );
}

export function Select({
  invalid,
  className,
  children,
  ...rest
}: SelectHTMLAttributes<HTMLSelectElement> & InvalidProp) {
  return (
    <div className="relative">
      <select
        className={cn(CONTROL, "h-12 appearance-none pr-11", className)}
        aria-invalid={invalid || undefined}
        {...rest}
      >
        {children}
      </select>
      <Icon
        name="chevron-down"
        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-fg-muted"
      />
    </div>
  );
}

/* ---------- Label + hint + error wrapper ---------- */

type FieldShellProps = {
  id: string;
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  optional?: boolean;
  className?: string;
  children: ReactNode;
};

/** aria-describedby value that points at the hint and/or error message. */
export function describedBy(id: string, hint?: ReactNode, error?: ReactNode) {
  const ids = [hint ? `${id}-hint` : null, error ? `${id}-error` : null]
    .filter(Boolean)
    .join(" ");
  return ids || undefined;
}

export function FieldShell({
  id,
  label,
  hint,
  error,
  optional,
  className,
  children,
}: FieldShellProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-fg">
        {label}
        {optional && (
          <span className="ml-1 font-normal text-fg-muted">(optional)</span>
        )}
      </label>
      {children}
      {hint && (
        <p id={`${id}-hint`} className="mt-2 text-sm text-fg-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm font-medium text-wrong">
          {error}
        </p>
      )}
    </div>
  );
}

/* ---------- Ready-made fields (label + control + hint + error) ---------- */

type FieldCommon = {
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  optional?: boolean;
  wrapperClassName?: string;
};

export function TextField({
  label,
  hint,
  error,
  optional,
  wrapperClassName,
  id,
  ...input
}: FieldCommon & InputHTMLAttributes<HTMLInputElement>) {
  const autoId = useId();
  const fieldId = id ?? autoId;

  return (
    <FieldShell
      id={fieldId}
      label={label}
      hint={hint}
      error={error}
      optional={optional}
      className={wrapperClassName}
    >
      <Input
        id={fieldId}
        invalid={Boolean(error)}
        aria-describedby={describedBy(fieldId, hint, error)}
        {...input}
      />
    </FieldShell>
  );
}

export function SelectField({
  label,
  hint,
  error,
  optional,
  wrapperClassName,
  id,
  children,
  ...select
}: FieldCommon & SelectHTMLAttributes<HTMLSelectElement>) {
  const autoId = useId();
  const fieldId = id ?? autoId;

  return (
    <FieldShell
      id={fieldId}
      label={label}
      hint={hint}
      error={error}
      optional={optional}
      className={wrapperClassName}
    >
      <Select
        id={fieldId}
        invalid={Boolean(error)}
        aria-describedby={describedBy(fieldId, hint, error)}
        {...select}
      >
        {children}
      </Select>
    </FieldShell>
  );
}

export function TextareaField({
  label,
  hint,
  error,
  optional,
  wrapperClassName,
  id,
  ...textarea
}: FieldCommon & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const autoId = useId();
  const fieldId = id ?? autoId;

  return (
    <FieldShell
      id={fieldId}
      label={label}
      hint={hint}
      error={error}
      optional={optional}
      className={wrapperClassName}
    >
      <Textarea
        id={fieldId}
        invalid={Boolean(error)}
        aria-describedby={describedBy(fieldId, hint, error)}
        {...textarea}
      />
    </FieldShell>
  );
}
