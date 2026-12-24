/**
 * Copyright 2026 Goodpatch Inc.
 * SPDX-License-Identifier: Apache-2.0
 */
import * as React from "react";
import { cn } from "@/lib/utils";
import { Link } from "@/components/ui/link";

/**
 * **概要 / Overview**
 *
 * - パンくずはユーザーが現在のページ階層を理解し、親の階層へ戻るためのナビゲーションとして機能するコンポーネントです。
 * - en: The Breadcrumb component helps users understand the current page hierarchy and navigate back to parent levels.
 *
 * **使用例 / Usage Example**
 *
 * ```tsx
 * <Breadcrumb>
 *   <BreadcrumbList>
 *     <BreadcrumbItem>
 *       <BreadcrumbLink href="/">Home</BreadcrumbLink>
 *     </BreadcrumbItem>
 *     <BreadcrumbSeparator />
 *     <BreadcrumbItem>
 *       <BreadcrumbLink href="/">Link</BreadcrumbLink>
 *     </BreadcrumbItem>
 *     <BreadcrumbSeparator />
 *     <BreadcrumbItem>
 *       <BreadcrumbPage>Current Page</BreadcrumbPage>
 *     </BreadcrumbItem>
 *   </BreadcrumbList>
 * </Breadcrumb>
 * ```
 *
 * @param {BreadcrumbProps} props
 */
export function Breadcrumb({
  className,
  ...props
}: React.ComponentProps<"nav">) {
  return (
    <nav
      aria-label="breadcrumb"
      data-slot="breadcrumb"
      className={cn("w-full", className)}
      {...props}
    />
  );
}

/**
 * パンくずリスト（ol）
 * en: Breadcrumb list (ol)
 *
 * @param {React.ComponentProps<"ol">} props
 */
export function BreadcrumbList({
  className,
  ...props
}: React.ComponentProps<"ol">) {
  return (
    <ol
      data-slot="breadcrumb-list"
      className={cn("flex flex-wrap items-center break-words gap-1", className)}
      {...props}
    />
  );
}

/**
 * パンくずアイテム（li）
 * en: Breadcrumb item (li)
 *
 * @param {React.ComponentProps<"li">} props
 */
export function BreadcrumbItem({
  className,
  ...props
}: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="breadcrumb-item"
      className={cn("inline-flex items-center p-0.5", className)}
      {...props}
    />
  );
}

/**
 * パンくずリンク
 * en: Breadcrumb link
 *
 * @param {React.ComponentProps<typeof Link>} props
 */
export function BreadcrumbLink({
  className,
  ...props
}: React.ComponentProps<typeof Link>) {
  return (
    <Link
      data-slot="breadcrumb-link"
      className={cn("character-2-regular-pro", className)}
      {...props}
    />
  );
}

/**
 * パンくずの区切り（/など）
 * en: Breadcrumb separator (e.g. /)
 *
 * @param {React.ComponentProps<"span">} props
 */
export function BreadcrumbSeparator({
  className,
  children,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden="true"
      data-slot="breadcrumb-separator"
      className={cn(
        "character-2-regular-pro mx-1 text-text-neutral-low select-none",
        className
      )}
      {...props}
    >
      {children ?? "/"}
    </span>
  );
}

/**
 * 現在ページ表示用
 * en: Current page label (not a link)
 *
 * @param {React.ComponentProps<"span">} props
 */
export function BreadcrumbPage({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="breadcrumb-page"
      aria-current="page"
      className={cn(
        "character-2-regular-pro text-text-neutral-high cursor-default",
        className
      )}
      {...props}
    />
  );
}
