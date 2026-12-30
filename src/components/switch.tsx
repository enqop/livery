"use client";

import { Field } from "@base-ui/react/field";
import { Switch as Base } from "@base-ui/react/switch";
import type * as React from "react";
import { cn } from "../lib/cn.js";
import { fieldHint } from "./field.js";

export interface SwitchProps extends Omit<Base.Root.Props, "className" | "children" | "render"> {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  /** What is on when the switch is on: "Email alerts". Not "Turn on email alerts". */
  label: React.ReactNode;
  description?: React.ReactNode;
  /** `end` puts the switch at the far side, for a list of settings. @default "start" */
  position?: "start" | "end";
  /** Hides the label, but not from screen readers. */
  hideLabel?: boolean;
  className?: string;
}

/**
 * A setting that takes effect the moment it is switched.
 *
 * **Use** in settings and toolbars, and say with `toast` or in place if saving fails.
 *
 * **Avoid** it in a form with a save button: use `Checkbox`.
 */
export function Switch({
  label,
  description,
  position = "start",
  hideLabel,
  className,
  ...props
}: SwitchProps) {
  const end = position === "end";
  return (
    <Field.Root className={cn(end && "w-full", className)} disabled={props.disabled}>
      <Field.Label
        className={cn(
          "flex w-fit cursor-pointer items-start gap-3 has-data-disabled:cursor-not-allowed has-data-disabled:opacity-50",
          end && "w-full flex-row-reverse justify-between gap-6",
          hideLabel && "gap-0",
        )}
      >
        <Base.Root
          className="group/switch relative flex h-6 w-10.5 shrink-0 items-center rounded-full border border-input bg-muted p-0.5 transition-colors duration-(--duration-base) hover:border-foreground data-checked:border-foreground data-checked:bg-signal"
          {...props}
        >
          <Base.Thumb className="block size-4.5 rounded-full bg-muted-foreground transition-[translate,background-color,width] duration-(--duration-base) ease-(--ease-settle) data-checked:translate-x-[calc(var(--spacing)*5-var(--border-width)*2)] data-checked:bg-signal-foreground group-active/switch:w-5.5 group-active/switch:data-checked:translate-x-[calc(var(--spacing)*4-var(--border-width)*2)]" />
        </Base.Root>
        <span className={cn("min-w-0", hideLabel && "sr-only")}>
          <span className="block text-[0.9375rem] leading-6">{label}</span>
          {description && end && (
            <Field.Description render={<span />} className={cn(fieldHint, "block")}>
              {description}
            </Field.Description>
          )}
        </span>
      </Field.Label>
      {description && !end && (
        <Field.Description className={cn(fieldHint, "ms-13.5 mt-0.5")}>{description}</Field.Description>
      )}
    </Field.Root>
  );
}
