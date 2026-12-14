/**
 * Copyright 2026 Goodpatch Inc.
 * SPDX-License-Identifier: Apache-2.0
 */
import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * アイコンサイズのスケール値（1-13）
 * en: Icon size scale values (1-13)
 *
 * | scale | px  |
 * |-------|-----|
 * | 1     | 12  |
 * | 2     | 14  |
 * | 3     | 16  |
 * | 4     | 18  |
 * | 5     | 20  |
 * | 6     | 22  |
 * | 7     | 24  |
 * | 8     | 28  |
 * | 9     | 32  |
 * | 10    | 36  |
 * | 11    | 42  |
 * | 12    | 48  |
 * | 13    | 54  |
 */
export type IconSize = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13;

export interface IconProps extends React.ComponentProps<"span"> {
  /**
   * 表示するアイコン名
   * en: Name of the icon to display
   */
  icon: string;
  /**
   * アイコンサイズ（スケール値 1-13）
   * en: Size of the icon (scale value 1-13)
   * @see IconSize
   */
  size?: IconSize;
  /**
   * 塗りつぶしアイコンかどうか
   * en: Whether the icon is filled
   */
  fill?: boolean;
}

/**
 * **概要 / Overview**
 *
 * - アイコンはテキスト情報を視覚表現でユーザーに提示するために使用するコンポーネントです。
 * - en: The Icon component is used to present textual information to users through visual representation.
 *
 * **アンチパターン / Anti-patterns**
 *
 * - `material-symbols-rounded` を `span` に直書きせず、`Icon` を使ってください。
 *   en: Use `Icon` instead of writing `material-symbols-rounded` directly on a span.
 *
 * ```tsx
 * // ✅ Correct
 * <Icon icon="content_copy" size={4} />
 *
 * // ❌ Wrong - className を直書きしない
 * <span className="material-symbols-rounded text-sm">content_copy</span>
 * ```
 *
 * **使用例 / Usage Example**
 *
 * ```tsx
 * <Icon icon="check" size={7} fill={true} />
 * ```
 *
 * @param {IconProps} props
 */
export function Icon({
  className,
  icon,
  size = 3,
  fill = false,
  ref,
  ...props
}: IconProps) {
  // 既存のclassNameにicon-X-fill-0の形式が含まれているかチェック
  const hasIconTypographyClass = className?.match(/icon-\d+-fill-\d+/);

  // サイズクラスの生成（既存のサイズクラスがない場合のみ）
  const fillValue = fill ? 1 : 0;
  const iconTypographyClass = hasIconTypographyClass
    ? ""
    : `icon-${size}-fill-${fillValue}`;

  return (
    <span
      ref={ref}
      // font-normal: アイコンの weight は 400（Figma の Icon と同じ）で統一。親要素（Button の bold 等）から
      // font-weight が継承されると疑似ボールド（faux bold）で太く描画されるため明示する。
      // en: Icons are unified at weight 400 (matching the Figma Icon). Set font-weight explicitly so an inherited
      // font-weight (e.g. bold Button labels) does not trigger faux-bold rendering.
      className={cn(
        iconTypographyClass,
        "select-none font-normal text-object-neutral-high",
        className
      )}
      aria-hidden="true"
      {...props}
    >
      {icon}
    </span>
  );
}
Icon.displayName = "Icon";
