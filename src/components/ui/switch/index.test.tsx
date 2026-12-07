/**
 * @jest-environment jsdom
 */

import React from "react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import {
  TestContainer,
  EventHelpers,
  A11yHelpers,
  StyleHelpers,
} from "@/test/helpers";
import { Tooltip, TooltipTrigger, TooltipContent } from "../tooltip";
import { Switch } from "./index";

describe("Switch", () => {
  let testContainer: TestContainer;

  beforeEach(() => {
    testContainer = new TestContainer();
    testContainer.setup();
  });

  afterEach(() => {
    testContainer.cleanup();
  });

  describe("Basic Rendering", () => {
    it("renders switch with default medium size", () => {
      testContainer.render(<Switch />);
      const switchElement = testContainer.querySelector('[data-slot="switch"]');

      expect(switchElement).toBeDefined();
      expect(StyleHelpers.hasClass(switchElement, "h-6")).toBe(true);
      expect(StyleHelpers.hasClass(switchElement, "w-11")).toBe(true);
    });

    it("renders switch thumb element", () => {
      testContainer.render(<Switch />);
      const thumbElement = testContainer.querySelector(
        '[data-slot="switch-thumb"]'
      );

      expect(thumbElement).toBeDefined();
      expect(StyleHelpers.hasClass(thumbElement, "h-5")).toBe(true);
      expect(StyleHelpers.hasClass(thumbElement, "w-5")).toBe(true);
    });

    it("has proper role and default attributes", () => {
      testContainer.render(<Switch />);
      const switchElement = testContainer.querySelector('[data-slot="switch"]');

      expect(switchElement.getAttribute("role")).toBe("switch");
      expect(switchElement.getAttribute("data-state")).toBe("unchecked");
    });
  });

  describe("Size Variants", () => {
    it("applies small size classes correctly", () => {
      testContainer.render(<Switch size="sm" />);
      const switchElement = testContainer.querySelector('[data-slot="switch"]');
      const thumbElement = testContainer.querySelector(
        '[data-slot="switch-thumb"]'
      );

      expect(StyleHelpers.hasClass(switchElement, "h-4")).toBe(true);
      expect(StyleHelpers.hasClass(switchElement, "w-7")).toBe(true);
      expect(StyleHelpers.hasClass(thumbElement, "h-3")).toBe(true);
      expect(StyleHelpers.hasClass(thumbElement, "w-3")).toBe(true);
    });

    it("applies medium size classes correctly (default)", () => {
      testContainer.render(<Switch size="md" />);
      const switchElement = testContainer.querySelector('[data-slot="switch"]');
      const thumbElement = testContainer.querySelector(
        '[data-slot="switch-thumb"]'
      );

      expect(StyleHelpers.hasClass(switchElement, "h-6")).toBe(true);
      expect(StyleHelpers.hasClass(switchElement, "w-11")).toBe(true);
      expect(StyleHelpers.hasClass(thumbElement, "h-5")).toBe(true);
      expect(StyleHelpers.hasClass(thumbElement, "w-5")).toBe(true);
    });

    it("applies large size classes correctly", () => {
      testContainer.render(<Switch size="lg" />);
      const switchElement = testContainer.querySelector('[data-slot="switch"]');
      const thumbElement = testContainer.querySelector(
        '[data-slot="switch-thumb"]'
      );

      expect(StyleHelpers.hasClass(switchElement, "h-8")).toBe(true);
      expect(StyleHelpers.hasClass(switchElement, "w-[60px]")).toBe(true);
      expect(StyleHelpers.hasClass(thumbElement, "h-7")).toBe(true);
      expect(StyleHelpers.hasClass(thumbElement, "w-7")).toBe(true);
    });
  });

  describe("State Management", () => {
    it("renders in unchecked state by default", () => {
      testContainer.render(<Switch />);
      const switchElement = testContainer.querySelector('[data-slot="switch"]');

      expect(switchElement.getAttribute("data-state")).toBe("unchecked");
      expect(switchElement.getAttribute("aria-checked")).toBe("false");
    });

    it("renders in checked state when checked prop is true", () => {
      testContainer.render(<Switch checked={true} />);
      const switchElement = testContainer.querySelector('[data-slot="switch"]');

      expect(switchElement.getAttribute("data-state")).toBe("checked");
      expect(switchElement.getAttribute("aria-checked")).toBe("true");
    });

    it("supports controlled mode with checked prop", () => {
      const handleChange = vi.fn();
      testContainer.render(
        <Switch checked={false} onCheckedChange={handleChange} />
      );
      const switchElement = testContainer.querySelector('[data-slot="switch"]');

      expect(switchElement.getAttribute("data-state")).toBe("unchecked");

      EventHelpers.click(switchElement);

      expect(handleChange).toHaveBeenCalledWith(true);
    });

    it("supports uncontrolled mode without checked prop", () => {
      const handleChange = vi.fn();
      testContainer.render(<Switch onCheckedChange={handleChange} />);
      const switchElement = testContainer.querySelector('[data-slot="switch"]');

      EventHelpers.click(switchElement);

      expect(handleChange).toHaveBeenCalledWith(true);
    });
  });

  describe("User Interaction", () => {
    it("toggles state when clicked", () => {
      const handleChange = vi.fn();
      testContainer.render(<Switch onCheckedChange={handleChange} />);
      const switchElement = testContainer.querySelector('[data-slot="switch"]');

      EventHelpers.click(switchElement);

      expect(handleChange).toHaveBeenCalledWith(true);
    });

    it("handles keyboard interaction with Space key", () => {
      const handleKeyDown = vi.fn();
      testContainer.render(<Switch onKeyDown={handleKeyDown} />);
      const switchElement = testContainer.querySelector('[data-slot="switch"]');

      EventHelpers.keyDown(switchElement, " ");

      expect(handleKeyDown).toHaveBeenCalled();
    });

    it("handles keyboard interaction with Enter key", () => {
      const handleKeyDown = vi.fn();
      testContainer.render(<Switch onKeyDown={handleKeyDown} />);
      const switchElement = testContainer.querySelector('[data-slot="switch"]');

      EventHelpers.keyDown(switchElement, "Enter");

      expect(handleKeyDown).toHaveBeenCalled();
    });

    it("does not trigger interaction when disabled", () => {
      const handleChange = vi.fn();
      testContainer.render(<Switch disabled onCheckedChange={handleChange} />);
      const switchElement = testContainer.querySelector('[data-slot="switch"]');

      EventHelpers.click(switchElement);

      expect(handleChange).not.toHaveBeenCalled();
    });
  });

  describe("Disabled State", () => {
    it("applies disabled attribute when disabled prop is true", () => {
      testContainer.render(<Switch disabled />);
      const switchElement = testContainer.querySelector('[data-slot="switch"]');

      expect(A11yHelpers.isDisabled(switchElement)).toBe(true);
      expect(switchElement.getAttribute("data-disabled")).toBe("");
    });

    it("applies disabled styling to switch when disabled", () => {
      testContainer.render(<Switch disabled />);
      const switchElement = testContainer.querySelector('[data-slot="switch"]');

      expect(
        StyleHelpers.hasClass(switchElement, "disabled:cursor-not-allowed")
      ).toBe(true);
    });

    it("applies disabled styling to thumb when disabled and unchecked", () => {
      testContainer.render(<Switch disabled checked={false} />);
      const thumbElement = testContainer.querySelector(
        '[data-slot="switch-thumb"]'
      );

      // disabled styling should be applied to thumb
      expect(thumbElement.className).toContain(
        "data-[state=unchecked]:bg-surface-neutral-low-disabled"
      );
    });

    it("applies disabled styling to thumb when disabled and checked", () => {
      testContainer.render(<Switch disabled checked={true} />);
      const thumbElement = testContainer.querySelector(
        '[data-slot="switch-thumb"]'
      );

      // disabled styling should be applied to thumb
      expect(thumbElement.className).toContain(
        "data-[state=checked]:bg-surface-primary-low-disabled"
      );
    });
  });

  describe("Accessibility", () => {
    it("has proper ARIA attributes", () => {
      testContainer.render(<Switch />);
      const switchElement = testContainer.querySelector('[data-slot="switch"]');

      expect(A11yHelpers.hasRole(switchElement, "switch")).toBe(true);
      expect(switchElement.getAttribute("aria-checked")).toBe("false");
    });

    it("updates aria-checked when state changes", () => {
      testContainer.render(<Switch checked={true} />);
      const switchElement = testContainer.querySelector('[data-slot="switch"]');

      expect(switchElement.getAttribute("aria-checked")).toBe("true");
    });

    it("is focusable by default", () => {
      testContainer.render(<Switch />);
      const switchElement = testContainer.querySelector('[data-slot="switch"]');

      EventHelpers.focus(switchElement as HTMLElement);

      expect(document.activeElement).toBe(switchElement);
    });

    it("has proper focus styling classes", () => {
      testContainer.render(<Switch />);
      const switchElement = testContainer.querySelector('[data-slot="switch"]');

      expect(
        StyleHelpers.hasClass(switchElement, "focus-visible:outline-hidden")
      ).toBe(true);
      expect(StyleHelpers.hasClass(switchElement, "focus-visible:ring-2")).toBe(
        true
      );
    });

    it("supports custom aria-label", () => {
      testContainer.render(
        <Switch aria-label="通知を有効にする Enable notifications" />
      );
      const switchElement = testContainer.querySelector('[data-slot="switch"]');

      expect(
        A11yHelpers.hasAriaLabel(
          switchElement,
          "通知を有効にする Enable notifications"
        )
      ).toBe(true);
    });
  });

  describe("Custom Props", () => {
    it("applies custom className to switch", () => {
      testContainer.render(<Switch className="custom-switch" />);
      const switchElement = testContainer.querySelector('[data-slot="switch"]');

      expect(StyleHelpers.hasClass(switchElement, "custom-switch")).toBe(true);
    });

    it("forwards additional props to switch element", () => {
      testContainer.render(<Switch data-testid="my-switch" id="switch-1" />);
      const switchElement = testContainer.querySelector('[data-slot="switch"]');

      expect(switchElement.getAttribute("data-testid")).toBe("my-switch");
      expect(switchElement.getAttribute("id")).toBe("switch-1");
    });
  });

  describe("Edge Cases", () => {
    it("handles multiple rapid clicks gracefully", () => {
      const handleChange = vi.fn();
      testContainer.render(<Switch onCheckedChange={handleChange} />);
      const switchElement = testContainer.querySelector('[data-slot="switch"]');

      // Rapidly click multiple times
      EventHelpers.click(switchElement);
      EventHelpers.click(switchElement);
      EventHelpers.click(switchElement);

      // Should call handler for each click
      expect(handleChange).toHaveBeenCalledTimes(3);
    });

    it("handles undefined onCheckedChange gracefully", () => {
      expect(() => {
        testContainer.render(<Switch />);
        const switchElement = testContainer.querySelector(
          '[data-slot="switch"]'
        );
        EventHelpers.click(switchElement);
      }).not.toThrow();
    });

    it("maintains data-slot attributes for styling purposes", () => {
      testContainer.render(<Switch />);
      const switchElement = testContainer.querySelector('[data-slot="switch"]');
      const thumbElement = testContainer.querySelector(
        '[data-slot="switch-thumb"]'
      );

      expect(switchElement.getAttribute("data-slot")).toBe("switch");
      expect(thumbElement.getAttribute("data-slot")).toBe("switch-thumb");
    });

    it("handles size prop changes correctly", () => {
      // Test switching from one size to another
      testContainer.render(<Switch size="sm" />);
      let switchElement = testContainer.querySelector('[data-slot="switch"]');
      expect(StyleHelpers.hasClass(switchElement, "h-4")).toBe(true);

      // Re-render with different size
      testContainer.render(<Switch size="lg" />);
      switchElement = testContainer.querySelector('[data-slot="switch"]');
      expect(StyleHelpers.hasClass(switchElement, "h-8")).toBe(true);
    });
  });

  describe("Figma token mapping", () => {
    // Figma: Switch 1075:22224（2026-10-01 取得）。トラックに枠線の bind は無く padding/2
    // en: Figma Switch 1075:22224 (retrieved 2026-10-01): no border bind on the track, padding/2
    let testContainer: TestContainer;
    beforeEach(() => {
      testContainer = new TestContainer();
      testContainer.setup();
    });
    afterEach(() => {
      testContainer.cleanup();
    });

    it("applies track tokens for each state", () => {
      testContainer.render(<Switch />);
      const track = testContainer.querySelector('[data-slot="switch"]');
      [
        "data-[state=unchecked]:bg-surface-neutral-high-enabled",
        "data-[state=unchecked]:after:bg-surface-neutral-high-hover",
        "data-[state=checked]:bg-surface-primary-high-enabled",
        "data-[state=checked]:after:bg-surface-primary-high-hover",
        "disabled:data-[state=unchecked]:bg-surface-neutral-high-disabled",
        "disabled:data-[state=checked]:bg-surface-primary-high-disabled",
      ].forEach(cls => expect(track.className).toContain(cls));
    });

    it.each(["sm", "md", "lg"] as const)(
      "keeps a transparent 1px border + p-px (= padding/2) for forced-colors (%s)",
      size => {
        testContainer.render(<Switch size={size} />);
        const track = testContainer.querySelector('[data-slot="switch"]');
        const classes = track.className.split(/\s+/);
        ["border", "border-transparent", "p-px"].forEach(cls =>
          expect(classes).toContain(cls)
        );
        expect(
          classes.some((c: string) => /border-(neutral|primary)-/.test(c))
        ).toBe(false);
      }
    );

    it("applies thumb tokens", () => {
      testContainer.render(<Switch />);
      const thumb = testContainer.querySelector('[data-slot="switch-thumb"]');
      ["bg-surface-base-0", "shadow-raise"].forEach(cls =>
        expect(thumb.className).toContain(cls)
      );
    });
  });

  describe("モーション", () => {
    let testContainer: TestContainer;
    beforeEach(() => {
      testContainer = new TestContainer();
      testContainer.setup();
    });
    afterEach(() => {
      testContainer.cleanup();
    });

    it("つまみとトラックの色は、Small のトークンで同じタイミングで動く", () => {
      // GIVEN: Switch
      // en: GIVEN a switch
      testContainer.render(<Switch />);
      const track = testContainer.querySelector('[data-slot="switch"]');
      const thumb = testContainer.querySelector('[data-slot="switch-thumb"]');

      // THEN: つまみは状態変化のスプリングで移動する
      // en: THEN the thumb moves with the state-change spring
      [
        "transition-[translate]",
        "duration-(--motion-settle-duration-small)",
        "ease-(--motion-settle-ease)",
        "delay-(--motion-latency)",
      ].forEach(cls => expect(thumb.className).toContain(cls));

      // THEN: トラックの色はつまみと同じ遅れで変わる
      // en: THEN the track color changes with the same delay as the thumb
      [
        "transition-[background-color]",
        "duration-(--motion-color-duration-small)",
        "ease-(--motion-color-ease)",
        "delay-(--motion-color-delay)",
      ].forEach(cls => expect(track.className).toContain(cls));
    });

    it("ホバーの色は ::after の層で即時に切り替え、トラック自体は hover で色を変えない", () => {
      // GIVEN: Switch
      // en: GIVEN a switch
      testContainer.render(<Switch />);
      const track = testContainer.querySelector('[data-slot="switch"]');
      const classes: string[] = track.className.split(/\s+/);

      // THEN: ホバーは ::after の表示（opacity）を切り替えるだけで、opacity は動かさない
      // en: THEN hover only toggles the ::after layer's opacity, which is not transitioned
      expect(classes).toContain("hover:after:opacity-100");
      expect(classes.some(c => /^after:transition-.*opacity/.test(c))).toBe(
        false
      );
      // THEN: トラックの背景色に hover の指定が無い（あるとトランジションで動いてしまう）
      // en: THEN the track background has no hover variant (it would be transitioned)
      expect(classes.some(c => /(^|:)hover:bg-/.test(c))).toBe(false);
      expect(track.className).not.toMatch(/\btransition-(colors|all)\b/);
    });
  });
});

