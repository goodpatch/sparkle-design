/**
 * @jest-environment jsdom
 */

import React from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  TestContainer,
  EventHelpers,
  StyleHelpers,
} from "../../../test/helpers";
import { Link } from "./index";

let testContainer: TestContainer;

beforeEach(() => {
  testContainer = new TestContainer();
  testContainer.setup();
});

afterEach(() => {
  testContainer.cleanup();
});

describe("Link", () => {
  describe("Basic Rendering", () => {
    it("renders a basic link", () => {
      testContainer.render(<Link href="/test">テストリンク</Link>);

      const link = testContainer.querySelector("a");

      expect(link).toBeDefined();
      expect(link.tagName).toBe("A");
      expect(link.getAttribute("href")).toBe("/test");
    });

    it("renders children text correctly", () => {
      testContainer.render(<Link href="/page">ページへ移動</Link>);

      const span = testContainer.querySelector("span");

      expect(span.textContent).toBe("ページへ移動");
    });

    it("applies default styles correctly", () => {
      testContainer.render(<Link href="/default">デフォルト</Link>);

      const link = testContainer.querySelector("a");
      const span = testContainer.querySelector("span");

      expect(link.className).toContain("inline");
      expect(link.className).toContain("group");
      expect(link.className).toContain("character-2-regular-pro");
      expect(span.className).toContain("text-text-primary-enabled");
      expect(span.className).toContain("group-hover:text-text-primary-hover");
    });
  });

  describe("Underline Styling", () => {
    it("applies underline styling by default", () => {
      testContainer.render(<Link href="/test">テスト</Link>);

      const span = testContainer.querySelector("span");

      expect(span.className).toContain("underline");
      expect(span.className).toContain("decoration-current");
      expect(span.className).toContain("underline-offset-2");
    });

    it("maintains underline styling consistently", () => {
      testContainer.render(
        <Link href="https://example.com">新しいサイトへのリンク</Link>
      );

      const span = testContainer.querySelector("span");

      expect(span.className).toContain("underline");
      expect(span.className).toContain("decoration-current");
      expect(span.className).toContain("underline-offset-2");
    });
  });

  describe("Open In New Window/Tab Feature", () => {
    it("does not show open in new icon by default", () => {
      testContainer.render(<Link href="/internal">同じタブで開く</Link>);

      const link = testContainer.querySelector("a");
      const icon = link.querySelector("span[aria-hidden='true']");

      expect(icon).toBeNull();
    });

    it("shows open in new icon when isOpenInNew is true", () => {
      testContainer.render(
        <Link href="https://example.com" isOpenInNew={true}>
          新しいタブで開く
        </Link>
      );

      const link = testContainer.querySelector("a");
      const icon = link.querySelector("span[aria-hidden='true']");

      expect(icon).toBeDefined();
      expect(icon!.textContent).toBe("open_in_new");
      expect(icon!.className).toContain("ml-1");
      expect(icon!.className).toContain("align-middle");
      expect(icon!.className).toContain("inline-block");
      expect(icon!.className).toContain("text-object-primary-enabled");
      expect(icon!.className).toContain(
        "group-hover:text-object-primary-hover"
      );
    });

    it("does not show open in new icon when isOpenInNew is false", () => {
      testContainer.render(
        <Link href="/page" isOpenInNew={false}>
          同じタブで開く
        </Link>
      );

      const link = testContainer.querySelector("a");
      const icon = link.querySelector("span[aria-hidden='true']");

      expect(icon).toBeNull();
    });
  });

  describe("Character Size Handling", () => {
    it("applies default character size when no character class is provided", () => {
      testContainer.render(<Link href="/test">テスト</Link>);

      const link = testContainer.querySelector("a");

      expect(link.className).toContain("character-2-regular-pro");
    });

    it("does not override existing character class", () => {
      testContainer.render(
        <Link href="/test" className="character-5-bold-pro">
          大きなテキスト
        </Link>
      );

      const link = testContainer.querySelector("a");

      expect(link.className).toContain("character-5-bold-pro");
      expect(link.className).not.toContain("character-2-regular-pro");
    });

    it("sets correct icon size based on character class", () => {
      testContainer.render(
        <Link
          href="https://example.com"
          className="character-4-bold-pro"
          isOpenInNew={true}
        >
          大きなリンク
        </Link>
      );

      const link = testContainer.querySelector("a");
      const icon = link.querySelector("span[aria-hidden='true']");

      expect(icon).toBeDefined();
      expect(icon!.className).toContain("icon-4");
    });

    it("uses default icon size when no character class is present", () => {
      testContainer.render(
        <Link href="https://example.com" isOpenInNew={true}>
          新しいタブで開く
        </Link>
      );

      const link = testContainer.querySelector("a");
      const icon = link.querySelector("span[aria-hidden='true']");

      expect(icon).toBeDefined();
      expect(icon!.className).toContain("icon-2");
    });
  });

  describe("Event Handling", () => {
    it("handles click events properly", () => {
      const handleClick = vi.fn();
      testContainer.render(
        <Link href="/test" onClick={handleClick}>
          クリック可能
        </Link>
      );

      const link = testContainer.querySelector("a");
      EventHelpers.click(link);

      expect(handleClick).toHaveBeenCalledOnce();
    });

    it("provides click event details", () => {
      const handleClick = vi.fn();
      testContainer.render(
        <Link href="/test" onClick={handleClick}>
          テストリンク
        </Link>
      );

      const link = testContainer.querySelector("a");
      EventHelpers.click(link);

      expect(handleClick).toHaveBeenCalledWith(expect.any(Object));
      expect(handleClick.mock.calls[0][0].type).toBe("click");
    });

    it("supports keyboard interaction", () => {
      const handleKeyDown = vi.fn();
      testContainer.render(
        <Link href="/test" onKeyDown={handleKeyDown}>
          キーボード対応
        </Link>
      );

      const link = testContainer.querySelector("a");
      EventHelpers.keyDown(link, "Enter");

      expect(handleKeyDown).toHaveBeenCalledOnce();
    });
  });

  describe("Custom Properties", () => {
    it("forwards DOM attributes", () => {
      const testId = "custom-link-id";
      testContainer.render(
        <Link
          href="/test"
          data-testid={testId}
          title="リンクの説明"
          target="_blank"
        >
          カスタムLink
        </Link>
      );

      const link = testContainer.querySelector("a");

      expect(link.getAttribute("data-testid")).toBe(testId);
      expect(link.getAttribute("title")).toBe("リンクの説明");
      expect(link.getAttribute("target")).toBe("_blank");
      expect(link.getAttribute("href")).toBe("/test");
    });

    it("supports custom className", () => {
      const customClass = "my-custom-link-class";
      testContainer.render(
        <Link href="/test" className={customClass}>
          カスタムスタイル
        </Link>
      );

      const link = testContainer.querySelector("a");

      expect(link.className).toContain(customClass);
      expect(link.className).toContain("inline");
      expect(link.className).toContain("group");
    });

    it("supports custom id and data attributes", () => {
      const customId = "link-123";
      testContainer.render(
        <Link href="/test" id={customId} data-value="test-link">
          ID付きLink
        </Link>
      );

      const link = testContainer.querySelector("a");

      expect(link.getAttribute("id")).toBe(customId);
      expect(link.getAttribute("data-value")).toBe("test-link");
    });
  });

  describe("Ref Forwarding", () => {
    it("forwards ref correctly", () => {
      const ref = React.createRef<HTMLAnchorElement>();
      testContainer.render(
        <Link href="/test" ref={ref}>
          Ref付きLink
        </Link>
      );

      const link = testContainer.querySelector("a");

      expect(ref.current).toBe(link);
    });

    it("allows ref access to element properties", () => {
      const ref = React.createRef<HTMLAnchorElement>();
      testContainer.render(
        <Link href="/test" ref={ref} data-testid="ref-test">
          Refテスト
        </Link>
      );

      const refElement = ref.current;
      const queryElement = testContainer.querySelector(
        "[data-testid='ref-test']"
      );

      expect(refElement).toBe(queryElement);
      expect(refElement!.tagName).toBe("A");
      expect(refElement!.href).toContain("/test");
    });
  });

  describe("Complex Children", () => {
    it("handles text children", () => {
      testContainer.render(<Link href="/text">シンプルテキスト</Link>);

      const span = testContainer.querySelector("span");

      expect(span.textContent).toBe("シンプルテキスト");
    });

    it("handles complex JSX children", () => {
      testContainer.render(
        <Link href="/complex">
          <strong>重要な</strong>
          <em>リンク</em>
        </Link>
      );

      const span = testContainer.querySelector("span");
      const strong = span.querySelector("strong");
      const em = span.querySelector("em");

      expect(strong).toBeDefined();
      expect(em).toBeDefined();
      expect(strong!.textContent).toBe("重要な");
      expect(em!.textContent).toBe("リンク");
    });

    it("handles mixed content children", () => {
      testContainer.render(
        <Link href="/mixed">
          前のテキスト <span data-testid="inner-span">中間</span> 後のテキスト
        </Link>
      );

      const innerSpan = testContainer.queryByTestId("inner-span");

      expect(innerSpan).toBeDefined();
      expect(innerSpan.textContent).toBe("中間");
    });
  });

  describe("Accessibility", () => {
    it("maintains accessibility for screen readers", () => {
      testContainer.render(
        <Link href="/accessible" aria-label="詳細ページへ移動" role="link">
          詳細
        </Link>
      );

      const link = testContainer.querySelector("a");

      expect(link.getAttribute("aria-label")).toBe("詳細ページへ移動");
      expect(link.getAttribute("role")).toBe("link");
    });

    it("handles new tab/window links accessibility", () => {
      testContainer.render(
        <Link
          href="https://example.com"
          isOpenInNew={true}
          aria-label="新しいタブでサイトを開く"
          target="_blank"
          rel="noopener noreferrer"
        >
          新しいタブで開く
        </Link>
      );

      const link = testContainer.querySelector("a");

      expect(link.getAttribute("aria-label")).toBe("新しいタブでサイトを開く");
      expect(link.getAttribute("target")).toBe("_blank");
      expect(link.getAttribute("rel")).toBe("noopener noreferrer");
    });
  });

  describe("Edge Cases", () => {
    it("handles empty href", () => {
      expect(() => {
        testContainer.render(<Link href="">空のリンク</Link>);
      }).not.toThrow();

      const link = testContainer.querySelector("a");

      expect(link.getAttribute("href")).toBe("");
    });

    it("handles missing href", () => {
      expect(() => {
        testContainer.render(<Link>hrefなしリンク</Link>);
      }).not.toThrow();
    });

    it("handles very long text content", () => {
      const longText =
        "これは非常に長いリンクテキストで、実際のアプリケーションでは稀ですが、テストとして動作を確認します。" +
        "x".repeat(100);
      testContainer.render(<Link href="/long">{longText}</Link>);

      const span = testContainer.querySelector("span");

      expect(span.textContent).toBe(longText);
    });

    it("handles null children gracefully", () => {
      expect(() => {
        testContainer.render(<Link href="/null">{null}</Link>);
      }).not.toThrow();
    });
  });

  describe("Style Integration", () => {
    it("maintains consistency across different combinations", () => {
      const combinations = [{ isOpenInNew: false }, { isOpenInNew: true }];

      combinations.forEach(({ isOpenInNew }, index) => {
        testContainer.render(
          <Link
            href="/test"
            isOpenInNew={isOpenInNew}
            data-testid={`combo-${index}`}
          >
            組み合わせ{index}
          </Link>
        );

        const link = testContainer.queryByTestId(`combo-${index}`);
        expect(link.className).toContain("inline");
        expect(link.className).toContain("group");

        testContainer.cleanup();
        testContainer.setup();
      });
    });

    it("works with StyleHelpers", () => {
      testContainer.render(
        <Link href="/style" className="custom-style">
          スタイルテスト
        </Link>
      );

      const link = testContainer.querySelector("a");

      expect(StyleHelpers.hasClass(link, "inline")).toBe(true);
      expect(StyleHelpers.hasClass(link, "group")).toBe(true);
      expect(StyleHelpers.hasClass(link, "custom-style")).toBe(true);
      expect(StyleHelpers.hasClass(link, "nonexistent-class")).toBe(false);
    });
  });

  describe("Performance", () => {
    // 時間ベースのアサーションは CI 負荷で flaky のため skip
    it.skip("renders multiple links efficiently", () => {
      const manyLinks = Array.from({ length: 30 }, (_, i) => (
        <Link
          key={i}
          href={`/link-${i}`}
          isOpenInNew={i % 2 === 0}
          data-testid={`link-${i}`}
        >
          リンク{i + 1}
        </Link>
      ));

      const startTime = performance.now();
      testContainer.render(<div>{manyLinks}</div>);
      const endTime = performance.now();

      const renderTime = endTime - startTime;
      expect(renderTime).toBeLessThan(30);

      const firstLink = testContainer.queryByTestId("link-0");
      const lastLink = testContainer.queryByTestId("link-29");
      expect(firstLink).toBeDefined();
      expect(lastLink).toBeDefined();
    });
  });

  describe("asChild", () => {
    it("renders child element as root when asChild is true", () => {
      testContainer.render(
        <Link asChild>
          <span data-testid="custom-link">カスタムリンク</span>
        </Link>
      );

      const customLink = testContainer.queryByTestId("custom-link");
      expect(customLink).toBeDefined();
      expect(customLink?.tagName).toBe("SPAN");
      expect(customLink?.className).toContain("inline");
      expect(customLink?.className).toContain("group");
    });

    it("passes className to child element when asChild is true", () => {
      testContainer.render(
        <Link asChild className="character-2-regular-pro">
          <span data-testid="styled-link">テスト</span>
        </Link>
      );

      const styledLink = testContainer.queryByTestId("styled-link");
      expect(styledLink?.className).toContain("character-2-regular-pro");
    });

    it("renders isOpenInNew icon when asChild is true", () => {
      testContainer.render(
        <Link asChild isOpenInNew>
          <a href="https://example.com" data-testid="external-child">
            外部リンク
          </a>
        </Link>
      );

      const externalLink = testContainer.queryByTestId("external-child");
      expect(externalLink).toBeDefined();
      expect(externalLink?.innerHTML).toContain("open_in_new");
    });

    it("renders as normal <a> when asChild is false", () => {
      testContainer.render(
        <Link href="/test" data-testid="normal-link">
          通常リンク
        </Link>
      );

      const normalLink = testContainer.queryByTestId("normal-link");
      expect(normalLink).toBeDefined();
      expect(normalLink?.tagName).toBe("A");
    });
  });
});
