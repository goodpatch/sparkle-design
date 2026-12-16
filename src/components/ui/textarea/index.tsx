/**
 * Copyright 2026 Goodpatch Inc.
 * SPDX-License-Identifier: Apache-2.0
 */
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * **概要 / Overview**
 *
 * - テキストエリアは複数行のテキストフィールドの形式でユーザーからの入力を取得するために使用するコンポーネントです。
 * - en: The Textarea component is used to capture user input in the form of multi-line text fields.
 */
const textareaVariants = cva(
  "flex w-full rounded-action border bg-surface-base-0 pt-2 pb-1 ring-offset-background placeholder:text-text-neutral-low focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-border-ring focus-visible:ring-offset-2 resize",
  {
    variants: {
      size: {
        md: "min-h-32 px-3 character-2-regular-pro",
        lg: "min-h-32 px-4 character-3-regular-pro",
      },
      isInvalid: {
        true: "border-border-negative-extra-high-enabled hover:border-border-negative-extra-high-hover focus-visible:border-border-negative-extra-high-hover",
        false:
          "border-border-neutral-extra-high-enabled hover:border-border-neutral-extra-high-hover focus-visible:border-border-neutral-extra-high-hover",
      },
      isDisabled: {
        false: "",
        true: "cursor-not-allowed text-text-neutral-disabled placeholder:text-text-neutral-disabled focus-visible:ring-0",
      },
    },
    compoundVariants: [
      {
        isInvalid: true,
        isDisabled: true,
        className:
          "bg-surface-neutral-middle-disabled border-border-negative-extra-high-disabled hover:border-border-negative-extra-high-disabled",
      },
      {
        isInvalid: false,
        isDisabled: true,
        className:
          "bg-surface-neutral-middle-disabled border-border-neutral-extra-high-disabled hover:border-border-neutral-extra-high-disabled",
      },
    ],
    defaultVariants: {
      size: "md",
      isInvalid: false,
      isDisabled: false,
    },
  }
);

/**
 * テキストエリアコンポーネントのプロパティ定義
 * 標準のTextarea属性に加えてバリアントプロパティを拡張
 */
export interface TextareaProps
  extends React.ComponentProps<"textarea">,
    VariantProps<typeof textareaVariants> {
  /**
   * エラー状態かどうか
   * en: Whether the textarea is in an error state
   */
  isInvalid?: boolean;
  /**
   * 無効状態かどうか
   * en: Whether the textarea is disabled
   */
  isDisabled?: boolean;
}

/**
 * **概要 / Overview**
 *
 * - テキストエリアは複数行のテキストフィールドの形式でユーザーからの入力を取得するために使用するコンポーネントです。
 * - en: The Textarea component is used to capture user input in the form of multi-line text fields.
 *
 * **使用例 / Usage Example**
 *
 * ```tsx
 * <Textarea size="md" placeholder="複数行のテキストを入力してください" />
 * ```
 *
 * @param {TextareaProps} props
 */
function Textarea({
  className,
  isInvalid,
  size,
  isDisabled,
  disabled,
  ref,
  ...props
}: TextareaProps) {
  const isTextareaDisabled = isDisabled ?? disabled;

  return (
    <textarea
      aria-invalid={isInvalid || undefined}
      className={cn(
        textareaVariants({
          size,
          isInvalid,
          isDisabled: isTextareaDisabled,
        }),
        className
      )}
      disabled={isTextareaDisabled}
      ref={ref}
      {...props}
    />
  );
}

Textarea.displayName = "Textarea";

export { Textarea, textareaVariants };
