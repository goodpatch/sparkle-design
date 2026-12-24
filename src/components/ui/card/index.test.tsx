/**
 * @jest-environment jsdom
 */

import React from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { TestContainer, EventHelpers } from "../../../test/helpers";
import {
  Card,
  ClickableCard,
  CardHeader,
  CardTitle,
  CardDescription,
  CardControl,
  CardContent,
  CardFooter,
  type ClickableCardProps,
  type CardContentProps,
} from "./index";

/**
 * テストデータ定数
 * en: Test data constants
 */
const CARD_BASE_CLASSES = [
  "rounded-container",
  "border",
  "border-border-neutral-middle",
  "bg-surface-base-0",
  "text-text-neutral-middle",
  "py-4",
] as const;
const CLICKABLE_CARD_BASE_CLASSES = [
  "rounded-action",
  "border",
  "border-border-neutral-middle",
  "bg-surface-base-0",
  "shadow-flat",
  "text-text-neutral-middle",
  "py-4",
  "cursor-pointer",
  "hover:bg-surface-neutral-middle-enabled",
] as const;

const CLICKABLE_CARD_INTERACTION_CLASSES = [
  "active:bg-surface-neutral-middle-enabled",
  "active:shadow-raise",
  "active:border-border-primary-extra-high",
] as const;

const CLICKABLE_CARD_FOCUS_CLASSES = [
  "focus-visible:outline-hidden",
  "focus-visible:ring-2",
  "focus-visible:ring-border-ring",
  "focus-visible:ring-offset-2",
] as const;

const CLICKABLE_CARD_DISABLED_CLASSES = [
  "disabled:cursor-not-allowed",
  "disabled:bg-surface-base-0",
  "disabled:border-border-neutral-low",
  "disabled:text-text-neutral-disabled",
  "disabled:**:text-text-neutral-disabled",
  "disabled:shadow-flat",
] as const;

const CARD_CONTENT_SPACING_TEST_CASES = [
  { isSpace: true, expectedClasses: ["px-6", "py-2"] },
  { isSpace: false, expectedClasses: [] },
] as const;

/**
 * テストヘルパー関数
 * en: Test helper functions
 */
const TestHelpers = {
  /**
   * Cardを描画して要素を取得
   * en: Render Card and get element
   */
  renderCard(
    container: TestContainer,
    props: React.HTMLAttributes<HTMLDivElement> = {}
  ) {
    container.render(<Card {...props}>Test Card</Card>);
    return container.querySelector("div");
  },

  /**
   * ClickableCardを描画して要素を取得
   * en: Render ClickableCard and get element
   */
  renderClickableCard(
    container: TestContainer,
    props: ClickableCardProps = {}
  ) {
    container.render(
      <ClickableCard {...props}>Test Clickable Card</ClickableCard>
    );
    return container.querySelector("button");
  },

  /**
   * CardContentを描画して要素を取得
   * en: Render CardContent and get element
   */
  renderCardContent(container: TestContainer, props: CardContentProps = {}) {
    container.render(<CardContent {...props}>Test Content</CardContent>);
    return container.querySelector("div");
  },

  /**
   * 複数のクラスが存在することを確認
   * en: Verify that multiple classes exist
   */
  expectClassesToExist(element: Element, classes: readonly string[]) {
    classes.forEach(className => {
      expect(element.className).toContain(className);
    });
  },
};

let testContainer: TestContainer;

beforeEach(() => {
  testContainer = new TestContainer();
  testContainer.setup();
});

afterEach(() => {
  testContainer.cleanup();
});

