/**
 * @jest-environment jsdom
 */

import React from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { screen, within } from "@testing-library/react";
import { useForm } from "react-hook-form";
import {
  TestContainer,
  EventHelpers,
  A11yHelpers,
  StyleHelpers,
} from "../../../test/helpers";
import {
  Form,
  FormControl,
  FormErrorMessage,
  FormField,
  FormHeader,
  FormItem,
} from "../form";
import { Radio, RadioItem } from "./index";

/**
 * Form と組み合わせた Radio のテスト用コンポーネント
 * en: Test component combining Radio with Form
 */
function RadioFormComponent({ errorMessage }: { errorMessage?: string }) {
  const form = useForm<{ plan: string }>({ defaultValues: { plan: "" } });

  React.useEffect(() => {
    if (errorMessage) {
      form.setError("plan", { message: errorMessage });
    }
  }, [errorMessage, form]);

  return (
    <Form {...form}>
      <FormField
        control={form.control}
        name="plan"
        render={({ field }) => (
          <FormItem>
            <FormHeader label="プラン" />
            <FormControl>
              <Radio value={field.value} onValueChange={field.onChange}>
                <RadioItem value="free" id="plan-free" label="無料" />
                <RadioItem value="pro" id="plan-pro" label="有料" />
              </Radio>
            </FormControl>
            <FormErrorMessage />
          </FormItem>
        )}
      />
    </Form>
  );
}

let testContainer: TestContainer;

beforeEach(() => {
  testContainer = new TestContainer();
  testContainer.setup();
});

afterEach(() => {
  testContainer.cleanup();
});

