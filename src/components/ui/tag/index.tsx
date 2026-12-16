/**
 * Copyright 2026 Goodpatch Inc.
 * SPDX-License-Identifier: Apache-2.0
 */
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const tagVariants = cva(
  "inline-flex items-center justify-center rounded-full h-fit min-w-0",
  {
    variants: {
      variant: {
        // 強制カラーモードでは背景色が消え、solid が ghost と見分けられなくなるので、このモードだけ 1px の枠を描く
        solid: "forced-colors:border",
        outline: "border",
        subtle: "",
      },
      size: {
        sm: "min-h-5 py-1 px-1.5 min-w-10 character-1-bold-pro",
        md: "min-h-6 py-1.5 px-2 min-w-12 character-1-bold-pro",
        lg: "min-h-7 py-1.5 px-2 min-w-14 character-2-bold-pro",
      },
      status: {
        neutral: "",
        info: "",
        success: "",
        warning: "",
        negative: "",
      },
    },
    compoundVariants: [
      {
        variant: "solid",
        status: "neutral",
        className: "bg-object-neutral-middle text-text-inverse",
      },
      {
        variant: "solid",
        status: "info",
        className: "bg-object-info text-text-inverse",
      },
      {
        variant: "solid",
        status: "success",
        className: "bg-object-success text-text-inverse",
      },
      {
        variant: "solid",
        status: "warning",
        className: "bg-object-warning text-text-inverse",
      },
      {
        variant: "solid",
        status: "negative",
        className: "bg-object-negative-enabled text-text-inverse",
      },

      {
        variant: "outline",
        status: "neutral",
        className:
          "border-border-neutral-middle text-text-neutral-middle bg-surface-base-0",
      },
      {
        variant: "outline",
        status: "info",
        className: "border-border-info text-text-info bg-surface-base-0",
      },
      {
        variant: "outline",
        status: "success",
        className: "border-border-success text-text-success bg-surface-base-0",
      },
      {
        variant: "outline",
        status: "warning",
        className: "border-border-warning text-text-warning bg-surface-base-0",
      },
      {
        variant: "outline",
        status: "negative",
        className:
          "border-border-negative-high text-text-negative-enabled bg-surface-base-0",
      },

      {
        variant: "subtle",
        status: "neutral",
        className: "bg-surface-neutral-middle-enabled text-text-neutral-middle",
      },
      {
        variant: "subtle",
        status: "info",
        className: "bg-surface-info-low text-text-info",
      },
      {
        variant: "subtle",
        status: "success",
        className: "bg-surface-success-low text-text-success",
      },
      {
        variant: "subtle",
        status: "warning",
        className: "bg-surface-warning-low text-text-warning",
      },
      {
        variant: "subtle",
        status: "negative",
        className:
          "bg-surface-negative-middle-enabled text-text-negative-enabled",
      },
    ],
    defaultVariants: {
      variant: "solid",
      size: "md",
      status: "neutral",
    },
  }
);

export interface TagProps
  extends React.ComponentProps<"div">,
    VariantProps<typeof tagVariants> {
  /** ステータスドットの表示 / en: Whether to show a status dot */
  body?: "none" | "status";
  /**
   * タグのラベルテキスト
   * en: Label text displayed inside the tag
   */
  children: React.ReactNode;
}

/**
 * **概要 / Overview**
 *
 * - タグは特定の要素にラベリングをすることで情報を分類・整理したり、情報にステータスを付与するために使用するコンポーネントです。
 * - en: The Tag component is used to categorize and organize information by labeling specific elements, or to assign status to information.
 *
 * **アンチパターン / Anti-patterns**
 *
 * - 通知数や件数などの数値情報には `Tag` を使わず、`Badge` を使ってください。
 *   en: Do not use `Tag` for numeric information such as notification counts. Use `Badge` instead.
 *
 * ```tsx
 * // ✅ Correct
 * <>
 *   <Tag status="success">完了</Tag>
 *   <Badge>3</Badge>
 * </>
 *
 * // ❌ Wrong - 件数表示に Tag を使わない
 * <Tag status="info">3件</Tag>
 * ```
 *
 * **使用例 / Usage Example**
 *
 * ```tsx
 * <Tag variant="solid" size="md" status="info">情報</Tag>
 * ```
 *
 * @param {TagProps} props
 */
function Tag({
  className,
  variant = "solid",
  size = "md",
  status = "neutral",
  body = "none",
  children,
  ref,
  ...props
}: TagProps) {
  return (
    <div
      ref={ref}
      className={cn(tagVariants({ variant, size, status, className }))}
      {...props}
    >
      {body === "status" && (
        <span
          aria-hidden="true"
          className={cn(
            "flex size-2.5 shrink-0 items-center justify-center",
            size === "sm" ? "mr-0.5" : "mr-1"
          )}
        >
          <span
            className={cn(
              "size-1.5 rounded-full",
              variant === "solid"
                ? "bg-object-inverse"
                : {
                    neutral: "bg-object-neutral-middle",
                    info: "bg-object-info",
                    success: "bg-object-success",
                    warning: "bg-object-warning",
                    negative: "bg-object-negative-enabled",
                  }[status ?? "neutral"]
            )}
          />
        </span>
      )}
      {/* ディセンダーの描画領域を確保し、負のmarginでtrim後の寸法を維持する */}
      <span className="min-w-0 truncate py-1 -my-1 [text-box-trim:trim-both] [text-box-edge:cap_alphabetic]">
        {children}
      </span>
    </div>
  );
}

Tag.displayName = "Tag";

export { Tag, tagVariants };
