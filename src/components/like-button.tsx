"use client";

import { Toggle } from "@base-ui/react/toggle";
import { Heart } from "lucide-react";
import * as React from "react";
import { cn } from "../lib/cn.js";

export interface LikeButtonProps {
  /** What is liked: "Like this lesson". */
  label: string;
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
  /** Any other icon that can be filled. @default a heart */
  icon?: React.ReactNode;
  disabled?: boolean;
  className?: string;
}

const pieces = Array.from({ length: 14 }, (_, index) => ({
  "--n": index,
  "--far": ((index * 7) % 5) / 4,
  background: `var(--chart-${(index % 5) + 1})`,
}));

/**
 * Says "I like this", with a small celebration.
 *
 * **Use** for one thing on a page that someone can like, keep or star.
 *
 * **Avoid** it for settings and for anything with consequences: use `Switch` or `Button`.
 */
export function LikeButton({
  label,
  pressed,
  defaultPressed = false,
  onPressedChange,
  icon = <Heart />,
  disabled,
  className,
}: LikeButtonProps) {
  const [own, setOwn] = React.useState(defaultPressed);
  const [bursts, setBursts] = React.useState(0);
  const on = pressed ?? own;
  return (
    <Toggle
      aria-label={label}
      pressed={on}
      disabled={disabled}
      onPressedChange={(next) => {
        setOwn(next);
        if (next) setBursts((count) => count + 1);
        onPressedChange?.(next);
      }}
      className={cn(
        "surface pressable relative inline-flex size-[calc(var(--control-height)*1.12+0.75rem)] items-center justify-center rounded-control text-foreground disabled:opacity-45 data-pressed:text-destructive [&_svg]:size-5 [&_svg]:fill-current",
        className,
      )}
    >
      <span
        key={`icon${on ? bursts : ""}`}
        className={cn("flex", on && bursts > 0 && "animate-[beat_var(--duration-slow)_var(--ease-move)]")}
      >
        {icon}
      </span>
      {on && bursts > 0 && (
        <span key={`burst${bursts}`} aria-hidden="true" className="burst">
          {pieces.map((style) => (
            <i key={style["--n"]} style={style as React.CSSProperties} />
          ))}
        </span>
      )}
    </Toggle>
  );
}