describe("Radio", () => {
  describe("Basic Rendering", () => {
    it("renders radio group with items", () => {
      testContainer.render(
        <Radio>
          <RadioItem value="option1" id="radio1" label="オプション1" />
          <RadioItem value="option2" id="radio2" label="オプション2" />
        </Radio>
      );

      const radio1 = testContainer.querySelector("#radio1");
      const radio2 = testContainer.querySelector("#radio2");

      expect(radio1).toBeDefined();
      expect(radio2).toBeDefined();
    });

    it("renders with default medium size", () => {
      testContainer.render(
        <Radio>
          <RadioItem value="option1" id="radio1" label="オプション1" />
        </Radio>
      );

      const radioItem = testContainer.querySelector("#radio1");
      const indicator = radioItem.querySelector('div[class*="h-[18px]"]');

      expect(StyleHelpers.hasClass(radioItem, "h-10")).toBe(true);
      expect(StyleHelpers.hasClass(radioItem, "w-[18px]")).toBe(true);
      expect(indicator).toBeTruthy();
    });
  });

  describe("Size Variants", () => {
    it("applies small size classes correctly", () => {
      testContainer.render(
        <Radio>
          <RadioItem value="option1" id="radio1" label="小さい" size="sm" />
        </Radio>
      );

      const radioItem = testContainer.querySelector("#radio1");
      const indicator = radioItem.querySelector('div[class*="h-4"]');

      expect(StyleHelpers.hasClass(radioItem, "h-8")).toBe(true);
      expect(StyleHelpers.hasClass(radioItem, "w-4")).toBe(true);
      expect(indicator).toBeTruthy();
    });

    it("applies large size classes correctly", () => {
      testContainer.render(
        <Radio>
          <RadioItem value="option1" id="radio1" label="大きい" size="lg" />
        </Radio>
      );

      const radioItem = testContainer.querySelector("#radio1");
      const indicator = radioItem.querySelector('div[class*="h-5"]');

      expect(StyleHelpers.hasClass(radioItem, "h-12")).toBe(true);
      expect(StyleHelpers.hasClass(radioItem, "w-5")).toBe(true);
      expect(indicator).toBeTruthy();
    });
  });

  describe("User Interaction", () => {
    it("selects radio item when clicked", () => {
      testContainer.render(
        <Radio>
          <RadioItem value="option1" id="radio1" label="オプション1" />
          <RadioItem value="option2" id="radio2" label="オプション2" />
        </Radio>
      );

      const radio1 = testContainer.querySelector("#radio1");
      EventHelpers.click(radio1);

      expect(radio1.getAttribute("data-state")).toBe("checked");
      expect(radio1.getAttribute("aria-checked")).toBe("true");
    });

    it("deselects previous selection when new item is clicked", () => {
      testContainer.render(
        <Radio>
          <RadioItem value="option1" id="radio1" label="オプション1" />
          <RadioItem value="option2" id="radio2" label="オプション2" />
        </Radio>
      );

      const radio1 = testContainer.querySelector("#radio1");
      const radio2 = testContainer.querySelector("#radio2");

      EventHelpers.click(radio1);
      EventHelpers.click(radio2);

      expect(radio1.getAttribute("data-state")).toBe("unchecked");
      expect(radio1.getAttribute("aria-checked")).toBe("false");
      expect(radio2.getAttribute("data-state")).toBe("checked");
      expect(radio2.getAttribute("aria-checked")).toBe("true");
    });

    it("calls onValueChange callback when selection changes", () => {
      const handleValueChange = vi.fn();
      testContainer.render(
        <Radio onValueChange={handleValueChange}>
          <RadioItem value="option1" id="radio1" label="オプション1" />
          <RadioItem value="option2" id="radio2" label="オプション2" />
        </Radio>
      );

      const radio1 = testContainer.querySelector("#radio1");
      EventHelpers.click(radio1);

      expect(handleValueChange).toHaveBeenCalledTimes(1);
      expect(handleValueChange).toHaveBeenCalledWith("option1");
    });

    it("works with controlled mode", () => {
      const handleValueChange = vi.fn();
      testContainer.render(
        <Radio value="option2" onValueChange={handleValueChange}>
          <RadioItem value="option1" id="radio1" label="オプション1" />
          <RadioItem value="option2" id="radio2" label="オプション2" />
        </Radio>
      );

      const radio1 = testContainer.querySelector("#radio1");
      const radio2 = testContainer.querySelector("#radio2");

      expect(radio1.getAttribute("data-state")).toBe("unchecked");
      expect(radio2.getAttribute("data-state")).toBe("checked");
    });
  });

  describe("Disabled State", () => {
    it("applies disabled styling when disabled", () => {
      testContainer.render(
        <Radio>
          <RadioItem
            value="option1"
            id="radio1"
            label="無効なオプション"
            disabled
          />
        </Radio>
      );

      const radio = testContainer.querySelector("#radio1");
      const label = testContainer.querySelector('label[for="radio1"]');

      expect(A11yHelpers.isDisabled(radio)).toBe(true);
      expect(StyleHelpers.hasClass(label, "text-text-neutral-disabled")).toBe(
        true
      );
      expect(StyleHelpers.hasClass(label, "cursor-not-allowed")).toBe(true);
    });

    it("does not respond to clicks when disabled", () => {
      const handleValueChange = vi.fn();
      testContainer.render(
        <Radio onValueChange={handleValueChange}>
          <RadioItem
            value="option1"
            id="radio1"
            label="無効なオプション"
            disabled
          />
          <RadioItem value="option2" id="radio2" label="有効なオプション" />
        </Radio>
      );

      const radio1 = testContainer.querySelector("#radio1");
      EventHelpers.click(radio1);

      expect(radio1.getAttribute("data-state")).toBe("unchecked");
      expect(handleValueChange).not.toHaveBeenCalled();
    });
  });

  describe("Invalid State", () => {
    it("applies error styling when isInvalid is true", () => {
      testContainer.render(
        <Radio>
          <RadioItem
            value="option1"
            id="radio1"
            label="エラーオプション"
            isInvalid
          />
        </Radio>
      );

      const radioItem = testContainer.querySelector("#radio1");
      const indicator = radioItem.querySelector(
        'div[class*="border-object-negative-enabled"]'
      );

      expect(indicator).toBeTruthy();
      expect(
        StyleHelpers.hasClass(indicator!, "border-object-negative-enabled")
      ).toBe(true);
    });

    it("applies error styling when selected and invalid", () => {
      testContainer.render(
        <Radio value="option1">
          <RadioItem
            value="option1"
            id="radio1"
            label="エラーオプション"
            isInvalid
          />
        </Radio>
      );

      const radioItem = testContainer.querySelector("#radio1");
      const indicator = radioItem.querySelector(
        'div[class*="border-object-negative-enabled"]'
      );

      expect(radioItem.getAttribute("data-state")).toBe("checked");
      expect(indicator).toBeTruthy();
      expect(
        StyleHelpers.hasClass(indicator!, "border-object-negative-enabled")
      ).toBe(true);
    });
  });

  describe("Label Integration", () => {
    it("renders label with correct association", () => {
      testContainer.render(
        <Radio>
          <RadioItem value="option1" id="radio1" label="テストラベル" />
        </Radio>
      );

      const label = testContainer.querySelector('label[for="radio1"]');

      expect(label).toBeDefined();
      expect(label.textContent).toBe("テストラベル");
      expect(label.getAttribute("for")).toBe("radio1");
    });

    it("allows selection via label click", () => {
      testContainer.render(
        <Radio>
          <RadioItem value="option1" id="radio1" label="クリック可能ラベル" />
        </Radio>
      );

      const label = testContainer.querySelector('label[for="radio1"]');
      const radio = testContainer.querySelector("#radio1");
      EventHelpers.click(label);

      expect(radio.getAttribute("data-state")).toBe("checked");
    });

    it("associates the label without an id, so label clicks select and the radio is named", () => {
      testContainer.render(
        <Radio aria-label="サイズ">
          <RadioItem value="sm" label="小" />
          <RadioItem value="md" label="中" />
        </Radio>
      );
      const container = testContainer.getContainer();

      EventHelpers.click(within(container).getByText("中"));

      const small = within(container).getByRole("radio", { name: "小" });
      const medium = within(container).getByRole("radio", { name: "中" });
      expect(medium.getAttribute("data-state")).toBe("checked");
      expect(small.getAttribute("data-state")).toBe("unchecked");
      expect(small.id).not.toBe(medium.id);
    });

    it("keeps the given id when one is passed", () => {
      testContainer.render(
        <Radio>
          <RadioItem value="option1" id="radio1" label="オプション1" />
        </Radio>
      );

      const radio = within(testContainer.getContainer()).getByRole("radio", {
        name: "オプション1",
      });
      expect(radio.id).toBe("radio1");
    });

    it("renders without label when label prop is not provided", () => {
      testContainer.render(
        <Radio>
          <RadioItem value="option1" id="radio1" />
        </Radio>
      );

      const label = testContainer
        .getContainer()
        .querySelector('label[for="radio1"]');

      expect(label).toBeNull();
    });
  });

  describe("Accessibility", () => {
    it("has proper ARIA attributes", () => {
      testContainer.render(
        <Radio>
          <RadioItem value="option1" id="radio1" label="オプション1" />
        </Radio>
      );

      const radio = testContainer.querySelector("#radio1");

      expect(radio.getAttribute("role")).toBe("radio");
      expect(radio.getAttribute("aria-checked")).toBe("false");
      expect(radio.getAttribute("type")).toBe("button");
    });

    it("updates aria-checked when selection changes", () => {
      testContainer.render(
        <Radio>
          <RadioItem value="option1" id="radio1" label="オプション1" />
        </Radio>
      );

      const radio = testContainer.querySelector("#radio1");
      EventHelpers.click(radio);

      expect(radio.getAttribute("aria-checked")).toBe("true");
    });
  });

  describe("Edge Cases", () => {
    it("handles undefined value prop gracefully", () => {
      expect(() => {
        testContainer.render(
          <Radio>
            <RadioItem value={undefined as any} id="radio1" label="値なし" />
          </Radio>
        );
      }).not.toThrow();
    });

    it("handles empty radio group", () => {
      expect(() => {
        testContainer.render(<Radio />);
      }).not.toThrow();
    });

    it("handles single radio item", () => {
      testContainer.render(
        <Radio>
          <RadioItem value="single" id="radio1" label="単一オプション" />
        </Radio>
      );

      const radio = testContainer.querySelector("#radio1");
      EventHelpers.click(radio);

      expect(radio.getAttribute("data-state")).toBe("checked");
    });
  });

  describe("Keyboard Navigation", () => {
    it.skip("responds to keyboard navigation (Arrow keys)", () => {
      // jsdom では Radix のキーボード操作を再現できないので、ブラウザのテストで確かめる
    });

    it.skip("responds to keyboard activation (Space key)", () => {
      // jsdom では Radix のキーボード操作を再現できないので、ブラウザのテストで確かめる
    });
  });

  describe("Figma token mapping", () => {
    // Figma: Radio/Parts/Item 176:7906（2026-10-01 取得）
    const renderItem = (props: {
      isInvalid?: boolean;
      disabled?: boolean;
      checked?: boolean;
    }) => {
      testContainer.render(
        <Radio defaultValue={props.checked ? "a" : undefined}>
          <RadioItem
            value="a"
            id="token-radio"
            label="A"
            isInvalid={props.isInvalid}
            disabled={props.disabled}
          />
        </Radio>
      );
      const item = testContainer.querySelector("#token-radio");
      const ring = item.firstElementChild as HTMLElement;
      const dot = item.querySelector(
        '[data-slot="radio-group-indicator"]'
      ) as HTMLElement | null;
      return { item, ring, dot };
    };

    it.each([
      [
        "neutral",
        {},
        [
          "bg-surface-base-0",
          "border-object-neutral-low",
          "hover:border-object-neutral-middle",
        ],
      ],
      [
        "neutral disabled",
        { disabled: true },
        [
          "border-object-neutral-disabled",
          "[.group[data-state=checked]_&]:border-object-primary-disabled",
        ],
      ],
      [
        "invalid",
        { isInvalid: true },
        [
          "border-object-negative-enabled",
          "hover:border-object-negative-hover",
        ],
      ],
      [
        "invalid disabled",
        { isInvalid: true, disabled: true },
        ["border-object-negative-disabled"],
      ],
    ])("applies %s ring tokens", (_, props, expected) => {
      const { ring } = renderItem(props);
      expected.forEach(cls =>
        expect(ring.className.split(/\s+/)).toContain(cls)
      );
    });

    it.each([
      [
        "neutral",
        {},
        [
          "[.group[data-state=checked]_&]:bg-object-primary-enabled",
          "[.group[data-state=checked]_&]:hover:bg-object-primary-hover",
        ],
      ],
      [
        "neutral disabled",
        { disabled: true },
        ["[.group[data-state=checked]_&]:bg-object-primary-disabled"],
      ],
      [
        "invalid",
        { isInvalid: true },
        [
          "[.group[data-state=checked]_&]:bg-object-negative-enabled",
          "[.group[data-state=checked]_&]:hover:bg-object-negative-hover",
        ],
      ],
      [
        "invalid disabled",
        { isInvalid: true, disabled: true },
        ["[.group[data-state=checked]_&]:bg-object-negative-disabled"],
      ],
    ])("applies %s checked dot tokens", (_, props, expected) => {
      const { dot } = renderItem({ ...props, checked: true });
      expect(dot).toBeTruthy();
      expected.forEach(cls =>
        expect(dot!.className.split(/\s+/)).toContain(cls)
      );
    });

    it("uses text-neutral-middle for the label (not the undefined text-medium)", () => {
      renderItem({});
      const label = testContainer.querySelector('label[for="token-radio"]');
      expect(label.className).toContain("text-text-neutral-middle");
      expect(label.className).not.toContain("text-text-medium");
    });

    it("sets aria-invalid on the radiogroup, not on each radio (ARIA 1.2)", () => {
      testContainer.render(
        <Radio isInvalid>
          <RadioItem value="a" id="g-a" label="A" />
          <RadioItem value="b" id="g-b" label="B" />
        </Radio>
      );
      const group = testContainer.querySelector('[role="radiogroup"]');
      expect(group.getAttribute("aria-invalid")).toBe("true");
      testContainer
        .getContainer()
        .querySelectorAll('[role="radio"]')
        .forEach((r: Element) =>
          expect(r.hasAttribute("aria-invalid")).toBe(false)
        );
    });

    it("propagates group isInvalid to every item's error style", () => {
      testContainer.render(
        <Radio isInvalid>
          <RadioItem value="a" id="p-a" label="A" />
        </Radio>
      );
      const ring = testContainer.querySelector("#p-a")
        .firstElementChild as HTMLElement;
      expect(ring.className.split(/\s+/)).toContain(
        "border-object-negative-enabled"
      );
    });

    it("treats aria-invalid passed to Radio (e.g. by FormControl) as invalid", () => {
      testContainer.render(
        <Radio aria-invalid>
          <RadioItem value="a" id="f-a" label="A" />
        </Radio>
      );
      const group = testContainer.querySelector('[role="radiogroup"]');
      expect(group.getAttribute("aria-invalid")).toBe("true");
      const ring = testContainer.querySelector("#f-a")
        .firstElementChild as HTMLElement;
      expect(ring.className.split(/\s+/)).toContain(
        "border-object-negative-enabled"
      );
    });

    it.each([false, "false", ""] as const)(
      "does not treat aria-invalid=%j as invalid",
      value => {
        testContainer.render(
          <Radio aria-invalid={value as React.AriaAttributes["aria-invalid"]}>
            <RadioItem value="a" id="n-a" label="A" />
          </Radio>
        );
        const group = testContainer.querySelector('[role="radiogroup"]');
        expect(group.hasAttribute("aria-invalid")).toBe(false);
      }
    );

    it("does not set aria-invalid when valid, and item-level isInvalid stays visual only", () => {
      const { item } = renderItem({ isInvalid: true });
      expect(item.hasAttribute("aria-invalid")).toBe(false);
      const group = testContainer.querySelector('[role="radiogroup"]');
      expect(group.hasAttribute("aria-invalid")).toBe(false);
    });
  });

  describe("Accessible name of the radiogroup", () => {
    it("names the radiogroup from <label for> via aria-labelledby", async () => {
      testContainer.render(
        <div>
          <label id="grp-label" htmlFor="grp">
            プラン
          </label>
          <Radio id="grp">
            <RadioItem value="a" id="grp-a" label="A" />
          </Radio>
        </div>
      );
      const group = testContainer.querySelector('[role="radiogroup"]');
      await vi.waitFor(() =>
        expect(group.getAttribute("aria-labelledby")).toBe("grp-label")
      );
    });

    it("keeps an explicit aria-labelledby / aria-label", () => {
      testContainer.render(
        <div>
          <label id="other" htmlFor="grp2">
            other
          </label>
          <Radio id="grp2" aria-labelledby="explicit">
            <RadioItem value="a" id="grp2-a" label="A" />
          </Radio>
        </div>
      );
      const group = testContainer.querySelector('[role="radiogroup"]');
      expect(group.getAttribute("aria-labelledby")).toBe("explicit");
    });

    it("runs the cleanup returned by a React 19 callback ref on unmount", () => {
      const cleanup = vi.fn();
      const callbackRef = vi.fn(() => cleanup);
      testContainer.render(
        <Radio ref={callbackRef}>
          <RadioItem value="a" id="cb-a" label="A" />
        </Radio>
      );
      expect(callbackRef).toHaveBeenCalled();
      testContainer.cleanup();
      // Radix 内部で ref が付け直されることがあるため回数は固定せず、ref が付いた回数だけ
      // cleanup が呼ばれ、ref(null) は呼ばれないことを確かめる
      expect(cleanup).toHaveBeenCalledTimes(callbackRef.mock.calls.length);
      expect(callbackRef).not.toHaveBeenCalledWith(null);
      testContainer = new TestContainer();
      testContainer.setup();
    });

    it("forwards ref to the radiogroup element", () => {
      const ref = React.createRef<HTMLDivElement>();
      testContainer.render(
        <Radio ref={ref}>
          <RadioItem value="a" id="ref-a" label="A" />
        </Radio>
      );
      expect(ref.current?.getAttribute("role")).toBe("radiogroup");
    });
  });

  describe("Form integration", () => {
    it("names the radiogroup with the FormHeader label", async () => {
      testContainer.render(<RadioFormComponent />);
      const group = await screen.findByRole("radiogroup", { name: "プラン" });
      expect(group).toBeInTheDocument();
      expect(group).not.toHaveAttribute("aria-invalid");
    });

    it("exposes the form error on the radiogroup and styles every item", async () => {
      testContainer.render(
        <RadioFormComponent errorMessage="プランを選択してください" />
      );
      const group = await screen.findByRole("radiogroup", { name: "プラン" });
      await vi.waitFor(() =>
        expect(group).toHaveAttribute("aria-invalid", "true")
      );
      screen.getAllByRole("radio").forEach(radio => {
        expect(radio).not.toHaveAttribute("aria-invalid");
        expect(
          (radio.firstElementChild as HTMLElement).className.split(/\s+/)
        ).toContain("border-object-negative-enabled");
      });
    });
  });
});

