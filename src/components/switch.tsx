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
          className="group/switch relative flex h-7 w-12.5 shrink-0 items-center rounded-(--track) bg-input p-[3px] transition-[background-color,filter] duration-(--duration-base) [--track:min(var(--control-radius),0.875rem)] hover:brightness-105 data-checked:bg-signal"
          {...props}
        >
          {/* A line for on and a ring for off, so the colour is not the only sign. */}
          <span
            aria-hidden
            className="absolute start-3 h-2.5 w-0.5 rounded-full bg-signal-foreground opacity-0 transition-opacity duration-(--duration-base) group-data-checked/switch:opacity-90"
          />
          <span
            aria-hidden
            className="absolute end-2.5 size-2 rounded-full border-[1.5px] border-background transition-opacity duration-(--duration-base) group-data-checked/switch:opacity-0"
          />
          <Base.Thumb className="knob relative block h-full w-[calc(var(--spacing)*7-6px)] rounded-[max(0px,calc(var(--track)-3px))] transition-[translate,width] duration-(--duration-slow) ease-(--ease-settle) group-active/switch:w-[calc(var(--spacing)*8.5-6px)] data-checked:translate-x-[calc(var(--spacing)*5.5)] group-active/switch:data-checked:translate-x-[calc(var(--spacing)*4)]" />
        </Base.Root>
        <span className={cn("min-w-0", hideLabel && "sr-only")}>
          <span className="block text-ui leading-7">{label}</span>
          {description && end && (
            <Field.Description render={<span />} className={cn(fieldHint, "block")}>
              {description}
            </Field.Description>
          )}
        </span>
      </Field.Label>
      {description && !end && (
        <Field.Description className={cn(fieldHint, "ms-15.5 -mt-0.5")}>{description}</Field.Description>
      )}
    </Field.Root>
  );
}
