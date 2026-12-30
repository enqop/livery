"use client";

import { NumberField as Base } from "@base-ui/react/number-field";
import { Minus, Plus } from "lucide-react";
import { cn } from "../lib/cn.js";
import { controlBox } from "../lib/styles.js";

export interface NumberFieldProps extends Omit<Base.Root.Props, "className" | "children" | "onValueChange"> {
  value?: number | null;
  defaultValue?: number;
  onValueChange?: (value: number | null) => void;
  min?: number;
  max?: number;
  /** @default 1 */
  step?: number;
  /** `Intl.NumberFormat` options: `{ style: "currency", currency: "USD" }`. */
  format?: Intl.NumberFormatOptions;
  /** The form field's name. */
  name?: string;
  disabled?: boolean;
  placeholder?: string;
  /** Only needed outside a `Field`. */
  "aria-label"?: string;
  className?: string;
}

const step =
  "flex h-full w-(--control-height) shrink-0 items-center justify-center text-muted-foreground hover:bg-accent hover:text-foreground data-disabled:pointer-events-none data-disabled:opacity-40 [&_svg]:size-4";

/**
 * A number that can be typed or changed one step at a time.
 *
 * **Use** inside `Field`, for amounts people adjust: seats, replicas, minutes. Set `min`,
 * `max` and `step`. `format` takes `Intl.NumberFormat` options, such as a currency.
 *
 * **Avoid** it for digits that aren't an amount, such as a postcode or a card number: use
 * `Input` with `inputMode="numeric"`.
 */
export function NumberField({
  onValueChange,
  placeholder,
  className,
  "aria-label": ariaLabel,
  ...props
}: NumberFieldProps) {
  return (
    <Base.Root onValueChange={(value) => onValueChange?.(value)} {...props}>
      <Base.Group
        className={cn(
          controlBox,
          "flex w-40 items-center overflow-clip has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-ring has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:ring-2 has-[input:focus-visible]:ring-signal",
          className,
        )}
      >
        <Base.Decrement className={step}>
          <Minus />
        </Base.Decrement>
        <Base.Input
          aria-label={ariaLabel}
          placeholder={placeholder}
          className="h-full w-full min-w-0 bg-transparent text-center tabular-nums shadow-none! outline-none"
        />
        <Base.Increment className={step}>
          <Plus />
        </Base.Increment>
      </Base.Group>
    </Base.Root>
  );
}
