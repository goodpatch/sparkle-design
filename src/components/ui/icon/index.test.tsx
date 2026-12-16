/**
 * @jest-environment jsdom
 */
import React from "react";
import { beforeEach, afterEach, describe, it, expect } from "vitest";
import { TestContainer, StyleHelpers } from "@/test/helpers";
import { Icon } from ".";

let testContainer: TestContainer;

beforeEach(() => {
  testContainer = new TestContainer();
  testContainer.setup();
});

afterEach(() => {
  testContainer.cleanup();
});

describe("Icon", () => {
  describe("基本レンダリング / Basic Rendering", () => {
    it("span要素としてレンダリングされ、アイコン名を表示する", () => {
      testContainer.render(<Icon icon="favorite" />);

      const span = testContainer.querySelector("span[aria-hidden='true']");

      expect(span.tagName).toBe("SPAN");
      expect(span.textContent).toBe("favorite");
      expect(span.getAttribute("aria-hidden")).toBe("true");
      expect(StyleHelpers.hasClass(span, "select-none")).toBe(true);
    });
  });

  describe("サイズと塗りつぶし / Size and Fill", () => {
    it("デフォルトでは icon-3-fill-0 が付与される", () => {
      testContainer.render(<Icon icon="home" />);

      const span = testContainer.querySelector("span[aria-hidden='true']");

      expect(StyleHelpers.hasClass(span, "icon-3-fill-0")).toBe(true);
    });

    it("size指定で icon-<size>-fill-0 が付与される", () => {
      testContainer.render(<Icon icon="home" size={7} />);

      const span = testContainer.querySelector("span[aria-hidden='true']");

      expect(StyleHelpers.hasClass(span, "icon-7-fill-0")).toBe(true);
    });

    it("fill=true で icon-3-fill-1 が付与される", () => {
      testContainer.render(<Icon icon="home" fill />);

      const span = testContainer.querySelector("span[aria-hidden='true']");

      expect(StyleHelpers.hasClass(span, "icon-3-fill-1")).toBe(true);
    });

    it("size と fill の両方を指定できる", () => {
      testContainer.render(<Icon icon="home" size={9} fill />);

      const span = testContainer.querySelector("span[aria-hidden='true']");

      expect(StyleHelpers.hasClass(span, "icon-9-fill-1")).toBe(true);
    });
  });

  describe("クラスマージ / Class Merging", () => {
    it("追加のclassNameがマージされる", () => {
      testContainer.render(
        <Icon icon="favorite" className="text-red-500 custom-icon" />
      );

      const span = testContainer.querySelector("span[aria-hidden='true']");

      expect(StyleHelpers.hasClass(span, "text-red-500")).toBe(true);
      expect(StyleHelpers.hasClass(span, "custom-icon")).toBe(true);
      expect(StyleHelpers.hasClass(span, "select-none")).toBe(true);
    });

    it("classNameに icon-*-fill-* が含まれる場合は自動付与しない", () => {
      testContainer.render(
        <Icon icon="favorite" className="icon-11-fill-1 some-class" fill />
      );

      const span = testContainer.querySelector("span[aria-hidden='true']");

      expect(StyleHelpers.hasClass(span, "icon-11-fill-1")).toBe(true);
      expect(span.className.includes("icon-3-fill-1")).toBe(false);
      expect(span.className.includes("icon-7-fill-0")).toBe(false);
    });
  });

  describe("フォントウェイト / Font Weight", () => {
    it("font-normal が常に付与される（weight 400 統一）", () => {
      testContainer.render(<Icon icon="check" />);

      const span = testContainer.querySelector("span[aria-hidden='true']");

      expect(StyleHelpers.hasClass(span, "font-normal")).toBe(true);
    });

    it("className で font-weight を上書きできる", () => {
      testContainer.render(<Icon icon="check" className="font-bold" />);

      const span = testContainer.querySelector("span[aria-hidden='true']");

      expect(StyleHelpers.hasClass(span, "font-bold")).toBe(true);
      expect(StyleHelpers.hasClass(span, "font-normal")).toBe(false);
    });
  });

  describe("HTMLAttributes / Props", () => {
    it("id や data 属性、style が反映される", () => {
      testContainer.render(
        <Icon
          icon="star"
          id="star-icon"
          data-testid="icon"
          style={{ color: "blue" }}
          title="スター"
        />
      );

      const span = testContainer.querySelector("span");

      expect(span.getAttribute("id")).toBe("star-icon");
      expect(span.getAttribute("data-testid")).toBe("icon");
      expect((span as HTMLSpanElement).style.color).toBe("blue");
      expect(span.getAttribute("title")).toBe("スター");
    });
  });

  describe("refフォワーディング / Ref Forwarding", () => {
    it("ref が span 要素に転送される", () => {
      const ref = React.createRef<HTMLSpanElement>();
      testContainer.render(<Icon icon="check" ref={ref} data-testid="ref" />);

      const span = testContainer.querySelector("[data-testid='ref']");

      expect(ref.current).toBe(span);
      expect(ref.current!.textContent).toBe("check");
    });
  });

  describe("アクセシビリティ / Accessibility", () => {
    it("aria-hidden=true が設定される", () => {
      testContainer.render(<Icon icon="visibility_off" />);

      const span = testContainer.querySelector("span[aria-hidden='true']");

      expect(span.getAttribute("aria-hidden")).toBe("true");
    });
  });

  describe("エッジケース / Edge Cases", () => {
    it("空文字のiconでもクラッシュしない", () => {
      expect(() => testContainer.render(<Icon icon="" />)).not.toThrow();
    });

    it("負のサイズでもクラッシュしない", () => {
      expect(() =>
        testContainer.render(<Icon icon="home" size={-1} />)
      ).not.toThrow();
    });
  });
});
