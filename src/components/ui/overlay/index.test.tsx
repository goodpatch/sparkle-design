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
import { Overlay } from "./index";

let testContainer: TestContainer;

beforeEach(() => {
  testContainer = new TestContainer();
  testContainer.setup();
});

afterEach(() => {
  testContainer.cleanup();
});

describe("Overlay", () => {
  describe("Basic Rendering", () => {
    it("renders an overlay element", () => {
      testContainer.render(<Overlay />);

      const overlay = testContainer.querySelector('[data-slot="overlay"]');

      expect(overlay).toBeTruthy();
    });

    it("applies base styles correctly", () => {
      testContainer.render(<Overlay />);

      const overlay = testContainer.querySelector('[data-slot="overlay"]');

      expect(overlay.className).toContain("fixed");
      expect(overlay.className).toContain("inset-0");
      expect(overlay.className).toContain("bg-surface-overlay");
    });

    it("renders as a div element", () => {
      testContainer.render(<Overlay />);

      const overlay = testContainer.querySelector('[data-slot="overlay"]');

      expect(overlay.tagName).toBe("DIV");
    });

    it("sets data-slot attribute correctly", () => {
      testContainer.render(<Overlay />);

      const overlay = testContainer.querySelector('[data-slot="overlay"]');

      expect(overlay.getAttribute("data-slot")).toBe("overlay");
    });
  });

  describe("Animation Classes", () => {
    it("includes animation classes for open state", () => {
      testContainer.render(<Overlay data-state="open" />);

      const overlay = testContainer.querySelector('[data-slot="overlay"]');

      expect(overlay.className).toContain(
        "data-[state=open]:animate-motion-overlay-in"
      );
    });

    it("includes animation classes for closed state", () => {
      testContainer.render(<Overlay data-state="closed" />);

      const overlay = testContainer.querySelector('[data-slot="overlay"]');

      expect(overlay.className).toContain(
        "data-[state=closed]:animate-motion-overlay-out"
      );
    });
  });

  describe("Custom Props", () => {
    it("applies custom className", () => {
      const customClass = "custom-overlay-class";
      testContainer.render(<Overlay className={customClass} />);

      const overlay = testContainer.querySelector('[data-slot="overlay"]');

      expect(overlay.className).toContain(customClass);
    });

    it("preserves base classes when custom className is applied", () => {
      testContainer.render(<Overlay className="custom-class" />);

      const overlay = testContainer.querySelector('[data-slot="overlay"]');

      expect(overlay.className).toContain("fixed");
      expect(overlay.className).toContain("inset-0");
      expect(overlay.className).toContain("custom-class");
    });

    it("forwards additional HTML attributes", () => {
      testContainer.render(
        <Overlay data-testid="overlay-test" aria-hidden="true" />
      );

      const overlay = testContainer.querySelector('[data-slot="overlay"]');

      expect(overlay.getAttribute("data-testid")).toBe("overlay-test");
      expect(overlay.getAttribute("aria-hidden")).toBe("true");
    });

    it("forwards id attribute", () => {
      testContainer.render(<Overlay id="custom-overlay-id" />);

      const overlay = testContainer.querySelector('[data-slot="overlay"]');

      expect(overlay.id).toBe("custom-overlay-id");
    });

    it("forwards style prop", () => {
      const customStyle = { opacity: 0.5 };
      testContainer.render(<Overlay style={customStyle} />);

      const overlay = testContainer.querySelector<HTMLDivElement>(
        '[data-slot="overlay"]'
      );

      expect(overlay.style.opacity).toBe("0.5");
    });
  });

  describe("Event Handlers", () => {
    it("handles onClick event", () => {
      const handleClick = vi.fn();
      testContainer.render(<Overlay onClick={handleClick} />);

      const overlay = testContainer.querySelector('[data-slot="overlay"]');
      EventHelpers.click(overlay);

      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("handles multiple click events", () => {
      const handleClick = vi.fn();
      testContainer.render(<Overlay onClick={handleClick} />);

      const overlay = testContainer.querySelector('[data-slot="overlay"]');
      EventHelpers.click(overlay);
      EventHelpers.click(overlay);

      expect(handleClick).toHaveBeenCalledTimes(2);
    });

    it("does not throw error without event handlers", () => {
      testContainer.render(<Overlay />);

      const overlay = testContainer.querySelector('[data-slot="overlay"]');

      expect(() => EventHelpers.click(overlay)).not.toThrow();
    });
  });

  describe("Ref Forwarding", () => {
    it("forwards ref to the div element", () => {
      const ref = React.createRef<HTMLDivElement>();
      testContainer.render(<Overlay ref={ref} />);

      expect(ref.current).toBeTruthy();
      expect(ref.current?.tagName).toBe("DIV");
    });

    it("allows ref to access DOM methods", () => {
      const ref = React.createRef<HTMLDivElement>();
      testContainer.render(<Overlay ref={ref} />);

      const scrollTop = ref.current?.scrollTop;

      expect(scrollTop).toBeDefined();
    });
  });

  describe("Fixed Positioning", () => {
    it("covers full viewport with inset-0", () => {
      testContainer.render(<Overlay />);

      const overlay = testContainer.querySelector('[data-slot="overlay"]');

      expect(overlay.className).toContain("inset-0");
    });

    it("applies fixed positioning", () => {
      testContainer.render(<Overlay />);

      const overlay = testContainer.querySelector('[data-slot="overlay"]');

      expect(overlay.className).toContain("fixed");
    });
  });

  describe("Background Styling", () => {
    it("applies semi-transparent background", () => {
      testContainer.render(<Overlay />);

      const overlay = testContainer.querySelector('[data-slot="overlay"]');

      expect(overlay.className).toContain("bg-surface-overlay");
    });
  });

  describe("Accessibility", () => {
    it("can be made accessible with aria-hidden", () => {
      testContainer.render(<Overlay aria-hidden="true" />);

      const overlay = testContainer.querySelector('[data-slot="overlay"]');

      expect(overlay.getAttribute("aria-hidden")).toBe("true");
    });

    it("can be made accessible with role attribute", () => {
      testContainer.render(<Overlay role="presentation" />);

      const overlay = testContainer.querySelector('[data-slot="overlay"]');

      expect(overlay.getAttribute("role")).toBe("presentation");
    });

    it("can be labeled with aria-label", () => {
      testContainer.render(<Overlay aria-label="モーダルオーバーレイ" />);

      const overlay = testContainer.querySelector('[data-slot="overlay"]');

      expect(overlay.getAttribute("aria-label")).toBe("モーダルオーバーレイ");
    });
  });

  describe("Edge Cases", () => {
    it("handles no props gracefully", () => {
      testContainer.render(<Overlay />);

      const overlay = testContainer.querySelector('[data-slot="overlay"]');

      expect(overlay).toBeTruthy();
      expect(overlay.className).toContain("fixed");
    });

    it("handles empty className prop", () => {
      testContainer.render(<Overlay className="" />);

      const overlay = testContainer.querySelector('[data-slot="overlay"]');

      expect(overlay).toBeTruthy();
      expect(overlay.className).toContain("fixed");
    });

    it("handles undefined className prop", () => {
      testContainer.render(<Overlay className={undefined} />);

      const overlay = testContainer.querySelector('[data-slot="overlay"]');

      expect(overlay).toBeTruthy();
      expect(overlay.className).toContain("fixed");
    });

    it("properly cleans up when unmounted", () => {
      testContainer.render(<Overlay />);
      const overlay = testContainer.querySelector('[data-slot="overlay"]');
      expect(overlay).toBeTruthy();

      testContainer.cleanup();
      testContainer.setup();

      const container = testContainer.getContainer();
      const overlayAfterCleanup = container.querySelector(
        '[data-slot="overlay"]'
      );
      expect(overlayAfterCleanup).toBeNull();
    });
  });

  describe("Integration", () => {
    it("can be used with children elements", () => {
      testContainer.render(
        <Overlay>
          <div data-testid="child-element">Child Content</div>
        </Overlay>
      );

      const childElement = testContainer.querySelector(
        '[data-testid="child-element"]'
      );

      expect(childElement).toBeTruthy();
      expect(childElement.textContent).toBe("Child Content");
    });

    it("can be nested within other components", () => {
      testContainer.render(
        <div data-testid="parent">
          <Overlay />
        </div>
      );

      const parent = testContainer.querySelector('[data-testid="parent"]');
      const overlay = testContainer.querySelector('[data-slot="overlay"]');

      expect(parent).toBeTruthy();
      expect(overlay).toBeTruthy();
    });

    it("can be used with multiple instances", () => {
      testContainer.render(
        <>
          <Overlay className="overlay-1" />
          <Overlay className="overlay-2" />
          <Overlay className="overlay-3" />
        </>
      );

      const container = testContainer.getContainer();
      const overlays = container.querySelectorAll('[data-slot="overlay"]');

      expect(overlays.length).toBe(3);
    });
  });

  describe("Data Attributes", () => {
    it("accepts custom data attributes", () => {
      testContainer.render(
        <Overlay data-custom="custom-value" data-index="1" />
      );

      const overlay = testContainer.querySelector('[data-slot="overlay"]');

      expect(overlay.getAttribute("data-custom")).toBe("custom-value");
      expect(overlay.getAttribute("data-index")).toBe("1");
    });

    it("preserves data-state attribute", () => {
      testContainer.render(<Overlay data-state="open" />);

      const overlay = testContainer.querySelector('[data-slot="overlay"]');

      expect(overlay.getAttribute("data-state")).toBe("open");
    });
  });

  describe("Style Consistency", () => {
    it("maintains consistent className structure", () => {
      testContainer.render(
        <>
          <Overlay data-testid="overlay-1" />
          <Overlay data-testid="overlay-2" />
        </>
      );

      const overlay1 = testContainer.querySelector('[data-testid="overlay-1"]');
      const overlay2 = testContainer.querySelector('[data-testid="overlay-2"]');

      expect(overlay1.className).toBe(overlay2.className);
    });

    it("applies all animation-related classes", () => {
      testContainer.render(<Overlay />);

      const overlay = testContainer.querySelector('[data-slot="overlay"]');
      const className = overlay.className;

      expect(className).toContain(
        "data-[state=open]:animate-motion-overlay-in"
      );
      expect(className).toContain(
        "data-[state=closed]:animate-motion-overlay-out"
      );
      expect(className).not.toMatch(
        /\b(animate-in|animate-out|duration-\d+)\b/
      );
    });
  });
});
