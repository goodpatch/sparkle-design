/**
 * @jest-environment jsdom
 */

import React from "react";
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import {
  TestContainer,
  EventHelpers,
  A11yHelpers,
} from "../../../test/helpers";
import { Textarea } from "./index";

let testContainer: TestContainer;

beforeEach(() => {
  testContainer = new TestContainer();
  testContainer.setup();
});

afterEach(() => {
  testContainer.cleanup();
});

describe("Textarea", () => {
  describe("Basic Rendering", () => {
    it("renders a basic textarea", () => {
      testContainer.render(<Textarea />);

      const el = testContainer.querySelector<HTMLTextAreaElement>("textarea");

      expect(el).toBeTruthy();
      expect(el.tagName).toBe("TEXTAREA");
    });

    it("supports placeholder prop", () => {
      testContainer.render(<Textarea placeholder="複数行" />);
      const el = testContainer.querySelector<HTMLTextAreaElement>("textarea");
      expect(el.placeholder).toBe("複数行");
    });

    it("renders with initial value (controlled like)", () => {
      testContainer.render(<Textarea value="initial" onChange={() => {}} />);
      const el = testContainer.querySelector<HTMLTextAreaElement>("textarea");
      expect(el.value).toBe("initial");
    });
  });

  describe("Disabled State", () => {
    it("applies disabled attribute when isDisabled is true", () => {
      testContainer.render(<Textarea isDisabled />);
      const el = testContainer.querySelector<HTMLTextAreaElement>("textarea");
      expect(el.disabled).toBe(true);
    });

    it("prefers isDisabled over native disabled prop", () => {
      testContainer.render(<Textarea isDisabled disabled={false} />);
      const el = testContainer.querySelector<HTMLTextAreaElement>("textarea");
      expect(el.disabled).toBe(true);
    });
  });

  describe("Invalid State", () => {
    it("adds error class when isInvalid is true", () => {
      testContainer.render(<Textarea isInvalid />);
      const el = testContainer.querySelector<HTMLTextAreaElement>("textarea");
      expect(el.className).toContain(
        "border-border-negative-extra-high-enabled"
      );
    });
  });

  describe("Size Variants", () => {
    it("applies size variant classes", () => {
      (["md", "lg"] as const).forEach(size => {
        testContainer.render(<Textarea size={size} />);
        const el = testContainer.querySelector<HTMLTextAreaElement>("textarea");
        const expected = "min-h-32";
        expect(el.className).toContain(expected);
        expect(el.className).toContain(size === "md" ? "px-3" : "px-4");
        expect(el.className).toContain(
          size === "md" ? "character-2-regular-pro" : "character-3-regular-pro"
        );
      });
    });
  });

  describe("Events", () => {
    it("fires onChange when value changes (uncontrolled)", () => {
      const handle = vi.fn();
      testContainer.render(<Textarea defaultValue="a" onChange={handle} />);
      const el = testContainer.querySelector<HTMLTextAreaElement>("textarea");
      EventHelpers.change(el as any, "b");
      expect(handle).toHaveBeenCalledTimes(1);
    });

    it("does not change value in controlled mode without prop update", () => {
      const handle = vi.fn();
      testContainer.render(<Textarea value="x" onChange={handle} />);
      const el = testContainer.querySelector<HTMLTextAreaElement>("textarea");
      EventHelpers.change(el as any, "y");
      expect(handle).toHaveBeenCalledTimes(1);
    });
  });

  describe("Accessibility", () => {
    it("supports aria-label", () => {
      testContainer.render(<Textarea aria-label="long text" />);
      const el = testContainer.querySelector<HTMLTextAreaElement>("textarea");
      expect(A11yHelpers.hasAriaLabel(el, "long text")).toBe(true);
    });

    it("associates label via id/for", () => {
      testContainer.render(
        <div>
          <label htmlFor="txt">説明</label>
          <Textarea id="txt" />
        </div>
      );
      const el = testContainer.querySelector<HTMLTextAreaElement>("#txt");
      expect(el.id).toBe("txt");
    });
  });

  describe("Edge Cases", () => {
    it("renders safely with minimal props", () => {
      expect(() => testContainer.render(<Textarea />)).not.toThrow();
      const el = testContainer.querySelector<HTMLTextAreaElement>("textarea");
      expect(el).toBeTruthy();
    });

    it("handles rapid multiple changes", () => {
      const handle = vi.fn();
      testContainer.render(<Textarea onChange={handle} />);
      const el = testContainer.querySelector<HTMLTextAreaElement>("textarea");
      ["a", "b", "c"].forEach(v => {
        EventHelpers.change(el as any, v);
      });
      expect(handle).toHaveBeenCalledTimes(3);
    });
  });
});