describe("Card Components", () => {
  describe("Card", () => {
    describe("Basic Rendering", () => {
      it("renders a basic card", () => {
        const card = TestHelpers.renderCard(testContainer);

        expect(card).toBeTruthy();
        expect(card.textContent).toBe("Test Card");
      });

      it("applies base styles correctly", () => {
        const card = TestHelpers.renderCard(testContainer);

        TestHelpers.expectClassesToExist(card, CARD_BASE_CLASSES);
      });

      it("supports custom className", () => {
        const customClass = "my-custom-card-class";
        const card = TestHelpers.renderCard(testContainer, {
          className: customClass,
        });

        expect(card.className).toContain(customClass);
      });

      it("forwards DOM attributes", () => {
        const testId = "custom-card-id";
        testContainer.render(
          <Card data-testid={testId} role="article">
            Test Card
          </Card>
        );
        const card = testContainer.querySelector("div");

        expect(card.getAttribute("data-testid")).toBe(testId);
        expect(card.getAttribute("role")).toBe("article");
      });
    });
  });

  describe("ClickableCard", () => {
    describe("Basic Rendering", () => {
      it("renders as a button element", () => {
        const card = TestHelpers.renderClickableCard(testContainer);

        expect(card).toBeTruthy();
        expect(card.textContent).toBe("Test Clickable Card");
        expect((card as HTMLButtonElement).type).toBe("button");
      });

      it("applies clickable styles correctly", () => {
        const card = TestHelpers.renderClickableCard(testContainer);

        TestHelpers.expectClassesToExist(card, CLICKABLE_CARD_BASE_CLASSES);
        TestHelpers.expectClassesToExist(
          card,
          CLICKABLE_CARD_INTERACTION_CLASSES
        );
      });

      it("has proper focus styles", () => {
        const card = TestHelpers.renderClickableCard(testContainer);

        TestHelpers.expectClassesToExist(card, CLICKABLE_CARD_FOCUS_CLASSES);
      });
    });

    describe("User Interaction", () => {
      it("handles click events properly", async () => {
        const handleClick = vi.fn();
        const card = TestHelpers.renderClickableCard(testContainer, {
          onClick: handleClick,
        });

        await EventHelpers.click(card);

        expect(handleClick).toHaveBeenCalledTimes(1);
      });

      it("provides click event details", async () => {
        const handleClick = vi.fn();
        const card = TestHelpers.renderClickableCard(testContainer, {
          onClick: handleClick,
        });

        await EventHelpers.click(card);

        expect(handleClick).toHaveBeenCalledWith(expect.any(Object));
        expect(handleClick.mock.calls[0][0].type).toBe("click");
      });

      it("supports keyboard interaction", async () => {
        const handleKeyDown = vi.fn();
        const card = TestHelpers.renderClickableCard(testContainer, {
          onKeyDown: handleKeyDown,
        });

        await EventHelpers.keyDown(card, "Enter");

        expect(handleKeyDown).toHaveBeenCalledTimes(1);
      });

      it("can be focused", () => {
        const card = TestHelpers.renderClickableCard(testContainer);

        EventHelpers.focus(card as HTMLElement);

        expect(document.activeElement).toBe(card);
      });
    });

    describe("Disabled State", () => {
      it("applies disabled styles when isDisabled is true", () => {
        const card = TestHelpers.renderClickableCard(testContainer, {
          isDisabled: true,
        });

        expect((card as HTMLButtonElement).disabled).toBe(true);
        TestHelpers.expectClassesToExist(card, CLICKABLE_CARD_DISABLED_CLASSES);
      });

      it("does not respond to clicks when disabled", async () => {
        const handleClick = vi.fn();
        const disabledCard = TestHelpers.renderClickableCard(testContainer, {
          isDisabled: true,
          onClick: handleClick,
        });

        await EventHelpers.click(disabledCard);

        expect(handleClick).not.toHaveBeenCalled();
      });
    });
  });

  describe("CardHeader", () => {
    it("renders with proper layout styles", () => {
      testContainer.render(
        <CardHeader>
          <span>Header Content</span>
        </CardHeader>
      );

      const header = testContainer.querySelector("div");

      expect(header.className).toContain("flex");
      expect(header.className).toContain("flex-row");
      expect(header.className).toContain("flex-wrap");
      expect(header.className).toContain("gap-2");
      expect(header.className).toContain("justify-between");
      expect(header.className).toContain("px-6");
      expect(header.className).toContain("py-2");
      expect(header.className).toContain("items-center");
    });

    it("supports multiple children", () => {
      testContainer.render(
        <CardHeader>
          <span data-testid="title">Title</span>
          <span data-testid="action">Action</span>
        </CardHeader>
      );

      const title = testContainer.querySelector('[data-testid="title"]');
      const action = testContainer.querySelector('[data-testid="action"]');

      expect(title).toBeTruthy();
      expect(action).toBeTruthy();
      expect(title.textContent).toBe("Title");
      expect(action.textContent).toBe("Action");
    });
  });

  describe("CardTitle", () => {
    it("renders with proper typography styles", () => {
      testContainer.render(<CardTitle>Card Title</CardTitle>);

      const title = testContainer.querySelector("div");

      expect(title.className).toContain("character-4-bold-pro");
      expect(title.className).toContain("flex");
      expect(title.className).toContain("flex-wrap");
      expect(title.className).toContain("items-center");
      expect(title.className).toContain("gap-2");
      expect(title.textContent).toBe("Card Title");
    });

    it("supports icon integration", () => {
      testContainer.render(
        <CardTitle>
          <span data-testid="icon">📄</span>
          <span data-testid="text">Document Title</span>
        </CardTitle>
      );

      const icon = testContainer.querySelector('[data-testid="icon"]');
      const text = testContainer.querySelector('[data-testid="text"]');

      expect(icon).toBeTruthy();
      expect(text).toBeTruthy();
      expect(icon.textContent).toBe("📄");
      expect(text.textContent).toBe("Document Title");
    });
  });

  describe("CardDescription", () => {
    it("renders description content", () => {
      testContainer.render(
        <CardDescription>This is a card description</CardDescription>
      );

      const description = testContainer.querySelector("div");

      expect(description).toBeTruthy();
      expect(description.textContent).toBe("This is a card description");
    });

    it("supports rich content", () => {
      testContainer.render(
        <CardDescription>
          <p data-testid="paragraph">Rich description</p>
          <small data-testid="small">Additional info</small>
        </CardDescription>
      );

      const paragraph = testContainer.querySelector(
        '[data-testid="paragraph"]'
      );
      const small = testContainer.querySelector('[data-testid="small"]');

      expect(paragraph).toBeTruthy();
      expect(small).toBeTruthy();
      expect(paragraph.textContent).toBe("Rich description");
      expect(small.textContent).toBe("Additional info");
    });
  });

  describe("CardControl", () => {
    it("renders control elements", () => {
      testContainer.render(
        <CardControl>
          <button data-testid="control-button">Control Action</button>
        </CardControl>
      );

      const control = testContainer.querySelector("div");
      const button = testContainer.querySelector(
        '[data-testid="control-button"]'
      );

      expect(control).toBeTruthy();
      expect(control.className).toContain("flex");
      expect(control.className).toContain("items-center");
      expect(control.className).toContain("gap-2");
      expect(control.className).toContain("ml-auto");
      expect(button).toBeTruthy();
      expect(button.textContent).toBe("Control Action");
    });

    it("supports multiple control elements", () => {
      testContainer.render(
        <CardControl>
          <button data-testid="primary">Primary</button>
          <button data-testid="secondary">Secondary</button>
        </CardControl>
      );

      const primary = testContainer.querySelector('[data-testid="primary"]');
      const secondary = testContainer.querySelector(
        '[data-testid="secondary"]'
      );

      expect(primary).toBeTruthy();
      expect(secondary).toBeTruthy();
    });
  });

  describe("CardContent", () => {
    describe("Spacing Behavior", () => {
      CARD_CONTENT_SPACING_TEST_CASES.forEach(
        ({ isSpace, expectedClasses }) => {
          it(`${isSpace ? "applies" : "removes"} spacing when isSpace is ${isSpace}`, () => {
            const content = TestHelpers.renderCardContent(testContainer, {
              isSpace,
            });

            if (expectedClasses.length > 0) {
              TestHelpers.expectClassesToExist(content, expectedClasses);
            } else {
              expect(content.className).not.toContain("px-6");
              expect(content.className).not.toContain("py-2");
            }
          });
        }
      );
    });

    it("supports complex content structure", () => {
      testContainer.render(
        <CardContent>
          <div data-testid="section1">Section 1</div>
          <div data-testid="section2">Section 2</div>
          <ul data-testid="list">
            <li>Item 1</li>
            <li>Item 2</li>
          </ul>
        </CardContent>
      );

      const section1 = testContainer.querySelector('[data-testid="section1"]');
      const section2 = testContainer.querySelector('[data-testid="section2"]');
      const list = testContainer.querySelector('[data-testid="list"]');

      expect(section1).toBeTruthy();
      expect(section2).toBeTruthy();
      expect(list).toBeTruthy();
    });
  });

  describe("CardFooter", () => {
    it("renders with proper footer layout", () => {
      testContainer.render(
        <CardFooter>
          <button>Footer Action</button>
        </CardFooter>
      );

      const footer = testContainer.querySelector("div");

      expect(footer.className).toContain("flex");
      expect(footer.className).toContain("items-center");
      expect(footer.className).toContain("justify-end");
      expect(footer.className).toContain("px-6");
      expect(footer.className).toContain("py-2");
    });

    it("supports multiple footer actions", () => {
      testContainer.render(
        <CardFooter>
          <button data-testid="cancel">Cancel</button>
          <button data-testid="submit">Submit</button>
        </CardFooter>
      );

      const cancel = testContainer.querySelector('[data-testid="cancel"]');
      const submit = testContainer.querySelector('[data-testid="submit"]');

      expect(cancel).toBeTruthy();
      expect(submit).toBeTruthy();
      expect(cancel.textContent).toBe("Cancel");
      expect(submit.textContent).toBe("Submit");
    });
  });

  describe("Card Composition", () => {
    it("renders a complete card with all components", () => {
      testContainer.render(
        <Card>
          <CardHeader>
            <CardTitle>Complete Card</CardTitle>
            <CardControl>
              <button data-testid="header-action">⋯</button>
            </CardControl>
          </CardHeader>
          <CardContent>
            <CardDescription>
              This is a complete card example with all components.
            </CardDescription>
          </CardContent>
          <CardFooter>
            <button data-testid="footer-cancel">Cancel</button>
            <button data-testid="footer-save">Save</button>
          </CardFooter>
        </Card>
      );

      const title = testContainer.querySelector(
        "div[class*='character-4-bold-pro']"
      );
      const headerAction = testContainer.querySelector(
        '[data-testid="header-action"]'
      );
      const description = testContainer.querySelector("div");
      const cancelButton = testContainer.querySelector(
        '[data-testid="footer-cancel"]'
      );
      const saveButton = testContainer.querySelector(
        '[data-testid="footer-save"]'
      );

      expect(title).toBeTruthy();
      expect(headerAction).toBeTruthy();
      expect(cancelButton).toBeTruthy();
      expect(saveButton).toBeTruthy();
    });

    it("works as a clickable card with content", () => {
      const handleClick = vi.fn();
      testContainer.render(
        <ClickableCard onClick={handleClick}>
          <CardHeader>
            <CardTitle>Clickable Card</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>Click anywhere to interact</CardDescription>
          </CardContent>
        </ClickableCard>
      );

      const card = testContainer.querySelector("button");

      expect(card).toBeTruthy();
      expect((card as HTMLButtonElement).type).toBe("button");
      expect(card.querySelectorAll("div")).toHaveLength(0);
    });
  });

  describe("Inside ClickableCard", () => {
    /**
     * ClickableCard 内で span（phrasing content）として描画されるサブコンポーネント
     * en: Subcomponents rendered as span (phrasing content) inside ClickableCard
     */
    const SUBCOMPONENT_CASES = [
      { name: "CardHeader", Component: CardHeader, displayClass: "flex" },
      { name: "CardTitle", Component: CardTitle, displayClass: "flex" },
      {
        name: "CardDescription",
        Component: CardDescription,
        displayClass: "block",
      },
      { name: "CardControl", Component: CardControl, displayClass: "flex" },
      { name: "CardContent", Component: CardContent, displayClass: "block" },
      { name: "CardFooter", Component: CardFooter, displayClass: "flex" },
    ] as const;

    it.each(SUBCOMPONENT_CASES)(
      "renders $name as a span with $displayClass display inside ClickableCard",
      ({ Component, displayClass }) => {
        testContainer.render(
          <ClickableCard>
            <Component data-testid="sub">Content</Component>
          </ClickableCard>
        );

        const sub = testContainer.querySelector('[data-testid="sub"]');

        expect(sub.tagName).toBe("SPAN");
        expect(sub.classList.contains(displayClass)).toBe(true);
      }
    );

    it.each(SUBCOMPONENT_CASES)(
      "renders $name as a div outside ClickableCard",
      ({ Component }) => {
        testContainer.render(
          <Card>
            <Component data-testid="sub">Content</Component>
          </Card>
        );

        const sub = testContainer.querySelector('[data-testid="sub"]');

        expect(sub.tagName).toBe("DIV");
        expect(sub.classList.contains("block")).toBe(false);
      }
    );

    it("keeps base classes of CardHeader and CardTitle when rendered as span", () => {
      testContainer.render(
        <ClickableCard>
          <CardHeader data-testid="header">
            <CardTitle data-testid="title">タイトル</CardTitle>
          </CardHeader>
        </ClickableCard>
      );

      const header = testContainer.querySelector('[data-testid="header"]');
      const title = testContainer.querySelector('[data-testid="title"]');

      TestHelpers.expectClassesToExist(header, [
        "flex",
        "flex-row",
        "gap-2",
        "justify-between",
        "px-6",
        "py-2",
        "items-center",
      ]);
      TestHelpers.expectClassesToExist(title, [
        "character-4-bold-pro",
        "flex",
        "items-center",
        "gap-2",
      ]);
    });

    it("forwards ref to the rendered span", () => {
      const ref = React.createRef<HTMLDivElement>();
      testContainer.render(
        <ClickableCard>
          <CardTitle ref={ref}>タイトル</CardTitle>
        </ClickableCard>
      );

      expect(ref.current?.tagName).toBe("SPAN");
    });

    it("respects an explicit as prop inside and outside ClickableCard", () => {
      testContainer.render(
        <>
          <ClickableCard>
            <CardTitle as="div" data-testid="inside-div">
              Inside
            </CardTitle>
          </ClickableCard>
          <Card>
            <CardTitle as="span" data-testid="outside-span">
              Outside
            </CardTitle>
          </Card>
        </>
      );

      const insideDiv = testContainer.querySelector(
        '[data-testid="inside-div"]'
      );
      const outsideSpan = testContainer.querySelector(
        '[data-testid="outside-span"]'
      );

      expect(insideDiv.tagName).toBe("DIV");
      expect(outsideSpan.tagName).toBe("SPAN");
    });

    it("applies span through Fragments, HTML elements and mapped arrays", () => {
      const items = ["a", "b"];
      const consoleError = vi
        .spyOn(console, "error")
        .mockImplementation(() => {});
      testContainer.render(
        <ClickableCard>
          <>
            <CardTitle data-testid="in-fragment">Fragment</CardTitle>
          </>
          <span>
            <CardDescription data-testid="in-span">Span</CardDescription>
          </span>
          {items.map(item => (
            <CardContent key={item} data-testid={`item-${item}`}>
              {item}
            </CardContent>
          ))}
        </ClickableCard>
      );

      ["in-fragment", "in-span", "item-a", "item-b"].forEach(id => {
        expect(
          testContainer.querySelector(`[data-testid="${id}"]`).tagName
        ).toBe("SPAN");
      });
      expect(consoleError).not.toHaveBeenCalled();
      consoleError.mockRestore();
    });

    it("applies span to non-array iterable children such as Set and generators", () => {
      function* generateTitles() {
        yield (
          <CardTitle key="gen" data-testid="in-generator">
            Generator
          </CardTitle>
        );
      }
      testContainer.render(
        <ClickableCard>
          {
            new Set([
              <CardTitle key="set" data-testid="in-set">
                Set
              </CardTitle>,
            ])
          }
          {generateTitles()}
        </ClickableCard>
      );

      expect(
        testContainer.querySelector('[data-testid="in-set"]').tagName
      ).toBe("SPAN");
      expect(
        testContainer.querySelector('[data-testid="in-generator"]').tagName
      ).toBe("SPAN");
    });

    it("leaves Promise children untouched (async Card parts need an explicit as)", () => {
      const promise = Promise.resolve(<CardTitle>Async</CardTitle>);

      const button = ClickableCard({ children: promise });

      expect(button.props.children).toBe(promise);
    });

    it("does not descend into custom components", () => {
      const Wrapper = ({ children }: { children: React.ReactNode }) => (
        <>{children}</>
      );
      const RenderProp = ({
        children,
      }: {
        children: (label: string) => React.ReactNode;
      }) => <>{children("render prop")}</>;
      testContainer.render(
        <ClickableCard>
          <Wrapper>
            <CardTitle data-testid="wrapped">Wrapped</CardTitle>
            <CardTitle as="span" data-testid="wrapped-explicit">
              Explicit
            </CardTitle>
          </Wrapper>
          <RenderProp>
            {label => <span data-testid="render-prop">{label}</span>}
          </RenderProp>
        </ClickableCard>
      );

      expect(
        testContainer.querySelector('[data-testid="wrapped"]').tagName
      ).toBe("DIV");
      expect(
        testContainer.querySelector('[data-testid="wrapped-explicit"]').tagName
      ).toBe("SPAN");
      expect(
        testContainer.querySelector('[data-testid="render-prop"]').textContent
      ).toBe("render prop");
    });

    it("uses no hooks so it stays Server Component compatible", () => {
      expect(() => CardTitle({ children: "Title" })).not.toThrow();
      const button = ClickableCard({
        children: <CardTitle>Title</CardTitle>,
      });
      const child = button.props.children as React.ReactElement<{
        as?: string;
      }>;
      expect(child.props.as).toBe("span");
    });

    it("renders span only within the ClickableCard subtree", () => {
      testContainer.render(
        <>
          <ClickableCard>
            <CardTitle data-testid="inside">Inside</CardTitle>
          </ClickableCard>
          <Card>
            <CardTitle data-testid="outside">Outside</CardTitle>
          </Card>
        </>
      );

      const inside = testContainer.querySelector('[data-testid="inside"]');
      const outside = testContainer.querySelector('[data-testid="outside"]');

      expect(inside.tagName).toBe("SPAN");
      expect(outside.tagName).toBe("DIV");
    });
  });

  describe("Accessibility", () => {
    it("provides proper semantic structure", () => {
      testContainer.render(
        <Card role="article">
          <CardHeader>
            <CardTitle>Accessible Card</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>Accessible content</CardDescription>
          </CardContent>
        </Card>
      );

      const card = testContainer.querySelector("div");

      expect(card.getAttribute("role")).toBe("article");
    });

    it("supports ARIA attributes for clickable cards", () => {
      testContainer.render(
        <ClickableCard
          aria-label="Product card"
          aria-describedby="product-desc"
        >
          <CardTitle>Product Name</CardTitle>
          <CardDescription id="product-desc">
            Product description
          </CardDescription>
        </ClickableCard>
      );

      const card = testContainer.querySelector("button");

      expect(card.getAttribute("aria-label")).toBe("Product card");
      expect(card.getAttribute("aria-describedby")).toBe("product-desc");
    });

    it("maintains keyboard navigation for clickable cards", async () => {
      const handleKeyDown = vi.fn();
      testContainer.render(
        <ClickableCard onKeyDown={handleKeyDown}>
          Keyboard Accessible Card
        </ClickableCard>
      );

      const card = testContainer.querySelector("button");
      EventHelpers.focus(card as HTMLElement);
      await EventHelpers.keyDown(card, "Enter");

      expect(document.activeElement).toBe(card);
      expect(handleKeyDown).toHaveBeenCalledTimes(1);
    });
  });

  describe("Integration Tests", () => {
    it("works well in grid layouts", () => {
      testContainer.render(
        <div className="grid grid-cols-2 gap-4">
          <Card data-testid="card1">
            <CardContent>Card 1</CardContent>
          </Card>
          <Card data-testid="card2">
            <CardContent>Card 2</CardContent>
          </Card>
        </div>
      );

      const card1 = testContainer.querySelector('[data-testid="card1"]');
      const card2 = testContainer.querySelector('[data-testid="card2"]');

      expect(card1).toBeTruthy();
      expect(card2).toBeTruthy();
    });

    // 時間ベースのアサーションは CI 負荷で flaky のため skip
    it.skip("maintains performance with multiple cards", () => {
      const manyCards = Array.from({ length: 10 }, (_, i) => (
        <Card key={i}>
          <CardHeader>
            <CardTitle>Card {i + 1}</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>Content for card {i + 1}</CardDescription>
          </CardContent>
        </Card>
      ));

      const startTime = performance.now();
      testContainer.render(<div>{manyCards}</div>);
      const endTime = performance.now();

      const renderTime = endTime - startTime;
      expect(renderTime).toBeLessThan(40);

      const container = testContainer.querySelector("div");
      expect(container).toBeTruthy();
      expect(container.children.length).toBe(10);
    });

    it("integrates well with form elements", async () => {
      const handleSubmit = vi.fn(e => e.preventDefault());
      testContainer.render(
        <form onSubmit={handleSubmit}>
          <Card>
            <CardHeader>
              <CardTitle>Form Card</CardTitle>
            </CardHeader>
            <CardContent>
              <input data-testid="form-input" type="text" />
            </CardContent>
            <CardFooter>
              <button data-testid="submit-btn" type="submit">
                Submit
              </button>
            </CardFooter>
          </Card>
        </form>
      );

      const input = testContainer.querySelector('[data-testid="form-input"]');
      const submitBtn = testContainer.querySelector(
        '[data-testid="submit-btn"]'
      );

      EventHelpers.change(input as HTMLInputElement, "test value");
      await EventHelpers.click(submitBtn);

      expect(handleSubmit).toHaveBeenCalledTimes(1);
      expect((input as HTMLInputElement).value).toBe("test value");
    });
  });
});
