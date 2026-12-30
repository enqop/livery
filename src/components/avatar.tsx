"use client";

import { Avatar as Base } from "@base-ui/react/avatar";
import { cva } from "class-variance-authority";
import { cn } from "../lib/cn.js";

const avatar = cva(
  "inline-flex shrink-0 select-none items-center justify-center overflow-hidden rounded-[min(var(--control-radius),40%)] bg-secondary font-medium text-secondary-foreground",
  {
    variants: {
      size: {
        sm: "size-7 text-[0.6875rem]",
        default: "size-9 text-[0.8125rem]",
        lg: "size-14 text-lg",
      },
    },
    defaultVariants: { size: "default" },
  },
);

export interface AvatarProps extends Omit<Base.Root.Props, "className" | "children"> {
  /** The person's name. Shown as initials until the picture has loaded. */
  name: string;
  src?: string;
  /** @default "default" */
  size?: "sm" | "default" | "lg";
  /** Set it when the name is written right beside the avatar, so it isn't read twice. */
  decorative?: boolean;
  className?: string;
}

/**
 * A person's picture, or their initials.
 *
 * **Use** next to the person's name or in a list of people.
 */
export function Avatar({ name, src, size, decorative, className, ...props }: AvatarProps) {
  const words = name.trim().split(/\s+/);
  const initials = [words[0], words.length > 1 ? words.at(-1) : undefined]
    .map((word) => word?.[0] ?? "")
    .join("")
    .toUpperCase();
  return (
    <Base.Root
      className={cn(avatar({ size }), className)}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : name}
      aria-hidden={decorative || undefined}
      {...props}
    >
      {src && <Base.Image src={src} alt="" className="size-full object-cover" />}
      <Base.Fallback>{initials}</Base.Fallback>
    </Base.Root>
  );
}