describe("Radio（強制カラーモード）", () => {
  let testContainer: TestContainer;

  beforeEach(() => {
    testContainer = new TestContainer();
    testContainer.setup();
  });

  afterEach(() => {
    testContainer.cleanup();
  });

  const renderChecked = (props: { disabled?: boolean } = {}) => {
    testContainer.render(
      <Radio defaultValue="option1">
        <RadioItem value="option1" id="radio1" label="選択中" {...props} />
      </Radio>
    );
    const dot = testContainer.querySelector(
      '[data-slot="radio-group-indicator"]'
    ) as HTMLElement;
    return { dot, inner: dot.firstElementChild as HTMLElement };
  };

  it("選択中の点をシステムカラー Highlight で塗り、背景色が消されても選択が見える", () => {
    const { dot, inner } = renderChecked();

    const classes = dot.className.split(/\s+/);
    expect(classes).toContain("forced-colors:forced-color-adjust-none");
    expect(classes).toContain("forced-colors:bg-[Highlight]!");
    expect(inner.className.split(/\s+/)).toContain("forced-colors:bg-[Canvas]");
  });

  it.each([
    ["RadioItem 側で無効にしたとき", { item: true, group: false }],
    ["Radio（グループ）側で無効にしたとき", { item: false, group: true }],
  ])("%s、選択中の点を GrayText で塗る", (_, { item, group }) => {
    testContainer.render(
      <Radio defaultValue="option1" disabled={group}>
        <RadioItem value="option1" id="radio1" label="選択中" disabled={item} />
      </Radio>
    );

    const dot = testContainer.querySelector(
      '[data-slot="radio-group-indicator"]'
    ) as HTMLElement;
    const itemEl = dot.closest(".group") as HTMLElement;

    expect(itemEl).toHaveAttribute("data-disabled");
    expect(dot.className.split(/\s+/)).toContain(
      "forced-colors:[.group[data-disabled]_&]:bg-[GrayText]!"
    );
  });
});
