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
import { Badge } from "./index";

let testContainer: TestContainer;

beforeEach(() => {
  testContainer = new TestContainer();
  testContainer.setup();
});

afterEach(() => {
  testContainer.cleanup();
});

describe("Badge", () => {
  describe("Basic Rendering", () => {
    it("2xsは8pxで数字を表示しない", () => {
      testContainer.render(
        <Badge size="2xs" isNumberVisible>
          5
        </Badge>
      );
      const badge = testContainer.querySelector("div");
      expect(badge.className).toContain("h-2");
      expect(badge.className).toContain("w-2");
      expect(badge.textContent).toBe("");
    });
    it("renders a basic badge with number", () => {
      testContainer.render(<Badge>5</Badge>);

      const badge = testContainer.querySelector("div");

      expect(badge).toBeTruthy();
      expect(badge.textContent).toBe("5");
    });

    it("renders with specified content", () => {
      testContainer.render(<Badge>99+</Badge>);

      const badge = testContainer.querySelector("div");

      expect(badge.textContent).toBe("99+");
    });

    it("applies base styles correctly", () => {
      testContainer.render(<Badge>3</Badge>);

      const badge = testContainer.querySelector("div");

      expect(badge.className).toContain("inline-flex");
      expect(badge.className).toContain("items-center");
      expect(badge.className).toContain("text-text-inverse");
      expect(badge.className).toContain("text-center");
      expect(badge.className).toContain("justify-center");
      expect(badge.className).toContain("rounded-full");
    });
  });

  describe("Size Variants", () => {
    it("applies medium size by default", () => {
      testContainer.render(<Badge>8</Badge>);

      const badge = testContainer.querySelector("div");

      expect(badge.className).toContain("min-w-6");
      expect(badge.className).toContain("py-0.5");
      expect(badge.className).toContain("px-1.5");
      expect(badge.className).toContain("character-1-bold-mono");
    });

    it("applies xs size correctly", () => {
      testContainer.render(<Badge size="xs">1</Badge>);

      const badge = testContainer.querySelector("div");

      expect(badge.className).toContain("w-3.5");
      expect(badge.className).toContain("h-3.5");
      expect(badge.className).toContain("min-w-3.5");
      expect(badge.textContent).toBe("");
    });

    it("applies sm size correctly", () => {
      testContainer.render(<Badge size="sm">2</Badge>);

      const badge = testContainer.querySelector("div");

      expect(badge.className).toContain("w-4");
      expect(badge.className).toContain("h-4");
      expect(badge.className).toContain("min-w-4");
      expect(badge.textContent).toBe("");
    });

    it("applies md size correctly", () => {
      testContainer.render(<Badge size="md">3</Badge>);

      const badge = testContainer.querySelector("div");

      expect(badge.className).toContain("min-w-6");
      expect(badge.className).toContain("py-0.5");
      expect(badge.className).toContain("px-1.5");
      expect(badge.className).toContain("character-1-bold-mono");
    });

    it("applies lg size correctly", () => {
      testContainer.render(<Badge size="lg">4</Badge>);

      const badge = testContainer.querySelector("div");

      expect(badge.className).toContain("min-w-8");
      expect(badge.className).toContain("py-1");
      expect(badge.className).toContain("px-1.5");
      expect(badge.className).toContain("character-3-bold-mono");
    });
  });

  describe("Variant Colors", () => {
    it("applies normal variant by default", () => {
      testContainer.render(<Badge>7</Badge>);

      const badge = testContainer.querySelector("div");

      expect(badge.className).toContain("bg-surface-primary-high-enabled");
    });

    it("applies normal variant correctly", () => {
      testContainer.render(<Badge variant="normal">8</Badge>);

      const badge = testContainer.querySelector("div");

      expect(badge.className).toContain("bg-surface-primary-high-enabled");
    });

    it("applies emphasis variant correctly", () => {
      testContainer.render(<Badge variant="emphasis">9</Badge>);

      const badge = testContainer.querySelector("div");

      expect(badge.className).toContain("bg-surface-negative-high-enabled");
    });
  });

  describe("Number Visibility", () => {
    it("shows number by default when isNumberVisible is true", () => {
      testContainer.render(<Badge isNumberVisible={true}>10</Badge>);

      const badge = testContainer.querySelector("div");

      expect(badge.textContent).toBe("10");
    });

    it("hides number when isNumberVisible is false", () => {
      testContainer.render(
        <Badge isNumberVisible={false} size="lg">
          11
        </Badge>
      );

      const badge = testContainer.querySelector("div");

      expect(badge.textContent).toBe("");
      expect(badge.className).toContain("h-8");
    });

    it("automatically hides number for small sizes", () => {
      const sizes = ["xs", "sm"] as const;

      sizes.forEach(size => {
        testContainer.render(<Badge size={size}>12</Badge>);

        const badge = testContainer.querySelector("div");

        expect(badge.textContent).toBe("");

        testContainer.cleanup();
        testContainer.setup();
      });
    });

    it("hides number when children is not provided", () => {
      testContainer.render(<Badge size="lg" />);

      const badge = testContainer.querySelector("div");

      expect(badge.textContent).toBe("");
      expect(badge.className).toContain("h-8");
    });
  });

  describe("Gap Feature", () => {
    it("does not apply gap by default", () => {
      testContainer.render(<Badge>13</Badge>);

      const badge = testContainer.querySelector("div");

      expect(badge.className).not.toContain("outline-border-inverse");
    });

    it("applies gap styles when isGapped is true", () => {
      testContainer.render(
        <Badge isGapped={true} size="lg">
          14
        </Badge>
      );

      const badge = testContainer.querySelector("div");

      expect(badge.className).toContain("outline-border-inverse");
      expect(badge.className).toContain("outline-4");
    });

    it("applies different outline width for different sizes", () => {
      const testCases = [
        { size: "2xs" as const, expectedOutline: "outline-2" },
        { size: "xs" as const, expectedOutline: "outline-4" },
        { size: "sm" as const, expectedOutline: "outline-4" },
        { size: "md" as const, expectedOutline: "outline-4" },
        { size: "lg" as const, expectedOutline: "outline-4" },
      ];

      testCases.forEach(({ size, expectedOutline }) => {
        testContainer.render(
          <Badge isGapped={true} size={size}>
            15
          </Badge>
        );

        const badge = testContainer.querySelector("div");

        expect(badge.className).toContain("outline-border-inverse");
        expect(badge.className).toContain(expectedOutline);

        testContainer.cleanup();
        testContainer.setup();
      });
    });
  });

  describe("User Interaction", () => {
    it("handles click events properly", async () => {
      const handleClick = vi.fn();
      testContainer.render(<Badge onClick={handleClick}>16</Badge>);

      const badge = testContainer.querySelector("div");
      await EventHelpers.click(badge);

      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("provides click event details", async () => {
      const handleClick = vi.fn();
      testContainer.render(<Badge onClick={handleClick}>17</Badge>);

      const badge = testContainer.querySelector("div");
      await EventHelpers.click(badge);

      expect(handleClick).toHaveBeenCalledWith(expect.any(Object));
      expect(handleClick.mock.calls[0][0].type).toBe("click");
    });

    it("supports keyboard interaction", async () => {
      const handleKeyDown = vi.fn();
      testContainer.render(
        <Badge onKeyDown={handleKeyDown} tabIndex={0}>
          18
        </Badge>
      );

      const badge = testContainer.querySelector("div");
      await EventHelpers.keyDown(badge, "Enter");

      expect(handleKeyDown).toHaveBeenCalledTimes(1);
    });
  });

  describe("Accessibility", () => {
    it("is accessible by default", () => {
      testContainer.render(<Badge>19</Badge>);

      const badge = testContainer.querySelector("div");

      expect(badge).toBeTruthy();
      expect(badge.getAttribute("aria-hidden")).toBe(null);
    });

    it("supports custom ARIA attributes", () => {
      const ariaLabel = "Notification count";
      testContainer.render(<Badge aria-label={ariaLabel}>20</Badge>);

      const badge = testContainer.querySelector("div");

      expect(badge.getAttribute("aria-label")).toBe(ariaLabel);
    });

    it("provides semantic meaning with role", () => {
      testContainer.render(<Badge role="status">21</Badge>);

      const badge = testContainer.querySelector("div");

      expect(badge.getAttribute("role")).toBe("status");
    });

    it("supports aria-live for dynamic content", () => {
      testContainer.render(<Badge aria-live="polite">22</Badge>);

      const badge = testContainer.querySelector("div");

      expect(badge.getAttribute("aria-live")).toBe("polite");
    });

    it("has proper focus styles", () => {
      testContainer.render(<Badge tabIndex={0}>23</Badge>);

      const badge = testContainer.querySelector("div");

      expect(badge.className).toContain("focus:outline-hidden");
      expect(badge.className).toContain("focus:ring-2");
      expect(badge.className).toContain("focus:ring-border-ring");
      expect(badge.className).toContain("focus:ring-offset-2");
    });
  });

  describe("Custom Properties", () => {
    it("forwards DOM attributes", () => {
      const testId = "custom-badge-id";
      testContainer.render(
        <Badge data-testid={testId} title="Notification badge">
          24
        </Badge>
      );

      const badge = testContainer.querySelector("div");

      expect(badge.getAttribute("data-testid")).toBe(testId);
      expect(badge.getAttribute("title")).toBe("Notification badge");
    });

    it("supports custom className", () => {
      const customClass = "my-custom-badge-class";
      testContainer.render(<Badge className={customClass}>25</Badge>);

      const badge = testContainer.querySelector("div");

      expect(badge.className).toContain(customClass);
    });

    it("supports custom id and data attributes", () => {
      const customId = "badge-26";
      testContainer.render(
        <Badge id={customId} data-value="26">
          26
        </Badge>
      );

      const badge = testContainer.querySelector("div");

      expect(badge.getAttribute("id")).toBe(customId);
      expect(badge.getAttribute("data-value")).toBe("26");
    });
  });

  describe("Edge Cases", () => {
    it("handles zero value properly", () => {
      testContainer.render(<Badge>0</Badge>);

      const badge = testContainer.querySelector("div");

      expect(badge.textContent).toBe("0");
    });

    it("handles large numbers", () => {
      testContainer.render(<Badge>9999+</Badge>);

      const badge = testContainer.querySelector("div");

      expect(badge.textContent).toBe("9999+");
    });

    it("handles non-numeric content", () => {
      testContainer.render(<Badge>NEW</Badge>);

      const badge = testContainer.querySelector("div");

      expect(badge.textContent).toBe("NEW");
    });

    it("handles complex children", () => {
      testContainer.render(
        <Badge>
          <span data-testid="icon">!</span>
          <span data-testid="text">Alert</span>
        </Badge>
      );

      const icon = testContainer.querySelector('[data-testid="icon"]');
      const text = testContainer.querySelector('[data-testid="text"]');

      expect(icon).toBeTruthy();
      expect(text).toBeTruthy();
      expect(icon.textContent).toBe("!");
      expect(text.textContent).toBe("Alert");
    });
  });

  describe("Style Integration", () => {
    it("maintains consistency across different size and variant combinations", () => {
      const combinations = [
        { size: "xs" as const, variant: "normal" as const },
        { size: "sm" as const, variant: "emphasis" as const },
        { size: "md" as const, variant: "normal" as const },
        { size: "lg" as const, variant: "emphasis" as const },
      ];

      combinations.forEach(({ size, variant }) => {
        testContainer.render(
          <Badge size={size} variant={variant}>
            27
          </Badge>
        );

        const badge = testContainer.querySelector("div");
        expect(badge.className).toContain("inline-flex");
        expect(badge.className).toContain("items-center");
        expect(badge.className).toContain("text-text-inverse");
        expect(badge.className).toContain("rounded-full");

        testContainer.cleanup();
        testContainer.setup();
      });
    });

    it("applies proper typography for each size", () => {
      const typographySizes = [
        { size: "md" as const, expectedClass: "character-1-bold-mono" },
        { size: "lg" as const, expectedClass: "character-3-bold-mono" },
      ];

      typographySizes.forEach(({ size, expectedClass }) => {
        testContainer.render(<Badge size={size}>28</Badge>);

        const badge = testContainer.querySelector("div");
        expect(badge.className).toContain(expectedClass);

        testContainer.cleanup();
        testContainer.setup();
      });
    });
  });

  describe("Integration Tests", () => {
    it("works well in notification contexts", () => {
      testContainer.render(
        <div>
          <span>Messages</span>
          <Badge variant="normal">5</Badge>
          <span>Alerts</span>
          <Badge variant="emphasis">2</Badge>
        </div>
      );

      const normalBadge = testContainer.querySelector(
        "div[class*='bg-surface-primary-high-enabled']"
      );
      const emphasisBadge = testContainer.querySelector(
        "div[class*='bg-surface-negative-high-enabled']"
      );

      expect(normalBadge).toBeTruthy();
      expect(emphasisBadge).toBeTruthy();
      expect(normalBadge.textContent).toBe("5");
      expect(emphasisBadge.textContent).toBe("2");
    });

    // 時間ベースのアサーションは CI 負荷で flaky のため skip
    it.skip("maintains performance with multiple badges", () => {
      const manyBadges = Array.from({ length: 20 }, (_, i) => (
        <Badge key={i} variant={i % 2 === 0 ? "normal" : "emphasis"}>
          {i + 1}
        </Badge>
      ));

      const startTime = performance.now();
      testContainer.render(<div>{manyBadges}</div>);
      const endTime = performance.now();

      const renderTime = endTime - startTime;
      expect(renderTime).toBeLessThan(30);

      const container = testContainer.querySelector("div");
      expect(container).toBeTruthy();
      expect(container.children.length).toBe(20);
    });

    it("integrates well with icon components", () => {
      testContainer.render(
        <div>
          <span data-testid="icon">🔔</span>
          <Badge size="md" variant="emphasis">
            3
          </Badge>
        </div>
      );

      const icon = testContainer.querySelector('[data-testid="icon"]');
      const container = testContainer.getContainer();

      expect(icon).toBeTruthy();
      expect(icon?.textContent).toBe("🔔");
      expect(container.textContent).toContain("🔔");
      expect(container.textContent).toContain("3");
    });
  });
});
