/**
 * @jest-environment jsdom
 */

import React from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { within } from "@testing-library/react";
import {
  TestContainer,
  EventHelpers,
  A11yHelpers,
} from "../../../test/helpers";
import { Checkbox } from "./index";

let testContainer: TestContainer;

beforeEach(() => {
  testContainer = new TestContainer();
  testContainer.setup();
});

afterEach(() => {
  testContainer.cleanup();
});

describe("Checkbox", () => {
  describe("Initial State", () => {
    it("renders with unchecked state by default", () => {
      testContainer.render(<Checkbox id="test-checkbox" />);

      const checkbox = testContainer.querySelector("#test-checkbox");

      expect(checkbox.getAttribute("data-state")).toBe("unchecked");
      expect(checkbox.getAttribute("aria-checked")).toBe("false");
    });

    it("renders with checked state when defaultChecked is true", () => {
      testContainer.render(
        <Checkbox id="test-checkbox" defaultChecked={true} />
      );

      const checkbox = testContainer.querySelector("#test-checkbox");

      expect(checkbox.getAttribute("data-state")).toBe("checked");
      expect(checkbox.getAttribute("aria-checked")).toBe("true");
    });

    it("renders with controlled checked state", () => {
      testContainer.render(<Checkbox id="test-checkbox" checked={true} />);

      const checkbox = testContainer.querySelector("#test-checkbox");

      expect(checkbox.getAttribute("data-state")).toBe("checked");
      expect(checkbox.getAttribute("aria-checked")).toBe("true");
    });
  });

  describe("User Interactions", () => {
    it("toggles from unchecked to checked when clicked", () => {
      testContainer.render(<Checkbox id="test-checkbox" />);
      const checkbox = testContainer.querySelector("#test-checkbox");

      EventHelpers.click(checkbox);

      expect(checkbox.getAttribute("data-state")).toBe("checked");
      expect(checkbox.getAttribute("aria-checked")).toBe("true");
    });

    it("toggles from checked to unchecked when clicked", () => {
      testContainer.render(
        <Checkbox id="test-checkbox" defaultChecked={true} />
      );
      const checkbox = testContainer.querySelector("#test-checkbox");

      EventHelpers.click(checkbox);

      expect(checkbox.getAttribute("data-state")).toBe("unchecked");
      expect(checkbox.getAttribute("aria-checked")).toBe("false");
    });

    it("calls onCheckedChange callback when state changes", () => {
      const handleChange = vi.fn();
      testContainer.render(
        <Checkbox id="test-checkbox" onCheckedChange={handleChange} />
      );
      const checkbox = testContainer.querySelector("#test-checkbox");

      EventHelpers.click(checkbox);

      expect(handleChange).toHaveBeenCalledTimes(1);
      expect(handleChange).toHaveBeenCalledWith(true);
    });

    it.skip("responds to keyboard activation (Space key)", () => {
      // jsdom では Radix のキーボード操作を再現できないので、ブラウザのテストで確かめる
    });

    it.skip("responds to keyboard activation (Enter key)", () => {
      // jsdom では Radix のキーボード操作を再現できないので、ブラウザのテストで確かめる
    });
  });

  describe("Disabled State", () => {
    it("does not toggle when disabled and clicked", () => {
      testContainer.render(<Checkbox id="test-checkbox" isDisabled />);
      const checkbox = testContainer.querySelector("#test-checkbox");
      const initialState = checkbox.getAttribute("data-state");

      EventHelpers.click(checkbox);

      expect(checkbox.getAttribute("data-state")).toBe(initialState);
      expect(A11yHelpers.isDisabled(checkbox)).toBe(true);
    });

    it("does not call onCheckedChange when disabled and clicked", () => {
      const handleChange = vi.fn();
      testContainer.render(
        <Checkbox
          id="test-checkbox"
          isDisabled
          onCheckedChange={handleChange}
        />
      );
      const checkbox = testContainer.querySelector("#test-checkbox");

      EventHelpers.click(checkbox);

      expect(handleChange).not.toHaveBeenCalled();
    });

    it("does not respond to keyboard when disabled", () => {
      testContainer.render(<Checkbox id="test-checkbox" isDisabled />);
      const checkbox = testContainer.querySelector("#test-checkbox");
      const initialState = checkbox.getAttribute("data-state");

      EventHelpers.focus(checkbox as HTMLElement);
      EventHelpers.keyDown(checkbox, " ");

      expect(checkbox.getAttribute("data-state")).toBe(initialState);
    });
  });

  describe("Accessibility", () => {
    it("has proper ARIA attributes", () => {
      testContainer.render(
        <Checkbox id="test-checkbox" aria-label="Test checkbox" />
      );
      const checkbox = testContainer.querySelector("#test-checkbox");

      expect(checkbox.getAttribute("role")).toBe("checkbox");
      expect(A11yHelpers.hasAriaLabel(checkbox, "Test checkbox")).toBe(true);
      expect(checkbox.getAttribute("aria-checked")).toBeDefined();
    });

    it("is focusable when not disabled", () => {
      testContainer.render(<Checkbox id="test-checkbox" />);
      const checkbox = testContainer.querySelector("#test-checkbox");

      EventHelpers.focus(checkbox as HTMLElement);

      expect(document.activeElement).toBe(checkbox);
    });

    it("is not focusable when disabled", () => {
      testContainer.render(<Checkbox id="test-checkbox" isDisabled />);
      const checkbox = testContainer.querySelector("#test-checkbox");

      EventHelpers.focus(checkbox as HTMLElement);

      expect(document.activeElement).not.toBe(checkbox);
    });

    it("associates with label when provided", () => {
      testContainer.render(
        <Checkbox id="test-checkbox" label="Accept terms" />
      );

      const container = testContainer.getContainer();
      const label = container.querySelector("label");
      expect(label).toBeTruthy();
      expect(label?.textContent).toBe("Accept terms");
    });
  });

  describe("Label Association", () => {
    it("associates the label without an id, so label clicks toggle and the checkbox is named", () => {
      testContainer.render(<Checkbox label="利用規約に同意する" />);
      const container = testContainer.getContainer();

      EventHelpers.click(within(container).getByText("利用規約に同意する"));

      const checkbox = within(container).getByRole("checkbox", {
        name: "利用規約に同意する",
      });
      expect(checkbox.getAttribute("data-state")).toBe("checked");
    });

    it("gives each checkbox its own id when several omit it", () => {
      testContainer.render(
        <>
          <Checkbox label="A" />
          <Checkbox label="B" />
        </>
      );
      const container = testContainer.getContainer();

      const a = within(container).getByRole("checkbox", { name: "A" });
      const b = within(container).getByRole("checkbox", { name: "B" });
      expect(a.id).not.toBe(b.id);
    });

    it("keeps the given id when one is passed", () => {
      testContainer.render(<Checkbox id="terms" label="利用規約に同意する" />);

      const checkbox = within(testContainer.getContainer()).getByRole(
        "checkbox",
        { name: "利用規約に同意する" }
      );
      expect(checkbox.id).toBe("terms");
    });
  });

  describe("CSS Classes and Styling", () => {
    it("applies size variant classes correctly", () => {
      const testCases = [
        {
          size: "sm",
          expectedOuterClasses: ["h-8", "w-4"],
          expectedInnerClasses: ["h-4", "w-4"],
        },
        {
          size: "md",
          expectedOuterClasses: ["h-10", "w-[18px]"],
          expectedInnerClasses: ["h-[18px]", "w-[18px]"],
        },
        {
          size: "lg",
          expectedOuterClasses: ["h-12", "w-5"],
          expectedInnerClasses: ["h-5", "w-5"],
        },
      ] as const;

      testCases.forEach(
        ({ size, expectedOuterClasses, expectedInnerClasses }) => {
          testContainer.render(<Checkbox id={`test-${size}`} size={size} />);
          const checkboxOuter = testContainer.querySelector(`#test-${size}`);
          const checkboxInner = checkboxOuter.querySelector(
            'div[class*="rounded-minimum"]'
          );

          expectedOuterClasses.forEach(className => {
            expect(checkboxOuter.className).toContain(className);
          });
          expect(checkboxInner).toBeTruthy();
          expectedInnerClasses.forEach(className => {
            expect(checkboxInner!.className).toContain(className);
          });
        }
      );
    });

    it("applies correct classes for different states", () => {
      testContainer.render(
        <Checkbox id="test-checkbox" defaultChecked={true} />
      );
      const checkbox = testContainer.querySelector("#test-checkbox");

      expect(checkbox.getAttribute("data-state")).toBe("checked");
    });

    it("applies invalid state classes when isInvalid is true", () => {
      testContainer.render(<Checkbox id="test-checkbox" isInvalid />);
      const checkboxOuter = testContainer.querySelector("#test-checkbox");
      const checkboxInner = checkboxOuter.querySelector(
        'div[class*="border-object-negative-enabled"]'
      );

      expect(checkboxInner).toBeTruthy();
      expect(checkboxInner!.className).toContain(
        "border-object-negative-enabled"
      );
    });
  });

  describe("Error Handling", () => {
    it("handles missing id gracefully", () => {
      expect(() => {
        testContainer.render(<Checkbox />);
      }).not.toThrow();

      const checkbox = testContainer
        .getContainer()
        .querySelector("[role=checkbox]");
      expect(checkbox).toBeTruthy();
    });

    it("handles rapid successive clicks gracefully", () => {
      const handleChange = vi.fn();
      testContainer.render(
        <Checkbox id="test-checkbox" onCheckedChange={handleChange} />
      );
      const checkbox = testContainer.querySelector("#test-checkbox");

      EventHelpers.click(checkbox);
      EventHelpers.click(checkbox);
      EventHelpers.click(checkbox);

      expect(handleChange).toHaveBeenCalledTimes(3);
      expect(checkbox.getAttribute("data-state")).toBe("checked");
    });
  });

  describe("Indeterminate State", () => {
    it("renders with indeterminate state when indeterminate prop is true", () => {
      testContainer.render(
        <Checkbox id="test-checkbox" indeterminate={true} />
      );
      const checkbox = testContainer.querySelector("#test-checkbox");

      expect(checkbox.getAttribute("data-state")).toBe("indeterminate");
      expect(checkbox.getAttribute("aria-checked")).toBe("mixed");
    });

    it("renders with indeterminate state when controlled checked is 'indeterminate'", () => {
      testContainer.render(
        <Checkbox id="test-checkbox" checked="indeterminate" />
      );
      const checkbox = testContainer.querySelector("#test-checkbox");

      expect(checkbox.getAttribute("data-state")).toBe("indeterminate");
      expect(checkbox.getAttribute("aria-checked")).toBe("mixed");
    });

    it("transitions from indeterminate to checked when clicked", () => {
      testContainer.render(
        <Checkbox id="test-checkbox" indeterminate={true} />
      );
      const checkbox = testContainer.querySelector("#test-checkbox");

      EventHelpers.click(checkbox);

      expect(checkbox.getAttribute("data-state")).toBe("checked");
      expect(checkbox.getAttribute("aria-checked")).toBe("true");
    });

    it("calls onCheckedChange with true when indeterminate checkbox is clicked", () => {
      const handleChange = vi.fn();
      testContainer.render(
        <Checkbox
          id="test-checkbox"
          indeterminate={true}
          onCheckedChange={handleChange}
        />
      );
      const checkbox = testContainer.querySelector("#test-checkbox");

      EventHelpers.click(checkbox);

      expect(handleChange).toHaveBeenCalledTimes(1);
      expect(handleChange).toHaveBeenCalledWith(true);
    });

    it("displays correct icon for indeterminate state", () => {
      testContainer.render(
        <Checkbox id="test-checkbox" indeterminate={true} />
      );

      const container = testContainer.getContainer();
      const icon = container.querySelector('[data-slot="checkbox-indicator"]');
      expect(icon?.textContent).toBe("check_indeterminate_small");
    });

    it("applies correct styling for indeterminate state", () => {
      testContainer.render(
        <Checkbox id="test-checkbox" indeterminate={true} />
      );
      const checkboxOuter = testContainer.querySelector("#test-checkbox");
      const checkboxInner = checkboxOuter.querySelector(
        'div[class*="border-2"]'
      );

      expect(checkboxOuter.getAttribute("data-state")).toBe("indeterminate");
      expect(checkboxInner).toBeTruthy();
      expect(checkboxInner!.className).toContain("border-2");
    });

    it("handles controlled indeterminate state correctly", () => {
      const handleChange = vi.fn();
      testContainer.render(
        <Checkbox
          id="test-checkbox"
          checked="indeterminate"
          onCheckedChange={handleChange}
        />
      );
      const checkbox = testContainer.querySelector("#test-checkbox");

      EventHelpers.click(checkbox);

      expect(handleChange).toHaveBeenCalledWith(true);
      expect(checkbox.getAttribute("data-state")).toBe("indeterminate");
    });

    it("respects indeterminate prop changes in uncontrolled mode", () => {
      testContainer.render(
        <Checkbox id="test-checkbox" indeterminate={false} />
      );
      let checkbox = testContainer.querySelector("#test-checkbox");
      expect(checkbox.getAttribute("data-state")).toBe("unchecked");

      testContainer.cleanup();
      testContainer.setup();
      testContainer.render(
        <Checkbox id="test-checkbox" indeterminate={true} />
      );
      checkbox = testContainer.querySelector("#test-checkbox");

      expect(checkbox.getAttribute("data-state")).toBe("indeterminate");
    });
  });

  describe("Controlled vs Uncontrolled", () => {
    it("works in uncontrolled mode with defaultChecked", () => {
      testContainer.render(
        <Checkbox id="test-checkbox" defaultChecked={false} />
      );
      const checkbox = testContainer.querySelector("#test-checkbox");

      EventHelpers.click(checkbox);

      expect(checkbox.getAttribute("data-state")).toBe("checked");
    });

    it("works in controlled mode with checked prop", () => {
      const handleChange = vi.fn();
      testContainer.render(
        <Checkbox
          id="test-checkbox"
          checked={false}
          onCheckedChange={handleChange}
        />
      );
      const checkbox = testContainer.querySelector("#test-checkbox");

      EventHelpers.click(checkbox);

      expect(handleChange).toHaveBeenCalledWith(true);
      expect(checkbox.getAttribute("data-state")).toBe("unchecked");
    });

    it("prioritizes controlled checked prop over indeterminate prop", () => {
      testContainer.render(
        <Checkbox id="test-checkbox" checked={true} indeterminate={true} />
      );
      const checkbox = testContainer.querySelector("#test-checkbox");

      expect(checkbox.getAttribute("data-state")).toBe("checked");
      expect(checkbox.getAttribute("aria-checked")).toBe("true");
    });

    it("handles indeterminate state with invalid styling", () => {
      testContainer.render(
        <Checkbox id="test-checkbox" indeterminate={true} isInvalid={true} />
      );
      const checkboxOuter = testContainer.querySelector("#test-checkbox");
      const checkboxInner = checkboxOuter.querySelector(
        'div[class*="border-object-negative-enabled"]'
      );

      expect(checkboxOuter.getAttribute("data-state")).toBe("indeterminate");
      expect(checkboxInner).toBeTruthy();
      expect(checkboxInner!.className).toContain(
        "border-object-negative-enabled"
      );
    });

    it("handles indeterminate state when disabled", () => {
      testContainer.render(
        <Checkbox id="test-checkbox" indeterminate={true} isDisabled={true} />
      );
      const checkbox = testContainer.querySelector("#test-checkbox");

      EventHelpers.click(checkbox);

      expect(checkbox.getAttribute("data-state")).toBe("indeterminate");
      expect(A11yHelpers.isDisabled(checkbox)).toBe(true);
    });
  });

  describe("Figma token mapping", () => {
    // Figma: Checkbox/Parts/Item 176:7554（2026-10-01 取得）
    const box = (props: { isInvalid?: boolean; isDisabled?: boolean }) => {
      testContainer.render(<Checkbox id="token-cb" {...props} />);
      return testContainer.querySelector("#token-cb")
        .firstElementChild as HTMLElement;
    };
    const checked = (s: string) =>
      [
        `[.group[data-state=checked]_&]:${s}`,
        `[.group[data-state=indeterminate]_&]:${s}`,
      ] as const;

    it.each([
      [
        "neutral",
        {},
        [
          "rounded-minimum",
          "bg-surface-base-0",
          "border-object-neutral-low",
          "hover:border-object-neutral-middle",
          ...checked("bg-object-primary-enabled"),
          ...checked("hover:bg-object-primary-hover"),
        ],
      ],
      [
        "neutral disabled",
        { isDisabled: true },
        [
          "border-object-neutral-disabled",
          ...checked("bg-object-primary-disabled"),
          ...checked("border-object-primary-disabled"),
        ],
      ],
      [
        "invalid",
        { isInvalid: true },
        [
          "border-object-negative-enabled",
          "hover:border-object-negative-hover",
          ...checked("bg-object-negative-enabled"),
          ...checked("hover:bg-object-negative-hover"),
        ],
      ],
      [
        "invalid disabled",
        { isInvalid: true, isDisabled: true },
        [
          "border-object-negative-disabled",
          ...checked("bg-object-negative-disabled"),
        ],
      ],
    ])("applies %s tokens", (_, props, expected) => {
      const el = box(props);
      expected.forEach(cls => expect(el.className.split(/\s+/)).toContain(cls));
    });

    it("does not apply hover tokens while disabled", () => {
      const el = box({ isDisabled: true });
      expect(el.className).not.toContain("hover:border-object-neutral-middle");
      expect(el.className).not.toContain("hover:bg-object-primary-hover");
    });
  });
});

describe("Checkbox（強制カラーモード）", () => {
  let container: TestContainer;

  beforeEach(() => {
    container = new TestContainer();
    container.setup();
  });

  afterEach(() => {
    container.cleanup();
  });

  it("アイコンの色の上書きを止め、文字の裏の板で箱の枠が隠れないようにする", () => {
    container.render(<Checkbox checked="indeterminate" />);
    const element = container.querySelector(
      '[data-slot="checkbox-indicator"]'
    ) as HTMLElement;

    expect(element.className.split(/\s+/)).toEqual(
      expect.arrayContaining([
        "forced-colors:forced-color-adjust-none",
        "forced-colors:text-[CanvasText]",
      ])
    );
  });
});
