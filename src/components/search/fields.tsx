import * as React from "react";
import { ChevronDown, TriangleAlert } from "lucide-react";

import { cn } from "@/lib/utils";

export function describedBy(
  id: string,
  { hint, error }: { hint?: string | null; error?: string | null },
): string | undefined {
  const ids = [error ? `${id}-error` : null, hint ? `${id}-hint` : null].filter(
    Boolean,
  );
  return ids.length ? ids.join(" ") : undefined;
}

export function Field({
  id,
  label,
  hint,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  hint?: string | null;
  error?: string | null;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-2", className)}>
      <label
        htmlFor={id}
        className="text-bise-ink/75 text-[0.6875rem] font-semibold tracking-[0.14em] uppercase"
      >
        {label}
      </label>

      {children}

      {hint ? (
        <p id={`${id}-hint`} className="text-bise-ink/55 text-xs">
          {hint}
        </p>
      ) : null}

      {error ? (
        <p
          id={`${id}-error`}
          className="flex items-start gap-1.5 text-xs font-medium text-red-700"
        >
          <TriangleAlert className="mt-px size-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}

const CONTROL = [
  "h-12 w-full rounded-lg border bg-white px-3.5 text-base text-bise-abyss",
  "border-bise-rule/60 shadow-[inset_0_1px_2px_rgb(10_33_86/0.07)]",
  "outline-none transition-[border-color,box-shadow] duration-150",
  "placeholder:text-bise-ink/35",
  "focus:border-bise-royal focus:ring-4 focus:ring-bise-royal/15",
  "aria-[invalid=true]:border-red-500 aria-[invalid=true]:focus:ring-red-500/15",
  "disabled:opacity-60",
].join(" ");

export function TextField({
  className,
  ...props
}: React.ComponentProps<"input">) {
  return <input className={cn(CONTROL, className)} {...props} />;
}

export function SelectField({
  className,
  children,
  ...props
}: React.ComponentProps<"select">) {
  return (
    <div className="relative">
      <select
        className={cn(CONTROL, "cursor-pointer appearance-none pr-10", className)}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        className="text-bise-ink/60 pointer-events-none absolute inset-y-0 right-3.5 my-auto size-4"
        aria-hidden="true"
      />
    </div>
  );
}
