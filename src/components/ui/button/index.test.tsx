/**
 * @jest-environment jsdom
 */

import React from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  TestContainer,
  EventHelpers,
  A11yHelpers,
  StyleHelpers,
} from "../../../test/helpers";
import { Button } from "./index";

let testContainer: TestContainer;

beforeEach(() => {
  testContainer = new TestContainer();
  testContainer.setup();
});

afterEach(() => {
  testContainer.cleanup();
  // console.warn の spy が後続テストに漏れないよう必ず復元する
  vi.restoreAllMocks();
});

describe("Button", () => {
  describe("Basic Rendering", () => {
    it("renders a button element", () => {
      testContainer.render(<Button>Click me</Button>);

      const button = testContainer.queryButton();

      expect(button).toBeTruthy();
      expect(button.tagName).toBe("BUTTON");
      expect(button.textContent).toBe("Click me");
    });

    it("renders with default type button", () => {
      testContainer.render(<Button>Default Button</Button>);

      const button = testContainer.queryButton();

      expect(button.type).toBe("button");
    });

    it("renders with specified type", () => {
      testContainer.render(<Button type="submit">Submit Button</Button>);

      const button = testContainer.queryButton();

      expect(button.type).toBe("submit");
    });
  });

  describe("Variant Styles", () => {
    it("applies solid variant by default", () => {
      testContainer.render(<Button>Solid Button</Button>);

      const button = testContainer.queryButton();

      expect(StyleHelpers.hasClass(button, "border")).toBe(false);
      expect(StyleHelpers.hasClass(button, "shadow-base")).toBe(true);
    });

    it("applies solid primary variant classes", () => {
      testContainer.render(
        <Button variant="solid" theme="primary">
          Primary Button
        </Button>
      );

      const button = testContainer.queryButton();

      expect(
        StyleHelpers.hasClass(button, "bg-surface-primary-high-enabled")
      ).toBe(true);
      expect(StyleHelpers.hasClass(button, "text-text-inverse")).toBe(true);
    });

    it("applies solid neutral variant classes", () => {
      testContainer.render(
        <Button variant="solid" theme="neutral">
          neutral Button
        </Button>
      );

      const button = testContainer.queryButton();

      expect(
        StyleHelpers.hasClass(button, "bg-surface-neutral-high-enabled")
      ).toBe(true);
      expect(StyleHelpers.hasClass(button, "text-text-inverse")).toBe(true);
    });

    it("applies outline variant classes", () => {
      testContainer.render(<Button variant="outline">Outline Button</Button>);

      const button = testContainer.queryButton();

      expect(StyleHelpers.hasClass(button, "border")).toBe(true);
      expect(StyleHelpers.hasClass(button, "shadow-base")).toBe(true);
    });

    it("applies negative theme classes", () => {
      testContainer.render(<Button theme="negative">Delete Button</Button>);

      const button = testContainer.queryButton();

      expect(
        StyleHelpers.hasClass(button, "bg-surface-negative-high-enabled")
      ).toBe(true);
      expect(StyleHelpers.hasClass(button, "text-text-inverse")).toBe(true);
    });

    it("applies ghost variant classes", () => {
      testContainer.render(<Button variant="ghost">Ghost Button</Button>);

      const button = testContainer.queryButton();

      expect(StyleHelpers.hasClass(button, "border")).toBe(false);
    });
  });

  describe("Size Variants", () => {
    it("applies medium size by default", () => {
      testContainer.render(<Button>Medium Button</Button>);

      const button = testContainer.queryButton();

      expect(StyleHelpers.hasClass(button, "h-10")).toBe(true);
      expect(StyleHelpers.hasClass(button, "px-4")).toBe(true);
    });

    it("applies small size classes", () => {
      testContainer.render(<Button size="sm">Small Button</Button>);

      const button = testContainer.queryButton();

      expect(StyleHelpers.hasClass(button, "h-8")).toBe(true);
      expect(StyleHelpers.hasClass(button, "px-3")).toBe(true);
    });

    it("small サイズの文字は sm の Input / Select と同じ 14px（character-2）になる", () => {
      testContainer.render(<Button size="sm">Small Button</Button>);

      const button = testContainer.queryButton();

      expect(StyleHelpers.hasClass(button, "character-2-bold-pro")).toBe(true);
      expect(StyleHelpers.hasClass(button, "character-1-bold-pro")).toBe(false);
    });

    it("applies large size classes", () => {
      testContainer.render(<Button size="lg">Large Button</Button>);

      const button = testContainer.queryButton();

      expect(StyleHelpers.hasClass(button, "h-12")).toBe(true);
      expect(StyleHelpers.hasClass(button, "px-5")).toBe(true);
    });
  });

  describe("User Interactions", () => {
    it("calls onClick when clicked", () => {
      const handleClick = vi.fn();
      testContainer.render(<Button onClick={handleClick}>Click me</Button>);
      const button = testContainer.queryButton();

      EventHelpers.click(button);

      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("does not call onClick when disabled", () => {
      const handleClick = vi.fn();
      testContainer.render(
        <Button onClick={handleClick} isDisabled>
          Disabled Button
        </Button>
      );
      const button = testContainer.queryButton();

      EventHelpers.click(button);

      expect(handleClick).not.toHaveBeenCalled();
    });

    it("responds to keyboard activation (Enter key)", () => {
      const handleKeyDown = vi.fn();
      testContainer.render(
        <Button onKeyDown={handleKeyDown}>Keyboard Button</Button>
      );
      const button = testContainer.queryButton();

      EventHelpers.focus(button);
      EventHelpers.keyDown(button, "Enter");

      expect(handleKeyDown).toHaveBeenCalledTimes(1);
    });

    it("responds to keyboard activation (Space key)", () => {
      const handleKeyDown = vi.fn();
      testContainer.render(
        <Button onKeyDown={handleKeyDown}>Space Button</Button>
      );
      const button = testContainer.queryButton();

      EventHelpers.focus(button);
      EventHelpers.keyDown(button, " ");

      expect(handleKeyDown).toHaveBeenCalledTimes(1);
    });

    it("does not call onKeyDown when disabled", () => {
      const handleKeyDown = vi.fn();
      testContainer.render(
        <Button onKeyDown={handleKeyDown} isDisabled>
          Disabled Key Button
        </Button>
      );
      const button = testContainer.queryButton();

      EventHelpers.keyDown(button, "Enter");
      EventHelpers.keyDown(button, " ");

      expect(handleKeyDown).not.toHaveBeenCalled();
    });
  });

  describe("Disabled State", () => {
    it("sets disabled attribute when isDisabled prop is true", () => {
      testContainer.render(<Button isDisabled>Disabled Button</Button>);
      const button = testContainer.queryButton();

      expect(A11yHelpers.isDisabled(button)).toBe(true);
    });

    it("is not focusable when disabled", () => {
      testContainer.render(<Button isDisabled>Disabled Button</Button>);
      const button = testContainer.queryButton();

      EventHelpers.focus(button);

      expect(document.activeElement).not.toBe(button);
    });
  });

  describe("Disabled Utilities", () => {
    // disabled: を足したのに aria-disabled: を足し忘れると asChild で配色が欠ける。
    // 逆に aria-disabled: だけ書くと native button で配色が欠けるので、両方向を確認する。
    // Button は無効時も loading 用 compound を使うため isLoading も軸に入れる
    it.each(
      (["solid", "outline", "ghost"] as const).flatMap(variant =>
        (["primary", "neutral", "negative"] as const).flatMap(theme =>
          [false, true].map(isLoading => [variant, theme, isLoading] as const)
        )
      )
    )(
      "pairs every disabled utility with an aria-disabled counterpart (%s / %s / loading=%s)",
      (variant, theme, isLoading) => {
        testContainer.render(
          <Button
            variant={variant}
            theme={theme}
            isDisabled
            isLoading={isLoading}
          >
            Disabled
          </Button>
        );
        const classes = Array.from(testContainer.queryButton().classList);
        const suffixesOf = (prefix: string) =>
          classes
            .filter(name => name.startsWith(prefix))
            .map(name => name.slice(prefix.length))
            .sort();

        const disabledUtilities = suffixesOf("disabled:");

        // base の disabled:cursor-not-allowed だけでは空振りなので、配色クラスの存在も要求する
        expect(
          disabledUtilities.filter(name => name !== "cursor-not-allowed").length
        ).toBeGreaterThanOrEqual(1);
        expect(suffixesOf("aria-disabled:")).toEqual(disabledUtilities);
      }
    );
  });

  describe("Loading State", () => {
    it("shows loading indicator when isLoading prop is true", () => {
      testContainer.render(<Button isLoading>Loading Button</Button>);

      const container = testContainer.getContainer();
      const loadingIndicator = container.querySelector(
        '[data-testid="loading-spinner"]'
      );

      expect(loadingIndicator).toBeTruthy();
    });

    it("sets aria-busy when isLoading", () => {
      testContainer.render(<Button isLoading>Loading Button</Button>);
      const button = testContainer.queryButton();

      expect(button.getAttribute("aria-busy")).toBe("true");
    });

    it("is disabled when isLoading", () => {
      testContainer.render(<Button isLoading>Loading Button</Button>);
      const button = testContainer.queryButton();

      expect(A11yHelpers.isDisabled(button)).toBe(true);
    });

    it("does not call onClick when isLoading", () => {
      const handleClick = vi.fn();
      testContainer.render(
        <Button onClick={handleClick} isLoading>
          Loading Button
        </Button>
      );
      const button = testContainer.queryButton();

      EventHelpers.click(button);

      expect(handleClick).not.toHaveBeenCalled();
    });
  });

  describe("Accessibility", () => {
    it("has proper ARIA attributes", () => {
      testContainer.render(<Button aria-label="Close dialog">×</Button>);
      const button = testContainer.queryButton();

      expect(A11yHelpers.hasAriaLabel(button, "Close dialog")).toBe(true);
    });

    it("is focusable when not disabled", () => {
      testContainer.render(<Button>Focusable Button</Button>);
      const button = testContainer.queryButton();

      EventHelpers.focus(button);

      expect(document.activeElement).toBe(button);
    });

    it("supports aria-describedby for additional context", () => {
      testContainer.render(
        <div>
          <Button aria-describedby="help-text">Help Button</Button>
          <div id="help-text">This button provides help</div>
        </div>
      );
      const button = testContainer.queryButton();

      expect(A11yHelpers.hasAriaDescribedBy(button)).toBe(true);
    });

    it("has proper role attribute", () => {
      testContainer.render(<Button>Button</Button>);
      const button = testContainer.queryButton();

      expect(
        button.getAttribute("role") === "button" || button.tagName === "BUTTON"
      ).toBe(true);
    });
  });

  describe("Custom Props", () => {
    it("applies custom className", () => {
      testContainer.render(
        <Button className="custom-class">Custom Button</Button>
      );
      const button = testContainer.queryButton();

      expect(StyleHelpers.hasClass(button, "custom-class")).toBe(true);
    });

    it("supports data attributes", () => {
      testContainer.render(
        <Button data-testid="test-button" data-analytics="click-event">
          Data Button
        </Button>
      );
      const button = testContainer.queryButton();

      expect(button.getAttribute("data-testid")).toBe("test-button");
      expect(button.getAttribute("data-analytics")).toBe("click-event");
    });
  });
  describe("Icon Integration", () => {
    it("renders with prefix icon", () => {
      testContainer.render(<Button prefixIcon="plus">Add Item</Button>);

      const container = testContainer.getContainer();
      const icon = container.querySelector('span[aria-hidden="true"]');

      expect(icon).toBeTruthy();
      expect(icon?.textContent).toBe("plus");
    });

    it("renders with suffix icon", () => {
      testContainer.render(<Button suffixIcon="arrow-right">Next Step</Button>);

      const container = testContainer.getContainer();
      const icons = container.querySelectorAll('span[aria-hidden="true"]');
      const suffixIcon = Array.from(icons).find(
        icon => icon.textContent === "arrow-right"
      );

      expect(suffixIcon).toBeTruthy();
    });

    it("renders with both prefix and suffix icons", () => {
      testContainer.render(
        <Button prefixIcon="download" suffixIcon="external-link">
          Download File
        </Button>
      );

      const container = testContainer.getContainer();
      const icons = container.querySelectorAll('span[aria-hidden="true"]');
      const prefixIcon = Array.from(icons).find(
        icon => icon.textContent === "download"
      );
      const suffixIcon = Array.from(icons).find(
        icon => icon.textContent === "external-link"
      );

      expect(prefixIcon).toBeTruthy();
      expect(suffixIcon).toBeTruthy();
    });
  });

  describe("Error Handling", () => {
    it("handles missing children gracefully", () => {
      const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
      expect(() => {
        testContainer.render(<Button />);
      }).not.toThrow();

      expect(warnSpy).toHaveBeenCalledWith(
        expect.stringContaining("[Button] Accessible name is missing")
      );
      warnSpy.mockRestore();

      const button = testContainer.queryButton();
      expect(button).toBeTruthy();
    });

    it("does not warn when aria-label is provided even without children", () => {
      const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
      testContainer.render(<Button aria-label="Close" />);
      testContainer.queryButton();

      expect(warnSpy).not.toHaveBeenCalled();
      warnSpy.mockRestore();
    });

    it("warns when pointer-down style handlers are provided (deprecated for a11y)", () => {
      const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});

      testContainer.render(
        <Button onPointerDown={() => {}}>PointerDown Button</Button>
      );
      testContainer.queryButton();

      expect(warnSpy).toHaveBeenCalledWith(
        expect.stringContaining(
          "[Button] onMouseDown/onPointerDown/onTouchStart are deprecated"
        )
      );
      warnSpy.mockRestore();
    });

    it("marks aria-disabled and applies the aria-disabled styles when asChild is disabled", () => {
      testContainer.render(
        <Button asChild isDisabled>
          <a href="/about">Disabled Link</a>
        </Button>
      );

      const link = testContainer.querySelector<HTMLAnchorElement>("a");
      expect(link.getAttribute("aria-disabled")).toBe("true");
      expect(link.getAttribute("data-disabled")).toBe("true");

      expect(
        StyleHelpers.hasClass(
          link,
          "aria-disabled:bg-surface-primary-high-disabled"
        )
      ).toBe(true);
    });

    it("handles rapid clicks gracefully", () => {
      const handleClick = vi.fn();
      testContainer.render(<Button onClick={handleClick}>Rapid Click</Button>);
      const button = testContainer.queryButton();

      EventHelpers.click(button);
      EventHelpers.click(button);
      EventHelpers.click(button);

      expect(handleClick).toHaveBeenCalledTimes(3);
    });

    it("handles invalid variant gracefully", () => {
      expect(() => {
        testContainer.render(
          // @ts-expect-error Testing invalid variant
          <Button variant="invalid">Invalid Variant</Button>
        );
      }).not.toThrow();

      const button = testContainer.queryButton();
      expect(button).toBeTruthy();
    });
  });

  describe("Integration", () => {
    it("works in form context", () => {
      const handleSubmit = vi.fn(e => e.preventDefault());
      testContainer.render(
        <form onSubmit={handleSubmit}>
          <Button type="submit">Submit Form</Button>
        </form>
      );
      const button = testContainer.queryButton();

      EventHelpers.click(button);

      expect(handleSubmit).toHaveBeenCalledTimes(1);
    });

    it.skip("supports asChild pattern for polymorphic rendering", () => {
      // asChild は Radix Slot の都合で jsdom では安定しないので、下の AsChild Behavior とブラウザで確かめる
    });
  });

  describe("AsChild Behavior", () => {
    // 対象の props を網羅して検証する（1 つ落とし忘れても検知できるようにするため）
    const BUTTON_ONLY_PROPS = {
      type: "submit",
      form: "my-form",
      formAction: "/submit",
      formEncType: "multipart/form-data",
      formMethod: "post",
      formNoValidate: true,
      formTarget: "_blank",
      value: "save",
      popoverTarget: "sheet",
      popoverTargetAction: "toggle",
    } as const;

    const BUTTON_ONLY_ATTRIBUTES = [
      "type",
      "form",
      "formaction",
      "formenctype",
      "formmethod",
      "formnovalidate",
      "formtarget",
      "value",
      "popovertarget",
      "popovertargetaction",
    ] as const;

    it("drops every button-only prop on a non-button slotted element", () => {
      const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});

      testContainer.render(
        <Button asChild {...BUTTON_ONLY_PROPS}>
          <a href="/about">About</a>
        </Button>
      );
      const link = testContainer.querySelector<HTMLAnchorElement>("a");

      for (const attribute of BUTTON_ONLY_ATTRIBUTES) {
        expect(link.hasAttribute(attribute)).toBe(false);
      }
      expect(warnSpy).toHaveBeenCalledWith(
        expect.stringContaining("は無視されます")
      );
    });

    it("forwards every button-only prop to a slotted native button", () => {
      testContainer.render(
        <Button asChild {...BUTTON_ONLY_PROPS}>
          <button>Slotted</button>
        </Button>
      );
      const button = testContainer.queryButton();

      for (const attribute of BUTTON_ONLY_ATTRIBUTES) {
        expect(button.hasAttribute(attribute)).toBe(true);
      }
    });

    it("does not forward button-only attributes to a non-button slotted element", () => {
      const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});

      testContainer.render(
        <Button asChild type="submit" isDisabled>
          <a href="/about">About</a>
        </Button>
      );
      const link = testContainer.querySelector<HTMLAnchorElement>("a");

      expect(link.hasAttribute("type")).toBe(false);
      expect(link.hasAttribute("disabled")).toBe(false);
      expect(link.getAttribute("aria-disabled")).toBe("true");
      expect(warnSpy).toHaveBeenCalledWith(
        expect.stringContaining("type は無視されます")
      );
    });

    it("forwards the native disabled state to a slotted button", () => {
      testContainer.render(
        <Button asChild isDisabled>
          <button>Slotted</button>
        </Button>
      );
      const button = testContainer.queryButton();

      expect(button.disabled).toBe(true);
      expect(button.hasAttribute("aria-disabled")).toBe(false);
      // native button では disabled: 側が発火するので、そちらのクラスが乗っていること
      expect(
        StyleHelpers.hasClass(
          button,
          "disabled:bg-surface-primary-high-disabled"
        )
      ).toBe(true);
    });

    // border は有効時のクラスを上書きする必要があるため、outline も確認する
    it.each([
      ["outline", "aria-disabled:border-border-primary-low"],
      ["ghost", "aria-disabled:text-text-primary-disabled"],
    ] as const)(
      "applies the aria-disabled utilities for the %s variant on a slotted link",
      (variant, utility) => {
        testContainer.render(
          <Button asChild variant={variant} isDisabled>
            <a href="/about">About</a>
          </Button>
        );

        expect(
          StyleHelpers.hasClass(
            testContainer.querySelector<HTMLAnchorElement>("a"),
            utility
          )
        ).toBe(true);
      }
    );

    it("keeps rendering the slotted element while loading", () => {
      const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});

      testContainer.render(
        <Button asChild isLoading>
          <a href="/about">About</a>
        </Button>
      );
      const link = testContainer.querySelector<HTMLAnchorElement>("a");

      // ローディングは無効扱いだが、配色はローディング用 compound が当たる
      expect(link.getAttribute("aria-disabled")).toBe("true");
      expect(
        StyleHelpers.hasClass(
          link,
          "aria-disabled:bg-surface-primary-high-enabled"
        )
      ).toBe(true);
      expect(EventHelpers.click(link, { cancelable: true })).toBe(false);

      warnSpy.mockRestore();
    });

    it("blocks activation when the caller sets aria-disabled directly", () => {
      const handleClick = vi.fn();

      testContainer.render(
        <Button aria-disabled onClick={handleClick}>
          Soft disabled
        </Button>
      );
      const button = testContainer.queryButton();

      expect(button.disabled).toBe(false);
      expect(button.getAttribute("aria-disabled")).toBe("true");
      expect(EventHelpers.click(button, { cancelable: true })).toBe(false);
      expect(handleClick).not.toHaveBeenCalled();
    });

    it("defaults the slotted button's type to button", () => {
      testContainer.render(
        <Button asChild>
          <button>Slotted</button>
        </Button>
      );

      expect(testContainer.queryButton().getAttribute("type")).toBe("button");
    });

    it("keeps the slotted button's own type", () => {
      testContainer.render(
        <Button asChild>
          <button type="submit">Slotted</button>
        </Button>
      );

      expect(testContainer.queryButton().getAttribute("type")).toBe("submit");
    });

    // Radix Slot は子のハンドラを先に呼ぶため、capture フェーズで止める必要がある
    it("suppresses the slotted element's own onClick when disabled", () => {
      const handleClick = vi.fn();
      const slottedClick = vi.fn();

      testContainer.render(
        <Button asChild isDisabled onClick={handleClick}>
          <a href="/about" onClick={slottedClick}>
            About
          </a>
        </Button>
      );
      const link = testContainer.querySelector<HTMLAnchorElement>("a");

      const notCanceled = EventHelpers.click(link, { cancelable: true });

      expect(handleClick).not.toHaveBeenCalled();
      expect(slottedClick).not.toHaveBeenCalled();
      expect(notCanceled).toBe(false);
    });

    it("suppresses Enter activation when the slotted element is disabled", () => {
      const handleKeyDown = vi.fn();
      const slottedKeyDown = vi.fn();

      testContainer.render(
        <Button asChild isDisabled onKeyDown={handleKeyDown}>
          <a href="/about" onKeyDown={slottedKeyDown}>
            About
          </a>
        </Button>
      );
      const link = testContainer.querySelector<HTMLAnchorElement>("a");

      const notCanceled = EventHelpers.keyDown(link, "Enter", {
        cancelable: true,
      });

      expect(handleKeyDown).not.toHaveBeenCalled();
      expect(slottedKeyDown).not.toHaveBeenCalled();
      expect(notCanceled).toBe(false);
    });

    it("passes capture handlers through when enabled and blocks them when disabled", () => {
      const onClickCapture = vi.fn();
      const onKeyDownCapture = vi.fn();

      testContainer.render(
        <Button
          asChild
          onClickCapture={onClickCapture}
          onKeyDownCapture={onKeyDownCapture}
        >
          <a
            href="/about"
            onClick={event => {
              event.preventDefault();
            }}
          >
            About
          </a>
        </Button>
      );
      const link = testContainer.querySelector<HTMLAnchorElement>("a");

      EventHelpers.click(link, { cancelable: true });
      EventHelpers.keyDown(link, "Enter", { cancelable: true });

      expect(onClickCapture).toHaveBeenCalledTimes(1);
      expect(onKeyDownCapture).toHaveBeenCalledTimes(1);

      testContainer.cleanup();
      testContainer.setup();
      vi.spyOn(console, "warn").mockImplementation(() => {});

      testContainer.render(
        <Button
          asChild
          isDisabled
          onClickCapture={onClickCapture}
          onKeyDownCapture={onKeyDownCapture}
        >
          <a href="/about">About</a>
        </Button>
      );
      const disabledLink = testContainer.querySelector<HTMLAnchorElement>("a");

      EventHelpers.click(disabledLink, { cancelable: true });
      EventHelpers.keyDown(disabledLink, "Enter", { cancelable: true });

      expect(onClickCapture).toHaveBeenCalledTimes(1);
      expect(onKeyDownCapture).toHaveBeenCalledTimes(1);
    });

    // 中クリックは click ではなく auxclick なので、別ガードが要る
    it("suppresses auxclick on a disabled slotted link", () => {
      vi.spyOn(console, "warn").mockImplementation(() => {});
      const slottedAuxClick = vi.fn();

      testContainer.render(
        <Button asChild isDisabled>
          <a href="/about" onAuxClick={slottedAuxClick}>
            About
          </a>
        </Button>
      );
      const link = testContainer.querySelector<HTMLAnchorElement>("a");

      const notCanceled = EventHelpers.auxClick(link, { cancelable: true });

      expect(slottedAuxClick).not.toHaveBeenCalled();
      expect(notCanceled).toBe(false);
    });

    it("gives the component's aria-disabled precedence only while disabled", () => {
      const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});

      testContainer.render(
        <Button asChild isDisabled aria-disabled={false}>
          <a href="/about">About</a>
        </Button>
      );

      expect(
        testContainer
          .querySelector<HTMLAnchorElement>("a")
          .getAttribute("aria-disabled")
      ).toBe("true");

      testContainer.cleanup();
      testContainer.setup();

      testContainer.render(
        <Button asChild aria-disabled>
          <a href="/about">About</a>
        </Button>
      );

      expect(
        testContainer
          .querySelector<HTMLAnchorElement>("a")
          .getAttribute("aria-disabled")
      ).toBe("true");

      warnSpy.mockRestore();
    });

    // Slot は子のハンドラを先に呼ぶため、capture 同士でも子が先になる。
    // 無効時は子の capture ハンドラを外してガードを先に効かせる
    it("suppresses the slotted element's own capture handlers when disabled", () => {
      vi.spyOn(console, "warn").mockImplementation(() => {});
      const slottedClickCapture = vi.fn();
      const slottedKeyDownCapture = vi.fn();

      testContainer.render(
        <Button asChild isDisabled>
          <a
            href="/about"
            onClickCapture={slottedClickCapture}
            onKeyDownCapture={slottedKeyDownCapture}
          >
            About
          </a>
        </Button>
      );
      const link = testContainer.querySelector<HTMLAnchorElement>("a");

      EventHelpers.click(link, { cancelable: true });
      EventHelpers.keyDown(link, "Enter", { cancelable: true });

      expect(slottedClickCapture).not.toHaveBeenCalled();
      expect(slottedKeyDownCapture).not.toHaveBeenCalled();
    });

    it("keeps the computed disabled state over the slotted button's own disabled", () => {
      testContainer.render(
        <Button asChild isDisabled>
          <button disabled={false}>Slotted</button>
        </Button>
      );

      expect(testContainer.queryButton().disabled).toBe(true);
    });

    it("warns when the slotted element has no accessible name", () => {
      const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});

      testContainer.render(
        <Button asChild>
          {/* アクセシブルネームが無いケースそのものを検証するため、意図的に空の <a> を使う */}
          {/* en: Intentionally an empty <a>: the missing accessible name is what is under test. */}
          {/* eslint-disable-next-line jsx-a11y/anchor-has-content */}
          <a href="/about" />
        </Button>
      );

      expect(warnSpy).toHaveBeenCalledWith(
        expect.stringContaining("[Button] Accessible name is missing")
      );
    });

    it("does not warn when the slotted element provides the accessible name", () => {
      const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});

      testContainer.render(
        <Button asChild>
          <a href="/about" aria-label="About" />
        </Button>
      );

      expect(warnSpy).not.toHaveBeenCalledWith(
        expect.stringContaining("[Button] Accessible name is missing")
      );
    });

    it("warns when asChild has no element child", () => {
      const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});

      testContainer.render(<Button asChild>text only</Button>);

      expect(warnSpy).toHaveBeenCalledWith(
        expect.stringContaining("[Button] asChild には単一の React 要素")
      );
      expect(testContainer.getContainer().innerHTML).toBe("");
    });

    it("passes click and keydown through when the slotted element is enabled", () => {
      const handleClick = vi.fn();
      const handleKeyDown = vi.fn();
      const slottedClick = vi.fn();

      testContainer.render(
        <Button asChild onClick={handleClick} onKeyDown={handleKeyDown}>
          <a
            href="/about"
            onClick={event => {
              // jsdom の未実装ナビゲーションを避けるため、差し込み側で既定動作を止める
              event.preventDefault();
              slottedClick();
            }}
          >
            About
          </a>
        </Button>
      );
      const link = testContainer.querySelector<HTMLAnchorElement>("a");

      EventHelpers.click(link, { cancelable: true });
      EventHelpers.keyDown(link, "Enter", { cancelable: true });

      expect(handleClick).toHaveBeenCalledTimes(1);
      expect(slottedClick).toHaveBeenCalledTimes(1);
      expect(handleKeyDown).toHaveBeenCalledTimes(1);
    });
  });

  describe("Ref Forwarding", () => {
    it("forwards ref to the button element", () => {
      const ref = React.createRef<HTMLButtonElement>();
      testContainer.render(<Button ref={ref}>Click me</Button>);

      expect(ref.current).toBeInstanceOf(HTMLButtonElement);
      expect(ref.current?.tagName).toBe("BUTTON");
    });

    it("forwards ref to the slotted anchor element via asChild", () => {
      const ref = React.createRef<HTMLAnchorElement>();
      testContainer.render(
        <Button asChild ref={ref}>
          <a href="/about">About</a>
        </Button>
      );

      expect(ref.current).toBeInstanceOf(HTMLAnchorElement);
      expect(ref.current?.tagName).toBe("A");
    });
  });
});

describe("Button（強制カラーモード）", () => {
  let container: TestContainer;

  beforeEach(() => {
    container = new TestContainer();
    container.setup();
  });

  afterEach(() => {
    container.cleanup();
  });

  it("solid は枠を描き、フォーカスは outline で示す（背景色と ring が消されても見える）", () => {
    container.render(<Button>保存</Button>);
    const element = container.querySelector("button") as HTMLElement;

    expect(element.className.split(/\s+/)).toEqual(
      expect.arrayContaining([
        "forced-colors:border",
        "outline-none",
        "focus-visible:outline-hidden",
      ])
    );
  });
});
