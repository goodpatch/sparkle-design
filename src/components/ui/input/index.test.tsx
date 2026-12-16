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
import { Input } from "./index";

let testContainer: TestContainer;

beforeEach(() => {
  testContainer = new TestContainer();
  testContainer.setup();
});

afterEach(() => {
  testContainer.cleanup();
});

describe("Input", () => {
  describe("Basic Rendering", () => {
    it("renders a basic input field", () => {
      testContainer.render(<Input />);

      const input = testContainer.queryInput();

      expect(input).toBeTruthy();
      expect(input.tagName).toBe("INPUT");
    });

    it("renders with specified placeholder", () => {
      testContainer.render(<Input placeholder="Enter text here" />);

      const input = testContainer.queryInput();

      expect(input.placeholder).toBe("Enter text here");
    });

    it("renders with specified value", () => {
      testContainer.render(<Input value="initial value" />);

      const input = testContainer.queryInput();

      expect(input.value).toBe("initial value");
    });
  });

  describe("Icon Button Functionality", () => {
    it("renders icon button when isIconButtonEnable is true", () => {
      testContainer.render(<Input isTrigger triggerIcon="edit" />);

      const button = testContainer.queryButton();

      expect(button).toBeTruthy();
    });

    it("does not render icon button when isIconButtonEnable is false", () => {
      testContainer.render(<Input isTrigger={false} />);

      const container = testContainer.getContainer();
      const button = container.querySelector("button");

      expect(button).toBeNull();
    });

    it("calls onIconButtonClick when icon button is clicked", () => {
      const handleClick = vi.fn();
      testContainer.render(
        <Input isTrigger triggerIcon="edit" onIconButtonClick={handleClick} />
      );
      const button = testContainer.queryButton();

      EventHelpers.click(button);

      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("does not call onIconButtonClick when button is disabled", () => {
      const handleClick = vi.fn();
      testContainer.render(
        <Input
          isTrigger
          triggerIcon="edit"
          onIconButtonClick={handleClick}
          isDisabled
        />
      );
      const button = testContainer.queryButton();

      EventHelpers.click(button);

      expect(handleClick).not.toHaveBeenCalled();
    });
  });

  describe("Input Events", () => {
    it("calls onChange when input value changes", () => {
      const handleChange = vi.fn();
      testContainer.render(<Input onChange={handleChange} />);
      const input = testContainer.queryInput();

      EventHelpers.change(input, "new value");

      expect(handleChange).toHaveBeenCalledTimes(1);
    });

    it("does not fire onChange when disabled", () => {
      const handleChange = vi.fn();
      testContainer.render(<Input isDisabled onChange={handleChange} />);
      const input = testContainer.queryInput();

      EventHelpers.change(input, "should not work");

      expect(handleChange).not.toHaveBeenCalled();
      expect(input.disabled).toBe(true);
    });

    it("フォーカス中は外側 4px・角丸 lg のリングを ::before で描き、ring-offset の白い隙間は使わない", () => {
      testContainer.render(<Input />);
      const input = testContainer.queryInput();

      EventHelpers.focus(input);

      const container = input.parentElement!;
      expect(container.className).toContain("before:inset-[-5px]");
      expect(container.className).toContain(
        "before:rounded-[var(--radius-lg)]"
      );
      expect(container.className).not.toMatch(/ring-offset/);
    });

    it("calls onFocus when input receives focus", () => {
      const handleFocus = vi.fn();
      testContainer.render(<Input onFocus={handleFocus} />);
      const input = testContainer.queryInput();

      EventHelpers.focus(input);

      expect(handleFocus).toHaveBeenCalledTimes(1);
    });

    it("calls onBlur when input loses focus", () => {
      const handleBlur = vi.fn();
      testContainer.render(<Input onBlur={handleBlur} />);
      const input = testContainer.queryInput();

      EventHelpers.focus(input);
      EventHelpers.blur(input);

      expect(handleBlur).toHaveBeenCalledTimes(1);
    });
  });

  describe("Container Click Focus", () => {
    it("focuses input when container is clicked", () => {
      testContainer.render(<Input />);
      const wrapper = testContainer.getContainer()
        .firstElementChild as HTMLElement;
      const input = testContainer.queryInput();

      expect(document.activeElement).not.toBe(input);

      EventHelpers.click(wrapper);

      expect(document.activeElement).toBe(input);
    });

    it("does not focus input when container is clicked and input is disabled", () => {
      testContainer.render(<Input isDisabled />);
      const wrapper = testContainer.getContainer()
        .firstElementChild as HTMLElement;
      const input = testContainer.queryInput();

      EventHelpers.click(wrapper);

      expect(document.activeElement).not.toBe(input);
    });
  });

  describe("Disabled State", () => {
    it("sets disabled attribute when isDisabled is true", () => {
      testContainer.render(<Input isDisabled />);
      const input = testContainer.queryInput();

      expect(A11yHelpers.isDisabled(input)).toBe(true);
    });

    it("applies disabled styling classes", () => {
      testContainer.render(<Input isDisabled />);
      const container = testContainer.getContainer().firstElementChild;

      expect(container?.className).toContain("cursor-not-allowed");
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
          <Input size={size as keyof typeof sizeClassMap} />
        );
        const container = testContainer.getContainer().firstElementChild;

        expect(container?.className).toContain(expectedClass);
      });
    });
  });

  describe("Invalid State", () => {
    it("applies invalid state classes when isInvalid is true", () => {
      testContainer.render(<Input isInvalid />);
      const container = testContainer.getContainer().firstElementChild;

      expect(container?.className).toContain(
        "border-border-negative-extra-high-enabled"
      );
    });

    it("maintains invalid state with icon button", () => {
      testContainer.render(<Input isInvalid isTrigger triggerIcon="edit" />);
      const container = testContainer.getContainer().firstElementChild;

      expect(container?.className).toContain(
        "border-border-negative-extra-high-enabled"
      );
    });
  });

  describe("Accessibility", () => {
    it("has proper ARIA attributes", () => {
      testContainer.render(<Input aria-label="Search field" />);
      const input = testContainer.queryInput();

      expect(A11yHelpers.hasAriaLabel(input, "Search field")).toBe(true);
    });

    it("associates with label when id is provided", () => {
      testContainer.render(
        <div>
          <label htmlFor="test-input">Test Label</label>
          <Input id="test-input" />
        </div>
      );
      const input = testContainer.querySelector("#test-input");

      expect(input?.getAttribute("id")).toBe("test-input");
    });

    it("supports aria-describedby for error messages", () => {
      testContainer.render(
        <div>
          <Input aria-describedby="error-message" isInvalid />
          <div id="error-message">This field is required</div>
        </div>
      );
      const input = testContainer.queryInput();

      expect(A11yHelpers.hasAriaDescribedBy(input)).toBe(true);
    });
  });

  describe("Keyboard Navigation", () => {
    it("supports standard keyboard navigation", () => {
      testContainer.render(<Input />);
      const input = testContainer.queryInput();

      EventHelpers.keyDown(input, "Enter");
      EventHelpers.keyDown(input, "Tab");

      expect(input).toBeTruthy();
    });

    it("allows tab navigation to icon button when present", () => {
      testContainer.render(<Input isTrigger triggerIcon="edit" />);
      const input = testContainer.queryInput();
      const button = testContainer.queryButton();

      EventHelpers.focus(input);
      EventHelpers.keyDown(input, "Tab");

      expect(button.tabIndex).toBeGreaterThanOrEqual(0);
    });
  });

  describe("Controlled vs Uncontrolled", () => {
    it("works in uncontrolled mode with defaultValue", () => {
      testContainer.render(<Input defaultValue="initial" />);
      const input = testContainer.queryInput();

      EventHelpers.change(input, "user input");

      expect(input.value).toBe("user input");
    });

    it("works in controlled mode with value prop", () => {
      const handleChange = vi.fn();
      testContainer.render(
        <Input value="controlled" onChange={handleChange} />
      );
      const input = testContainer.queryInput();

      EventHelpers.change(input, "new value");

      expect(handleChange).toHaveBeenCalled();
      expect(input.value).toBe("controlled");
    });
  });

  describe("Error Handling", () => {
    it("handles missing props gracefully", () => {
      expect(() => {
        testContainer.render(<Input />);
      }).not.toThrow();

      const input = testContainer.queryInput();
      expect(input).toBeTruthy();
    });

    it("handles rapid value changes gracefully", () => {
      const handleChange = vi.fn();
      testContainer.render(<Input onChange={handleChange} />);
      const input = testContainer.queryInput();

      EventHelpers.change(input, "first");
      EventHelpers.change(input, "second");
      EventHelpers.change(input, "third");

      expect(handleChange).toHaveBeenCalledTimes(3);
    });
  });

  describe("Integration", () => {
    it("works with form submission", () => {
      testContainer.render(
        <form>
          <Input name="username" defaultValue="testuser" />
        </form>
      );
      const input = testContainer.queryInput();

      expect(input.name).toBe("username");
      expect(input.value).toBe("testuser");
    });

    it("supports various input types", () => {
      testContainer.render(<Input type="email" />);
      const input = testContainer.queryInput();

      expect(input.type).toBe("email");
    });
  });

  describe("triggerProps forwarding", () => {
    it("forwards aria-* attributes to the trigger button", () => {
      testContainer.render(
        <Input
          isTrigger
          triggerIcon="calendar_today"
          triggerAriaLabel="日付を選択"
          triggerProps={{
            "aria-haspopup": "dialog",
            "aria-expanded": true,
            "aria-controls": "popover-id",
          }}
        />
      );

      const button = testContainer.queryButton();

      expect(button.getAttribute("aria-haspopup")).toBe("dialog");
      expect(button.getAttribute("aria-expanded")).toBe("true");
      expect(button.getAttribute("aria-controls")).toBe("popover-id");
      expect(button.getAttribute("aria-label")).toBe("日付を選択");
    });

    it("triggerAriaLabel takes precedence over triggerProps['aria-label']", () => {
      testContainer.render(
        <Input
          isTrigger
          triggerAriaLabel="from triggerAriaLabel"
          triggerProps={{ "aria-label": "from triggerProps" }}
        />
      );

      const button = testContainer.queryButton();
      expect(button.getAttribute("aria-label")).toBe("from triggerAriaLabel");
    });

    it("onIconButtonClick takes precedence over triggerProps.onClick", () => {
      const dedicated = vi.fn();
      const fromProps = vi.fn();
      testContainer.render(
        <Input
          isTrigger
          triggerAriaLabel="trigger"
          onIconButtonClick={dedicated}
          triggerProps={{ onClick: fromProps }}
        />
      );

      const button = testContainer.queryButton();
      EventHelpers.click(button);

      expect(dedicated).toHaveBeenCalledTimes(1);
      expect(fromProps).not.toHaveBeenCalled();
    });

    it("falls back to triggerProps.onClick when onIconButtonClick is not provided", () => {
      const fromProps = vi.fn();
      testContainer.render(
        <Input
          isTrigger
          triggerAriaLabel="trigger"
          triggerProps={{ onClick: fromProps }}
        />
      );

      const button = testContainer.queryButton();
      EventHelpers.click(button);

      expect(fromProps).toHaveBeenCalledTimes(1);
    });

    it("forwards non-ARIA HTML attributes via triggerProps", () => {
      testContainer.render(
        <Input
          isTrigger
          triggerAriaLabel="trigger"
          triggerProps={{ id: "my-trigger", "data-testid": "trigger-btn" }}
        />
      );

      const button = testContainer.queryButton();
      expect(button.id).toBe("my-trigger");
      expect(button.getAttribute("data-testid")).toBe("trigger-btn");
    });

    it("does not forward focus/blur/type/disabled — Input controls them", () => {
      const handlerOnFocus = vi.fn();
      const handlerOnBlur = vi.fn();
      testContainer.render(
        <Input
          isTrigger
          triggerAriaLabel="trigger"
          triggerProps={{
            onFocus: handlerOnFocus,
            onBlur: handlerOnBlur,
            type: "submit",
            disabled: true,
          }}
        />
      );

      const button = testContainer.queryButton();

      expect(button.type).toBe("button");
      expect(button.disabled).toBe(false);

      EventHelpers.focus(button);
      EventHelpers.blur(button);
      expect(handlerOnFocus).not.toHaveBeenCalled();
      expect(handlerOnBlur).not.toHaveBeenCalled();
    });
  });
});
