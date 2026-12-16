/**
 * @jest-environment jsdom
 */

import React from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  A11yHelpers,
  AsyncHelpers,
  EventHelpers,
  StyleHelpers,
  TestContainer,
} from "@/test/helpers";

import { toast, Toast, Toaster } from "./index";

describe("Toast", () => {
  let testContainer: TestContainer;

  beforeEach(() => {
    testContainer = new TestContainer();
    testContainer.setup();
  });

  afterEach(() => {
    const toasts = document.querySelectorAll("[data-sonner-toast]");
    toasts.forEach(toastElement => {
      const closeButton = toastElement.querySelector("button");
      if (closeButton instanceof HTMLElement) {
        EventHelpers.click(closeButton);
      } else {
        toastElement.remove();
      }
    });
    testContainer.cleanup();
  });

  describe("Basic Rendering", () => {
    it("Toasterコンポーネントがレンダリングされる", () => {
      testContainer.render(<Toaster />);

      const liveRegion = document.querySelector('[aria-live="polite"]');

      expect(liveRegion).not.toBeNull();
    });

    it("Toastコンポーネントが必須プロパティでレンダリングされる", () => {
      testContainer.render(<Toast description="テストメッセージ" />);

      const textContent = testContainer.getContainer().textContent;

      expect(textContent).toContain("テストメッセージ");
    });

    it("titleとdescriptionが両方指定された場合に表示される", () => {
      testContainer.render(
        <Toast title="タイトル" description="詳細な説明文" />
      );

      const textContent = testContainer.getContainer().textContent;

      expect(textContent).toContain("タイトル");
      expect(textContent).toContain("詳細な説明文");
    });

    it("titleが指定されない場合はdescriptionのみ表示される", () => {
      testContainer.render(<Toast description="説明文のみ" />);

      const paragraphs = testContainer.getContainer().querySelectorAll("p");

      expect(paragraphs).toHaveLength(1);
      expect(testContainer.getContainer().textContent).toContain("説明文のみ");
    });
  });

  describe("Styling", () => {
    it("基本スタイルのクラスが適用される", () => {
      testContainer.render(<Toast title="通知" description="内容" />);

      const toastElement = testContainer.getContainer().firstElementChild;

      expect(toastElement).not.toBeNull();
      if (toastElement) {
        expect(StyleHelpers.hasClass(toastElement, "shadow-float")).toBe(true);
        expect(StyleHelpers.hasClass(toastElement, "rounded-notice")).toBe(
          true
        );
        expect(
          StyleHelpers.hasClass(
            toastElement,
            "bg-surface-neutral-middle-enabled"
          )
        ).toBe(true);
        expect(StyleHelpers.hasClass(toastElement, "border")).toBe(true);
        expect(
          StyleHelpers.hasClass(toastElement, "border-border-neutral-middle")
        ).toBe(true);
      }
    });
  });

  describe("Toast Function", () => {
    it("toast関数を呼び出すと識別子が返される", () => {
      testContainer.render(<Toaster />);

      const toastId = toast({
        title: "テストトースト",
        description: "テストの説明",
      });

      expect(typeof toastId === "number" || typeof toastId === "string").toBe(
        true
      );
    });

    it("toast関数でトーストが表示される", async () => {
      testContainer.render(<Toaster />);

      toast({
        title: "表示テスト",
        description: "これはテストです",
      });

      await AsyncHelpers.waitFor(() => {
        const hasTitle = document.body.textContent?.includes("表示テスト");
        const hasDescription =
          document.body.textContent?.includes("これはテストです");
        return Boolean(hasTitle && hasDescription);
      });
    });
  });

  describe("モーション", () => {
    it("トーストはモーショントークンで、画面の上端の外から入る", async () => {
      testContainer.render(<Toaster />);

      toast({ description: "モーションのテスト" });
      await AsyncHelpers.waitFor(() =>
        Boolean(document.querySelector("[data-sonner-toast]"))
      );
      const toastElement = document.querySelector(
        "[data-sonner-toast]"
      ) as HTMLElement;

      [
        "data-[mounted=false]:[--y:translateY(-140%)]!",
        "data-[removed=true]:data-[front=true]:[--y:translateY(-140%)]!",
        "motion-reduce:data-[mounted=false]:[--y:translateY(0)]!",
      ].forEach(cls => expect(toastElement.className).toContain(cls));
      expect(toastElement.className).toContain(
        "transform_var(--motion-move-duration)_var(--motion-move-ease)"
      );
      expect(toastElement.className).toContain(
        "opacity_var(--motion-toast-fade-duration)"
      );
      // sonner が 200ms で要素を外すので、退場は 200ms までに抑える
      expect(toastElement.className).toContain(
        "transform_min(var(--motion-exit-duration),200ms)_var(--motion-exit-ease)"
      );
    });

    it("toastOptions.className を渡しても、モーションのクラスは残る", async () => {
      testContainer.render(<Toaster toastOptions={{ className: "custom" }} />);

      toast({ description: "クラスのテスト" });
      await AsyncHelpers.waitFor(() =>
        Boolean(document.querySelector("[data-sonner-toast]"))
      );
      const toastElement = document.querySelector(
        "[data-sonner-toast]"
      ) as HTMLElement;

      expect(toastElement.className).toContain("custom");
      expect(toastElement.className).toContain(
        "data-[mounted=false]:[--y:translateY(-140%)]!"
      );
    });
  });

  describe("User Interaction", () => {
    it("閉じるボタンをクリックできる", () => {
      testContainer.render(<Toast title="閉じるテスト" description="テスト" />);

      const closeButton = testContainer.queryButton();
      EventHelpers.click(closeButton);

      expect(closeButton).toBeTruthy();
    });

    it("閉じるボタンにcloseアイコンが表示される", () => {
      testContainer.render(
        <Toast title="アイコンテスト" description="テスト" />
      );

      const closeButton = testContainer.queryButton();
      const icon = closeButton.querySelector('[aria-hidden="true"]');

      expect(icon?.textContent).toBe("close");
    });

    it("isCloseTrigger=falseの場合は閉じるボタンが表示されない", () => {
      testContainer.render(
        <Toast
          title="閉じるボタンなし"
          description="テスト"
          isCloseTrigger={false}
        />
      );

      const button = testContainer.getContainer().querySelector("button");

      expect(button).toBeNull();
    });
  });

  describe("Accessibility", () => {
    it("タイトルが適切なセマンティックマークアップで表示される", () => {
      testContainer.render(
        <Toast title="アクセシビリティテスト" description="テスト" />
      );

      const title = Array.from(
        testContainer.getContainer().querySelectorAll("p")
      ).find(p => p.textContent === "アクセシビリティテスト");

      expect(title).not.toBeNull();
    });

    it("Toastコンポーネントにrole=statusが設定される", () => {
      testContainer.render(
        <Toast title="ステータステスト" description="テスト" />
      );

      const toastElement = testContainer.getContainer().firstElementChild!;

      expect(A11yHelpers.hasRole(toastElement, "status")).toBe(true);
    });

    it("閉じるボタンにaria-labelが設定される", () => {
      testContainer.render(<Toast title="閉じるテスト" description="テスト" />);

      const closeButton = testContainer.queryButton();

      expect(A11yHelpers.hasAriaLabel(closeButton, "閉じる")).toBe(true);
    });

    it("閉じるボタンなしの場合はaria-labelも存在しない", () => {
      testContainer.render(
        <Toast title="ボタンなし" description="テスト" isCloseTrigger={false} />
      );

      const button = testContainer.getContainer().querySelector("button");

      expect(button).toBeNull();
    });
  });

  describe("Edge Cases", () => {
    it("空のtitleでもエラーなくレンダリングされる", () => {
      expect(() => {
        testContainer.render(<Toast title="" description="説明のみ" />);
      }).not.toThrow();
    });

    it("非常に長いtitleでもレンダリングされる", () => {
      const longTitle = "あ".repeat(1000);
      testContainer.render(<Toast title={longTitle} description="説明" />);

      const textContent = testContainer.getContainer().textContent;

      expect(textContent).toContain(longTitle);
    });

    it("非常に長いdescriptionでもレンダリングされる", () => {
      const longDescription = "い".repeat(1000);
      testContainer.render(
        <Toast title="タイトル" description={longDescription} />
      );

      const textContent = testContainer.getContainer().textContent;

      expect(textContent).toContain(longDescription);
    });

    it("複数のクラス名が適用できる", () => {
      testContainer.render(
        <Toast
          title="カスタムクラス"
          description="テスト"
          className="custom-class another-class"
        />
      );

      const toastElement = testContainer
        .getContainer()
        .querySelector(".custom-class");

      expect(toastElement).not.toBeNull();
    });

    it("titleなしdescriptionのみでもレンダリングされる", () => {
      testContainer.render(<Toast description="説明のみのトースト" />);

      const paragraphs = testContainer.getContainer().querySelectorAll("p");
      const hasTitle = Array.from(paragraphs).some(
        p =>
          p.className.includes("character-3-bold-pro") && p.textContent !== ""
      );

      expect(testContainer.getContainer().textContent).toContain(
        "説明のみのトースト"
      );
      expect(hasTitle).toBe(false);
    });
  });
});
