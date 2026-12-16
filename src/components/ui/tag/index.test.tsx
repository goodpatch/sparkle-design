/**
 * @jest-environment jsdom
 */

import React from "react";
import { screen } from "@testing-library/react";
import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { TestContainer } from "@/test/helpers";
import { Tag } from "./index";

let testContainer: TestContainer;

const renderTag = (props: React.ComponentProps<typeof Tag>) => {
  const testId = `tag-${Math.random().toString(36).slice(2)}`;
  testContainer.render(<Tag data-testid={testId} {...props} />);
  return screen.getByTestId(testId);
};

describe("Tag", () => {
  it("既定bodyにはドットを追加しない", () => {
    const tag = renderTag({ children: "状態" });
    expect(tag.querySelector('[aria-hidden="true"]')).toBeNull();
  });
  it.each([
    ["solid", "warning", "bg-object-inverse"],
    ["subtle", "success", "bg-object-success"],
    ["outline", "negative", "bg-object-negative-enabled"],
  ] as const)("%s/%sのドットは装飾として表示する", (variant, status, color) => {
    const tag = renderTag({
      body: "status",
      variant,
      status,
      children: "状態",
    });
    const dot = tag.querySelector('[aria-hidden="true"]');
    expect(dot).not.toBeNull();
    expect(dot?.firstElementChild?.className).toContain(color);
    expect(tag.textContent).toBe("状態");
  });
  beforeEach(() => {
    testContainer = new TestContainer();
    testContainer.setup();
  });

  afterEach(() => {
    testContainer.cleanup();
  });

  describe("Basic Rendering", () => {
    it("renders with default props", () => {
      const tag = renderTag({ children: "Sample Tag" });

      expect(tag).toBeInTheDocument();
      expect(tag).toHaveClass("inline-flex", "items-center", "justify-center");
    });

    it("renders with custom content", () => {
      renderTag({ children: "Custom Content" });

      expect(screen.getByText("Custom Content")).toBeInTheDocument();
    });

    it("applies custom className", () => {
      const tag = renderTag({ children: "Test", className: "custom-class" });

      expect(tag).toHaveClass("custom-class");
    });
  });

  describe("Variant Styling", () => {
    const variants = [
      { variant: "solid" as const, expected: "bg-object-neutral-middle" },
      { variant: "outline" as const, expected: "bg-surface-base-0" },
      {
        variant: "subtle" as const,
        expected: "bg-surface-neutral-middle-enabled",
      },
    ];

    variants.forEach(({ variant, expected }) => {
      it(`applies ${variant} variant styles`, () => {
        const tag = renderTag({ variant, children: "Test Tag" });

        expect(tag).toHaveClass(expected);
      });
    });
  });

  describe("Size Variants", () => {
    const sizes = [
      { size: "sm" as const, expected: "min-w-10" },
      { size: "md" as const, expected: "min-w-12" },
      { size: "lg" as const, expected: "min-w-14" },
    ];

    sizes.forEach(({ size, expected }) => {
      it(`applies ${size} size styles`, () => {
        const tag = renderTag({ size, children: "Test Tag" });

        expect(tag).toHaveClass(expected);
      });
    });
  });

  describe("Status Variants", () => {
    const statuses = [
      { status: "neutral" as const, expected: "bg-object-neutral-middle" },
      { status: "info" as const, expected: "bg-object-info" },
      { status: "success" as const, expected: "bg-object-success" },
      { status: "warning" as const, expected: "bg-object-warning" },
      { status: "negative" as const, expected: "bg-object-negative-enabled" },
    ];

    statuses.forEach(({ status, expected }) => {
      it(`applies ${status} status styles`, () => {
        const tag = renderTag({ status, children: "Test Tag" });

        expect(tag.className).toContain(expected);
      });
    });
  });

  describe("Combined Props", () => {
    it("applies multiple props correctly", () => {
      const tag = renderTag({
        variant: "outline",
        size: "lg",
        status: "info",
        className: "custom",
        children: "Combined Props",
      });

      expect(tag).toHaveClass("border", "min-w-14", "custom");
      expect(tag.className).toContain("border-border-info");
    });
  });

  describe("Accessibility", () => {
    it("supports ARIA attributes", () => {
      const tag = renderTag({
        "aria-label": "Information tag",
        role: "status",
        children: "Info",
      });

      expect(tag).toHaveAttribute("aria-label", "Information tag");
      expect(tag).toHaveAttribute("role", "status");
    });
  });

  describe("Edge Cases", () => {
    it("handles empty content", () => {
      const tag = renderTag({ children: "" });

      expect(tag).toBeInTheDocument();
    });

    it("handles numeric content", () => {
      renderTag({ children: 42 });

      expect(screen.getByText("42")).toBeInTheDocument();
    });

    it("handles React node content", () => {
      renderTag({
        children: (
          <>
            <span>Complex</span> Content
          </>
        ),
      });

      expect(screen.getByText("Complex")).toBeInTheDocument();
      expect(screen.getByText("Content")).toBeInTheDocument();
    });

    it("applies truncate styles for text overflow", () => {
      const tag = renderTag({
        children: "This is a very long tag text that should show ellipsis",
      });

      const span = tag.querySelector("span");
      expect(span).toHaveClass("truncate");
    });
  });
});

describe("Tag（強制カラーモード）", () => {
  let container: TestContainer;

  beforeEach(() => {
    container = new TestContainer();
    container.setup();
  });

  afterEach(() => {
    container.cleanup();
  });

  it("solid は強制カラーモードで枠を描き、subtle と見分けられる", () => {
    container.render(
      <Tag data-testid="fc-tag" variant="solid">
        完了
      </Tag>
    );
    const element = container.querySelector(
      '[data-testid="fc-tag"]'
    ) as HTMLElement;

    expect(element.className.split(/\s+/)).toEqual(
      expect.arrayContaining(["forced-colors:border"])
    );
  });
});