describe("Switch（強制カラーモード）", () => {
  let testContainer: TestContainer;

  beforeEach(() => {
    testContainer = new TestContainer();
    testContainer.setup();
  });

  afterEach(() => {
    testContainer.cleanup();
  });

  const renderSwitch = (props: { disabled?: boolean } = {}) => {
    testContainer.render(<Switch {...props} />);
    const track = testContainer.querySelector(
      '[data-slot="switch"]'
    ) as HTMLElement;
    const thumb = testContainer.querySelector(
      '[data-slot="switch-thumb"]'
    ) as HTMLElement;
    return {
      trackClasses: track.className.split(/\s+/),
      thumbClasses: thumb.className.split(/\s+/),
    };
  };

  it("トラックの色の上書きを止め、オンを Highlight の塗り・オフを枠だけで描く", () => {
    // Given / When: 有効なスイッチ
    const { trackClasses } = renderSwitch();

    // Then: 背景色が消されてもオン・オフが見分けられる
    expect(trackClasses).toEqual(
      expect.arrayContaining([
        "forced-colors:forced-color-adjust-none",
        "forced-colors:border-[CanvasText]",
        "forced-colors:data-[state=unchecked]:bg-[Canvas]!",
        "forced-colors:data-[state=checked]:bg-[Highlight]!",
        "forced-colors:focus-visible:ring-[CanvasText]",
      ])
    );
  });

  it("つまみをシステムカラーで塗り、オフは CanvasText・オンは HighlightText にする", () => {
    // Given / When: 有効なスイッチ
    const { thumbClasses } = renderSwitch();

    // Then: 背景色が消されてもつまみの位置が見える
    expect(thumbClasses).toEqual(
      expect.arrayContaining([
        "forced-colors:bg-[CanvasText]!",
        "forced-colors:data-[state=checked]:bg-[HighlightText]!",
      ])
    );
  });

  it("無効のときはトラックの枠とつまみを GrayText にする", () => {
    // Given / When: 無効なスイッチ
    const { trackClasses, thumbClasses } = renderSwitch({ disabled: true });

    // Then: 無効であることが強制カラーでも伝わる
    expect(trackClasses).toEqual(
      expect.arrayContaining([
        "forced-colors:disabled:border-[GrayText]",
        "forced-colors:disabled:data-[state=checked]:bg-[GrayText]!",
      ])
    );
    expect(thumbClasses).toEqual(
      expect.arrayContaining([
        "forced-colors:data-[disabled]:data-[state=unchecked]:bg-[GrayText]!",
        "forced-colors:data-[disabled]:data-[state=checked]:bg-[Canvas]!",
      ])
    );
  });

  it("TooltipTrigger の asChild で包んでも checked の data-state が残る", () => {
    // Given: Tooltip のトリガーにした Switch（Slot が data-state="closed" を渡してくる）
    testContainer.render(
      <Tooltip>
        <TooltipTrigger asChild>
          <Switch defaultChecked aria-label="通知" />
        </TooltipTrigger>
        <TooltipContent>通知を受け取る</TooltipContent>
      </Tooltip>
    );
    // Then: Switch 自身の状態が保たれる
    const element = testContainer
      .getContainer()
      .querySelector('[role="switch"]') as HTMLElement;
    expect(element.getAttribute("data-state")).toBe("checked");
    expect(element.getAttribute("aria-checked")).toBe("true");
  });
});
