"use client";

import { ContextMenu as BaseContext } from "@base-ui/react/context-menu";
import { Menu as Base } from "@base-ui/react/menu";
import { Check, ChevronRight } from "lucide-react";
import type * as React from "react";
import { cn } from "../lib/cn.js";
import { usePortalContainer } from "../lib/portal.js";
import { itemRow, popupBox } from "../lib/styles.js";
import { Kbd } from "./kbd.js";
import { useLink } from "./provider.js";

export interface DropdownMenuProps extends Base.Root.Props {
  /** Whether it is open, when you control it. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

/**
 * A list of actions behind one button.
 *
 * ```tsx
 * <DropdownMenu>
 *   <DropdownMenuTrigger render={<IconButton label="More" icon={<Ellipsis />} />} />
 *   <DropdownMenuContent align="end">
 *     <DropdownMenuItem icon={<Pencil />} shortcut="mod+e" onClick={rename}>Rename</DropdownMenuItem>
 *     <DropdownMenuSeparator />
 *     <DropdownMenuItem icon={<Trash2 />} variant="destructive">Delete</DropdownMenuItem>
 *   </DropdownMenuContent>
 * </DropdownMenu>
 * ```
 *
 * **Use** for the less common actions on something. Keep the common ones visible beside it. Put
 * the destructive one last, after a separator.
 *
 * **Avoid** it to choose a value: use `Select`.
 */
export function DropdownMenu(props: DropdownMenuProps) {
  return <Base.Root {...props} />;
}

/** Opens the menu. Pass the button as `render`. */
export function DropdownMenuTrigger(props: Base.Trigger.Props) {
  return <Base.Trigger {...props} />;
}

export interface DropdownMenuContentProps extends Omit<Base.Popup.Props, "className"> {
  /** @default "bottom" */
  side?: "top" | "right" | "bottom" | "left";
  /** @default "start" */
  align?: "start" | "center" | "end";
  className?: string;
}

const panel = "min-w-52 max-w-80 max-h-(--available-height) overflow-y-auto overscroll-contain p-1.5";

/** The list. */
export function DropdownMenuContent({
  side = "bottom",
  align = "start",
  className,
  ...props
}: DropdownMenuContentProps) {
  const container = usePortalContainer();
  return (
    <Base.Portal container={container}>
      <Base.Positioner
        side={side}
        align={align}
        sideOffset={6}
        collisionPadding={8}
        className="z-60 outline-none"
      >
        <Base.Popup className={cn(popupBox, panel, className)} {...props} />
      </Base.Positioner>
    </Base.Portal>
  );
}

export interface DropdownMenuItemProps extends Omit<Base.Item.Props, "className"> {
  icon?: React.ReactNode;
  /** Shown at the end, such as `"mod+e"`. Listening for it is up to you. */
  shortcut?: string;
  /** @default "default" */
  variant?: "default" | "destructive";
  onClick?: React.MouseEventHandler<HTMLElement>;
  disabled?: boolean;
  className?: string;
}

/** One action. */
export function DropdownMenuItem({
  icon,
  shortcut,
  variant,
  className,
  children,
  ...props
}: DropdownMenuItemProps) {
  return (
    <Base.Item
      className={cn(
        itemRow,
        variant === "destructive" &&
          "text-destructive-text data-highlighted:bg-destructive data-highlighted:text-destructive-foreground",
        className,
      )}
      {...props}
    >
      {icon}
      <span className="min-w-0 flex-1">{children}</span>
      {shortcut && (
        <Kbd
          keys={shortcut}
          className="ms-4 border-transparent bg-transparent px-0 text-inherit opacity-65"
        />
      )}
    </Base.Item>
  );
}

export interface DropdownMenuLinkProps extends Omit<Base.LinkItem.Props, "className" | "render"> {
  href: string;
  icon?: React.ReactNode;
  className?: string;
}

/** A destination in the menu. It is a real link. */
export function DropdownMenuLink({ icon, className, children, ...props }: DropdownMenuLinkProps) {
  const Link = useLink();
  return (
    <Base.LinkItem
      closeOnClick
      className={cn(itemRow, "text-inherit no-underline", className)}
      render={Link === "a" ? undefined : <Link href={props.href} />}
      {...props}
    >
      {icon}
      <span className="min-w-0 flex-1">{children}</span>
    </Base.LinkItem>
  );
}

export interface DropdownMenuCheckboxItemProps extends Omit<Base.CheckboxItem.Props, "className"> {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  className?: string;
}

const tick = "flex size-4 shrink-0 items-center justify-center";

/** Something in the menu that can be on or off. The menu stays open. */
export function DropdownMenuCheckboxItem({ className, children, ...props }: DropdownMenuCheckboxItemProps) {
  return (
    <Base.CheckboxItem className={cn(itemRow, className)} {...props}>
      <span className={tick}>
        <Base.CheckboxItemIndicator>
          <Check />
        </Base.CheckboxItemIndicator>
      </span>
      <span className="min-w-0 flex-1">{children}</span>
    </Base.CheckboxItem>
  );
}

/** Holds `DropdownMenuRadioItem`s, of which one is chosen. */
export function DropdownMenuRadioGroup(props: Base.RadioGroup.Props) {
  return <Base.RadioGroup {...props} />;
}

export interface DropdownMenuRadioItemProps extends Omit<Base.RadioItem.Props, "className"> {
  value: string;
  className?: string;
}

/** One choice in a `DropdownMenuRadioGroup`. */
export function DropdownMenuRadioItem({ className, children, ...props }: DropdownMenuRadioItemProps) {
  return (
    <Base.RadioItem className={cn(itemRow, className)} {...props}>
      <span className={tick}>
        <Base.RadioItemIndicator className="size-2 rounded-full bg-current" />
      </span>
      <span className="min-w-0 flex-1">{children}</span>
    </Base.RadioItem>
  );
}

export interface DropdownMenuGroupProps extends Omit<Base.Group.Props, "className"> {
  /** A title above the group. */
  label: React.ReactNode;
  className?: string;
}

/** Items that belong together, under a title. */
export function DropdownMenuGroup({ label, className, children, ...props }: DropdownMenuGroupProps) {
  return (
    <Base.Group className={className} {...props}>
      <Base.GroupLabel className="type-caption px-2.5 pt-1.5 pb-1 text-muted-foreground">
        {label}
      </Base.GroupLabel>
      {children}
    </Base.Group>
  );
}

/** A line between groups. */
export function DropdownMenuSeparator() {
  return <Base.Separator className="-mx-1.5 my-1.5 h-px bg-separator" />;
}

export interface DropdownMenuSubProps {
  /** The item that opens the second menu. */
  label: React.ReactNode;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

/** A menu inside the menu. One level is enough. */
export function DropdownMenuSub({ label, icon, children }: DropdownMenuSubProps) {
  const container = usePortalContainer();
  return (
    <Base.SubmenuRoot>
      <Base.SubmenuTrigger className={cn(itemRow, "data-popup-open:bg-accent")}>
        {icon}
        <span className="min-w-0 flex-1">{label}</span>
        <ChevronRight className="-me-1 text-muted-foreground" />
      </Base.SubmenuTrigger>
      <Base.Portal container={container}>
        <Base.Positioner alignOffset={-6} sideOffset={2} collisionPadding={8} className="z-60 outline-none">
          <Base.Popup className={cn(popupBox, panel)}>{children}</Base.Popup>
        </Base.Positioner>
      </Base.Portal>
    </Base.SubmenuRoot>
  );
}

export interface ContextMenuProps {
  /** The area that listens for a right click or a long press. */
  children: React.ReactNode;
  /** `DropdownMenuItem`s and the other parts of a dropdown menu. */
  menu: React.ReactNode;
  className?: string;
}

/**
 * The same kind of menu, opened with a right click or a long press.
 *
 * **Use** as a shortcut in dense tools. Everything in it has to be reachable another way too,
 * because nothing shows that it exists.
 */
export function ContextMenu({ children, menu, className }: ContextMenuProps) {
  const container = usePortalContainer();
  return (
    <BaseContext.Root>
      <BaseContext.Trigger className={className}>{children}</BaseContext.Trigger>
      <BaseContext.Portal container={container}>
        <BaseContext.Positioner collisionPadding={8} className="z-60 outline-none">
          <BaseContext.Popup className={cn(popupBox, panel)}>{menu}</BaseContext.Popup>
        </BaseContext.Positioner>
      </BaseContext.Portal>
    </BaseContext.Root>
  );
}
