/**
 * @jest-environment jsdom
 */

import React from "react";
import { act, fireEvent } from "@testing-library/react";
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { TestContainer } from "@/test/helpers";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./index";

describe("Select", () => {
  let testContainer: TestContainer;

  beforeEach(() => {
    testContainer = new TestContainer();
    testContainer.setup();
  });

  afterEach(() => {
    testContainer.cleanup();
  });

  it("SelectItem はポインターカーソルを持つ", () => {
    testContainer.render(
      <Select open>
        <SelectTrigger>
          <SelectValue placeholder="選択してください" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="option1">Option 1</SelectItem>
        </SelectContent>
      </Select>
    );

    const item = document.querySelector('[data-slot="select-item"]');

    expect(item?.className).toContain("cursor-pointer");
  });

  // Portal を使う部品は jsdom では開いた状態を再現しにくいので、ブラウザのテストで確かめる

  it.todo("should render select trigger with placeholder");
  it.todo("should open dropdown when clicked");
  it.todo("should display options in dropdown");
  it.todo("should select option when clicked");
  it.todo("should close dropdown after selection");
  it.todo("should support keyboard navigation (arrow keys)");
  it.todo("should support search/filtering functionality");
  describe("Figma token mapping", () => {
    // Figma: Select 139:22300（2026-10-01 取得）
    const renderTrigger = (props: {
      isInvalid?: boolean;
      disabled?: boolean;
    }) => {
      testContainer.render(
        <Select>
          <SelectTrigger {...props}>
            <SelectValue placeholder="選択" />
          </SelectTrigger>
        </Select>
      );
      const trigger = testContainer.querySelector(
        '[data-slot="select-trigger"]'
      ) as HTMLElement;
      const icon = trigger.lastElementChild as HTMLElement;
      return { trigger, icon };
    };

    it.each([
      [
        "enabled",
        {},
        [
          "bg-surface-base-0",
          "border-border-neutral-extra-high-enabled",
          "hover:border-border-neutral-extra-high-hover",
          "data-[state=open]:border-border-neutral-extra-high-hover",
        ],
        "text-object-neutral-middle",
      ],
      [
        "invalid",
        { isInvalid: true },
        [
          "border-border-negative-extra-high-enabled",
          "hover:border-border-negative-extra-high-hover",
          "data-[state=open]:border-border-negative-extra-high-hover",
        ],
        "text-object-neutral-middle",
      ],
      [
        "disabled",
        { disabled: true },
        [
          "bg-surface-neutral-middle-disabled",
          "border-border-neutral-extra-high-disabled",
          "text-text-neutral-disabled",
        ],
        "text-object-neutral-disabled",
      ],
      [
        "invalid disabled",
        { isInvalid: true, disabled: true },
        [
          "bg-surface-neutral-middle-disabled",
          "border-border-negative-extra-high-disabled",
        ],
        "text-object-neutral-disabled",
      ],
    ])("applies %s trigger and icon tokens", (_, props, expected, iconCls) => {
      const { trigger, icon } = renderTrigger(props);
      expected.forEach(cls => expect(trigger.className).toContain(cls));
      expect(icon.className).toContain(iconCls);
    });
  });

  it.todo("should handle disabled state correctly");
  it.todo("should support multi-select mode");

  describe("モーション", () => {
    const options = (
      <>
        <SelectTrigger>
          <SelectValue placeholder="選択してください" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="option1">Option 1</SelectItem>
          <SelectItem value="option2">Option 2</SelectItem>
        </SelectContent>
      </>
    );
    const renderOpenSelect = (
      props: React.ComponentProps<typeof Select> = {}
    ) =>
      testContainer.render(
        <Select defaultOpen {...props}>
          {options}
        </Select>
      );
    const getContent = () =>
      document.querySelector('[data-slot="select-content"]') as HTMLElement;
    // jsdom は CSS を適用しないので、閉じるときだけ退場のアニメーションがかかるように差し替える
    const originalGetComputedStyle = window.getComputedStyle;
    const stubExitAnimation = () => {
      const original = originalGetComputedStyle;
      vi.spyOn(window, "getComputedStyle").mockImplementation(element => {
        const style = original(element);
        if (
          (element as HTMLElement).dataset?.slot === "select-content" &&
          (element as HTMLElement).hasAttribute("data-closing")
        ) {
          return { ...style, animationName: "motion-fade-out, motion-pop-out" };
        }
        return style;
      });
    };

    it("リストはトリガーの側から出て、矢印は開閉に合わせて回る", () => {
      renderOpenSelect();

      const content = document.querySelector(
        '[data-slot="select-content"]'
      ) as HTMLElement;
      const trigger = document.querySelector(
        '[data-slot="select-trigger"]'
      ) as HTMLElement;
      const arrow = trigger.querySelector(
        '[aria-hidden="true"]'
      ) as HTMLElement;

      [
        "data-[state=open]:animate-motion-pop-in",
        "data-[closing]:data-[state=open]:animate-motion-pop-out",
        "data-[side=bottom]:[--motion-pop-from-y:-1]",
      ].forEach(cls => expect(content.className).toContain(cls));
      expect(content.className).not.toMatch(
        /\b(animate-in|animate-out|duration-\d+)\b/
      );

      expect(trigger.className).toContain("group/select-trigger");
      [
        "duration-(--motion-settle-duration)",
        "ease-(--motion-settle-ease)",
        "group-data-[state=open]/select-trigger:rotate-180",
      ].forEach(cls => expect(arrow.className).toContain(cls));
    });

    it("項目を選ぶと値はすぐ反映し、見た目だけ点滅してから閉じる", () => {
      vi.useFakeTimers();
      const onOpenChange = vi.fn();
      const onValueChange = vi.fn();
      renderOpenSelect({ onOpenChange, onValueChange });
      const item = document.querySelectorAll(
        '[data-slot="select-item"]'
      )[1] as HTMLElement;

      fireEvent.keyDown(item, { key: "Enter" });

      expect(onValueChange).toHaveBeenCalledWith("option2");
      expect(onOpenChange).toHaveBeenCalledWith(false);
      expect(item).toHaveAttribute("data-blinking");
      expect(item.className).toContain("data-[blinking]:animate-motion-blink");
      expect(getContent()).not.toHaveAttribute("data-closing");

      act(() => {
        vi.advanceTimersByTime(160);
      });

      expect(getContent()).toBeNull();
      expect(onValueChange).toHaveBeenCalledTimes(1);
      expect(onOpenChange).toHaveBeenCalledTimes(1);
    });

    it("Esc で閉じるときは点滅せず、onOpenChange をすぐ呼ぶ", () => {
      const onOpenChange = vi.fn();
      renderOpenSelect({ onOpenChange });

      fireEvent.keyDown(getContent(), { key: "Escape" });

      expect(onOpenChange).toHaveBeenCalledWith(false);
      expect(document.querySelector("[data-blinking]")).toBeNull();
      expect(getContent()).toBeNull();
    });

    it("退場のアニメーションがあるときは、onOpenChange はすぐ呼び、再生し終えてからリストを外す", () => {
      stubExitAnimation();
      const onOpenChange = vi.fn();
      renderOpenSelect({ onOpenChange });
      const content = getContent();

      fireEvent.keyDown(content, { key: "Escape" });

      expect(onOpenChange).toHaveBeenCalledWith(false);
      expect(content).toHaveAttribute("data-closing");
      expect(getContent()).toBe(content);

      fireEvent.animationEnd(content);

      expect(getContent()).toBeNull();
    });

    it("制御側で open を false にしたときも、退場を再生してからリストを外す", () => {
      stubExitAnimation();
      testContainer.render(<Select open>{options}</Select>);
      const content = getContent();

      testContainer.render(<Select open={false}>{options}</Select>);

      expect(content).toHaveAttribute("data-closing");
      fireEvent.animationEnd(content);
      expect(getContent()).toBeNull();
    });
  });
});

