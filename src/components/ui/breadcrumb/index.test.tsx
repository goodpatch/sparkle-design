/**
 * @jest-environment jsdom
 */

import React from "react";
import { describe, it, beforeEach, afterEach, expect } from "vitest";
import { TestContainer } from "@/test/helpers";
import "@testing-library/jest-dom";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from "./index";

/**
 * テストデータ定数
 * en: Test data constants
 */
const BREADCRUMB_TEST_DATA = {
  pages: [
    { label: "Home", href: "/", isCurrent: false },
    { label: "Components", href: "/components", isCurrent: false },
    { label: "Breadcrumb", href: "/breadcrumb", isCurrent: true },
  ],
  separators: ["/", ">", "→", "•"],
} as const;

type BreadcrumbPageData = {
  label: string;
  href: string;
  isCurrent?: boolean;
};

/**
 * テストヘルパー関数
 * en: Test helper functions
 */
const TestHelpers = {
  /**
   * 基本的なBreadcrumbを作成
   * en: Create basic breadcrumb
   */
  createBasicBreadcrumb(
    items: readonly BreadcrumbPageData[] = BREADCRUMB_TEST_DATA.pages
  ) {
    return (
      <Breadcrumb>
        <BreadcrumbList>
          {items.map((item, index) => (
            <React.Fragment key={item.label}>
              <BreadcrumbItem>
                {item.isCurrent ? (
                  <BreadcrumbPage>{item.label}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink href={item.href}>{item.label}</BreadcrumbLink>
                )}
              </BreadcrumbItem>
              {index < items.length - 1 && <BreadcrumbSeparator />}
            </React.Fragment>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
    );
  },

  /**
   * カスタム区切り文字付きBreadcrumbを作成
   * en: Create breadcrumb with custom separator
   */
  createBreadcrumbWithSeparator(separator: string) {
    return (
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator>{separator}</BreadcrumbSeparator>
          <BreadcrumbItem>
            <BreadcrumbPage>Current</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    );
  },

  /**
   * リンク要素の検証
   * en: Validate link elements
   */
  validateLinks(
    container: Element,
    expectedLinks: Array<{ href: string; text: string }>
  ) {
    const links = container.querySelectorAll("a");
    expect(links).toHaveLength(expectedLinks.length);

    expectedLinks.forEach((expected, index) => {
      expect(links[index]).toHaveAttribute("href", expected.href);
      expect(links[index]).toHaveTextContent(expected.text);
    });
  },

  /**
   * アクセシビリティ属性の検証
   * en: Validate accessibility attributes
   */
  validateAccessibility(container: Element) {
    const nav = container.querySelector("nav");
    const currentPage = container.querySelector("[aria-current='page']");

    expect(nav).toHaveAttribute("aria-label");
    if (currentPage) {
      // 現在地は aria-current で示し、ロールの無い span に aria-disabled は付けない（ARIA 1.2）
      expect(currentPage).not.toHaveAttribute("aria-disabled");
    }
  },
};

let testContainer: TestContainer;

describe("Breadcrumb", () => {
  beforeEach(() => {
    testContainer = new TestContainer();
    testContainer.setup();
  });

  afterEach(() => {
    testContainer.cleanup();
  });

  describe("Basic Rendering", () => {
    it("renders complete breadcrumb navigation correctly", () => {
      testContainer.render(TestHelpers.createBasicBreadcrumb());
      const container = testContainer.getContainer();

      expect(container.textContent).toContain("Home");
      expect(container.textContent).toContain("Components");
      expect(container.textContent).toContain("Breadcrumb");
      expect(container.textContent).toContain("/");
    });

    it("renders individual components correctly", () => {
      testContainer.render(
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/test">Test Link</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Current Page</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      );

      const nav = testContainer.querySelector("nav");
      const list = testContainer.querySelector("ol");
      const container = testContainer.getContainer();
      const items = container.querySelectorAll("li");

      expect(nav).toBeDefined();
      expect(list).toBeDefined();
      expect(items).toHaveLength(2);
    });
  });

  describe("Typography", () => {
    it("uses the 14px text style for links, the current page and separators", () => {
      testContainer.render(
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Current</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      );

      const link = testContainer.querySelector("a");
      const page = testContainer.querySelector("[aria-current='page']");
      const separator = testContainer.querySelector(
        "[data-slot='breadcrumb-separator']"
      );

      [link, page, separator].forEach(element => {
        expect(element).toHaveClass("character-2-regular-pro");
        expect(element).not.toHaveClass("character-3-regular-pro");
      });
    });
  });

  describe("Link Functionality", () => {
    const linkTestCases = [
      { href: "/", text: "Home" },
      { href: "/components", text: "Components" },
    ] as const;

    it.each(linkTestCases)(
      "renders link with correct href and text: $text -> $href",
      ({ href, text }) => {
        const pages = [{ label: text, href, isCurrent: false }];
        testContainer.render(TestHelpers.createBasicBreadcrumb(pages));

        TestHelpers.validateLinks(testContainer.getContainer(), [
          { href, text },
        ]);
      }
    );

    it("does not render current page as link", () => {
      const pages = [{ label: "Current", href: "/current", isCurrent: true }];
      testContainer.render(TestHelpers.createBasicBreadcrumb(pages));

      const container = testContainer.getContainer();
      const links = container.querySelectorAll("a");
      const currentPageSpan = testContainer.querySelector(
        "span[aria-current='page']"
      );

      expect(links).toHaveLength(0);
      expect(currentPageSpan).toBeDefined();
      expect(currentPageSpan?.textContent).toBe("Current");
    });
  });

  describe("Separator Functionality", () => {
    it("renders default separator", () => {
      testContainer.render(TestHelpers.createBasicBreadcrumb());

      expect(testContainer.getContainer().textContent).toContain("/");
    });

    it.each(BREADCRUMB_TEST_DATA.separators)(
      "renders custom separator: %s",
      separator => {
        testContainer.render(
          TestHelpers.createBreadcrumbWithSeparator(separator)
        );

        expect(testContainer.getContainer().textContent).toContain(separator);
      }
    );

    it("hides separators from screen readers", () => {
      testContainer.render(TestHelpers.createBasicBreadcrumb());

      const container = testContainer.getContainer();
      const separators = container.querySelectorAll("span[aria-hidden='true']");
      expect(separators.length).toBeGreaterThan(0);
    });
  });

  describe("Accessibility", () => {
    it("provides proper navigation labeling", () => {
      testContainer.render(TestHelpers.createBasicBreadcrumb());

      TestHelpers.validateAccessibility(testContainer.getContainer());
    });

    it("marks current page with aria-current", () => {
      testContainer.render(TestHelpers.createBasicBreadcrumb());

      const currentPage = testContainer.querySelector(
        "span[aria-current='page']"
      );
      expect(currentPage).toBeDefined();
      expect(currentPage?.hasAttribute("aria-disabled")).toBe(false);
    });

    it("provides semantic HTML structure", () => {
      testContainer.render(TestHelpers.createBasicBreadcrumb());

      const nav = testContainer.querySelector("nav");
      const list = testContainer.querySelector("ol");

      expect(nav).toBeDefined();
      expect(list).toBeDefined();
      expect(nav?.getAttribute("aria-label")).toBeTruthy();
    });
  });

  describe("Edge Cases", () => {
    it("handles empty breadcrumb list", () => {
      expect(() => {
        testContainer.render(
          <Breadcrumb>
            <BreadcrumbList />
          </Breadcrumb>
        );
      }).not.toThrow();

      const nav = testContainer.querySelector("nav");
      const list = testContainer.querySelector("ol");
      expect(nav).toBeDefined();
      expect(list).toBeDefined();
    });

    it("handles single item breadcrumb", () => {
      const singlePage = [{ label: "Home", href: "/", isCurrent: true }];
      testContainer.render(TestHelpers.createBasicBreadcrumb(singlePage));

      const container = testContainer.getContainer();
      expect(container.textContent).toContain("Home");

      const currentPage = testContainer.querySelector(
        "span[aria-current='page']"
      );
      expect(currentPage).toBeDefined();
    });

    it("handles custom className", () => {
      testContainer.render(
        <Breadcrumb className="custom-breadcrumb">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbPage>Test</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      );

      const nav = testContainer.querySelector("nav");
      expect(nav?.className).toContain("custom-breadcrumb");
    });

    it("forwards additional props correctly", () => {
      testContainer.render(
        <Breadcrumb data-testid="breadcrumb-nav" id="main-breadcrumb">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbPage>Test</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      );

      const nav = testContainer.querySelector("nav");
      expect(nav?.getAttribute("data-testid")).toBe("breadcrumb-nav");
      expect(nav?.getAttribute("id")).toBe("main-breadcrumb");
    });
  });
});
