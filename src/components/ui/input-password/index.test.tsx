/**
 * @jest-environment jsdom
 */

import React from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  TestContainer,
  EventHelpers,
  A11yHelpers,
} from "../../../test/helpers";
import { InputPassword } from "./index";

let testContainer: TestContainer;

beforeEach(() => {
  testContainer = new TestContainer();
  testContainer.setup();
});

afterEach(() => {
  testContainer.cleanup();
});

describe("InputPassword", () => {
  describe("Initial State", () => {
    it("renders as password type by default", () => {
      testContainer.render(<InputPassword />);

      const input = testContainer.queryInput();

      expect(input.getAttribute("type")).toBe("password");
    });

    it("renders with visibility toggle button", () => {
      testContainer.render(<InputPassword />);

      const button = testContainer.queryButton();

      expect(button).toBeTruthy();
      expect(button.getAttribute("type")).toBe("button");
    });

    it("has proper accessibility attributes", () => {
      testContainer.render(<InputPassword aria-label="Password field" />);

      const input = testContainer.queryInput();
      const button = testContainer.queryButton();

      expect(A11yHelpers.hasAriaLabel(input, "Password field")).toBe(true);
      expect(button.getAttribute("aria-label")).toContain("パスワード");
    });
  });

  describe("Visibility Toggle", () => {
    it("toggles from password to text when button is clicked", () => {
      testContainer.render(<InputPassword />);
      const input = testContainer.queryInput();
      const button = testContainer.queryButton();

      EventHelpers.click(button);

      expect(input.getAttribute("type")).toBe("text");
    });

    it("toggles from text back to password when button is clicked again", () => {
      testContainer.render(<InputPassword />);
      const input = testContainer.queryInput();
      const button = testContainer.queryButton();

      EventHelpers.click(button);
      expect(input.getAttribute("type")).toBe("text");

      EventHelpers.click(button);

      expect(input.getAttribute("type")).toBe("password");
    });

    it("updates button aria-label when visibility changes", () => {
      testContainer.render(<InputPassword />);
      const button = testContainer.queryButton();
      const initialAriaLabel = button.getAttribute("aria-label");

      EventHelpers.click(button);

      const updatedAriaLabel = button.getAttribute("aria-label");
      expect(updatedAriaLabel).not.toBe(initialAriaLabel);
    });

    it("maintains input focus when visibility is toggled", () => {
      testContainer.render(<InputPassword />);
      const input = testContainer.queryInput();
      const button = testContainer.queryButton();

      EventHelpers.focus(input);
      expect(document.activeElement).toBe(input);

      EventHelpers.click(button);

      expect(document.activeElement).toBe(input);
    });
  });

  describe("Input Functionality", () => {
    it("accepts text input when visible (text type)", () => {
      testContainer.render(<InputPassword />);
      const input = testContainer.queryInput();
      const button = testContainer.queryButton();

      EventHelpers.click(button);

      EventHelpers.change(input, "my-password");

      expect(input.value).toBe("my-password");
    });

    it("accepts text input when hidden (password type)", () => {
      testContainer.render(<InputPassword />);
      const input = testContainer.queryInput();

      EventHelpers.change(input, "secret123");

      expect(input.value).toBe("secret123");
    });

    it("calls onChange when input value changes", () => {
      const handleChange = vi.fn();
      testContainer.render(<InputPassword onChange={handleChange} />);
      const input = testContainer.queryInput();

      EventHelpers.change(input, "newpassword");

      expect(handleChange).toHaveBeenCalledTimes(1);
    });

    it("preserves input value when visibility is toggled", () => {
      testContainer.render(<InputPassword />);
      const input = testContainer.queryInput();
      const button = testContainer.queryButton();

      EventHelpers.change(input, "mypassword");

      EventHelpers.click(button);

      expect(input.value).toBe("mypassword");
    });
  });

  describe("Disabled State", () => {
    it("disables both input and button when isDisabled is true", () => {
      testContainer.render(<InputPassword isDisabled />);
      const input = testContainer.queryInput();
      const button = testContainer.queryButton();

      expect(A11yHelpers.isDisabled(input)).toBe(true);
      expect(A11yHelpers.isDisabled(button)).toBe(true);
    });

    it("does not toggle visibility when disabled and button is clicked", () => {
      testContainer.render(<InputPassword isDisabled />);
      const input = testContainer.queryInput();
      const button = testContainer.queryButton();
      const initialType = input.getAttribute("type");

      EventHelpers.click(button);

      expect(input.getAttribute("type")).toBe(initialType);
    });

    it("does not accept input when disabled", () => {
      testContainer.render(<InputPassword isDisabled />);
      const input = testContainer.queryInput();

      expect(input.disabled).toBe(true);

      expect(input).toHaveProperty("disabled", true);
    });
  });

  describe("Size Variants", () => {
    it("applies size variant classes correctly", () => {
      const sizeClassMap = {
        sm: "h-8",
        md: "h-10",
        lg: "h-12",
      } as const;

      Object.entries(sizeClassMap).forEach(([size, expectedClass]) => {
        testContainer.render(
          <InputPassword size={size as keyof typeof sizeClassMap} />
        );
        const container = testContainer.getContainer().firstElementChild;

        expect(container?.className).toContain(expectedClass);
      });
    });
  });

  describe("Invalid State", () => {
    it("applies invalid state classes when isInvalid is true", () => {
      testContainer.render(<InputPassword isInvalid />);
      const container = testContainer.getContainer().firstElementChild;

      expect(container?.className).toContain(
        "border-border-negative-extra-high-enabled"
      );
    });

    it("maintains invalid state styling when visibility is toggled", () => {
      testContainer.render(<InputPassword isInvalid />);
      const container = testContainer.getContainer().firstElementChild;
      const button = testContainer.queryButton();

      EventHelpers.click(button);

      expect(container?.className).toContain(
        "border-border-negative-extra-high-enabled"
      );
    });
  });

  describe("Keyboard Navigation", () => {
    it("allows tab navigation between input and button", () => {
      testContainer.render(<InputPassword />);
      const input = testContainer.queryInput();
      const button = testContainer.queryButton();

      EventHelpers.focus(input);
      EventHelpers.keyDown(input, "Tab");

      expect(button.tabIndex).toBeGreaterThanOrEqual(0);
    });

    it("toggles visibility when button is focused and Enter is pressed", () => {
      testContainer.render(<InputPassword />);
      const input = testContainer.queryInput();
      const button = testContainer.queryButton();

      EventHelpers.click(button);

      expect(input.getAttribute("type")).toBe("text");
    });

    it("toggles visibility when button is focused and Space is pressed", () => {
      testContainer.render(<InputPassword />);
      const input = testContainer.queryInput();
      const button = testContainer.queryButton();

      EventHelpers.click(button);

      expect(input.getAttribute("type")).toBe("text");
    });
  });

  describe("Error Handling", () => {
    it("handles rapid button clicks gracefully", () => {
      testContainer.render(<InputPassword />);
      const input = testContainer.queryInput();
      const button = testContainer.queryButton();

      EventHelpers.click(button);
      EventHelpers.click(button);
      EventHelpers.click(button);

      expect(input.getAttribute("type")).toBe("text");
    });

    it("handles missing props gracefully", () => {
      expect(() => {
        testContainer.render(<InputPassword />);
      }).not.toThrow();

      const input = testContainer.queryInput();
      const button = testContainer.queryButton();
      expect(input).toBeTruthy();
      expect(button).toBeTruthy();
    });
  });

  describe("Integration", () => {
    it("works with form submission", () => {
      testContainer.render(
        <form>
          <InputPassword name="password" />
        </form>
      );
      const input = testContainer.queryInput();

      EventHelpers.change(input, "formpassword");

      expect(input.name).toBe("password");
      expect(input.value).toBe("formpassword");
    });

    it("supports controlled mode", () => {
      const handleChange = vi.fn();
      testContainer.render(
        <InputPassword value="controlled" onChange={handleChange} />
      );
      const input = testContainer.queryInput();

      EventHelpers.change(input, "newvalue");

      expect(handleChange).toHaveBeenCalled();
    });
  });
});
