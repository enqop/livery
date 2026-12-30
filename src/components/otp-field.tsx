"use client";

import { OTPField as Base } from "@base-ui/react/otp-field";
import { cn } from "../lib/cn.js";
import { controlBox } from "../lib/styles.js";

export interface OtpFieldProps extends Omit<Base.Root.Props, "className" | "children" | "length"> {
  value?: string;
  defaultValue?: string;
  /** Called when every box is filled. */
  onValueComplete?: (value: string) => void;
  /** Number of characters. @default 6 */
  length?: number;
  className?: string;
}

/**
 * A short code from an email, a text message or an authenticator app.
 *
 * **Use** inside `Field`. Pasting fills every box, and phones can offer the code from a
 * message. Submit in `onValueComplete` instead of asking for another press.
 */
export function OtpField({ length = 6, className, ...props }: OtpFieldProps) {
  return (
    <Base.Root length={length} className={cn("flex w-fit gap-2", className)} {...props}>
      {Array.from({ length }, (_, index) => (
        <Base.Input
          // biome-ignore lint/suspicious/noArrayIndexKey: a box is its position
          key={index}
          aria-label={index === 0 ? undefined : `Character ${index + 1} of ${length}`}
          className={cn(
            controlBox,
            "h-[calc(var(--control-height)*1.2)] w-[calc(var(--control-height)*1.05)] rounded-[min(var(--control-radius),0.75rem)] px-0 text-center font-medium text-lg tabular-nums",
          )}
        />
      ))}
    </Base.Root>
  );
}