describe("SelectItem（強制カラーモード）", () => {
  let testContainer: TestContainer;

  beforeEach(() => {
    testContainer = new TestContainer();
    testContainer.setup();
  });

  afterEach(() => {
    testContainer.cleanup();
  });

  it("フォーカス中の項目を Highlight / HighlightText で示し、背景色が消されても位置が見える", () => {
    testContainer.render(
      <Select open>
        <SelectTrigger>
          <SelectValue placeholder="選択してください" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="option1">Option 1</SelectItem>
        </SelectContent>
      </Select>
    );

    const item = document.querySelector(
      '[data-slot="select-item"]'
    ) as HTMLElement;

    expect(item.className.split(/\s+/)).toEqual(
      expect.arrayContaining([
        "forced-colors:focus:forced-color-adjust-none",
        "forced-colors:focus:bg-[Highlight]",
        "forced-colors:focus:text-[HighlightText]",
        "forced-colors:data-[disabled]:text-[GrayText]",
      ])
    );
  });
});

describe("SelectTrigger（強制カラーモード）", () => {
  let testContainer: TestContainer;

  beforeEach(() => {
    testContainer = new TestContainer();
    testContainer.setup();
  });

  afterEach(() => {
    testContainer.cleanup();
  });

  it("フォーカス時は outline-hidden にして、ring が消される強制カラーモードでも outline でフォーカスを示す", () => {
    testContainer.render(
      <Select>
        <SelectTrigger>
          <SelectValue placeholder="選択してください" />
        </SelectTrigger>
      </Select>
    );
    const trigger = testContainer.querySelector(
      '[data-slot="select-trigger"]'
    ) as HTMLElement;

    const classes = trigger.className.split(/\s+/);
    expect(classes).toContain("focus-visible:outline-hidden");
    expect(classes).not.toContain("focus-visible:outline-none");
  });
});
