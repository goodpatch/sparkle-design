/**
 * @jest-environment jsdom
 */

import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { screen } from "@testing-library/react";
import React from "react";
import { TestContainer } from "@/test/helpers";
import { Modal, ModalContent, ModalTitle, type ModalSize } from "./index";

let testContainer: TestContainer;

describe("Modal", () => {
  // Portal を使う部品は jsdom では開いた状態を再現しにくいので、ブラウザのテストで確かめる

  it.todo("should render modal with trigger");
  it.todo("should open modal when triggered");
  it.todo("should close modal with close button");
  it.todo("should handle overlay clicks for closure");
  it.todo("should support keyboard navigation (Escape key)");
  it.todo("should trap focus within modal when open");
  it.todo("should return focus to trigger when closed");
});

describe("Modal のサイズ", () => {
  beforeEach(() => {
    testContainer = new TestContainer();
    testContainer.setup();
  });

  afterEach(() => {
    testContainer.cleanup();
  });

  it.each<[ModalSize, string]>([
    ["sm", "max-w-xs"],
    ["md", "max-w-[512px]"],
    ["lg", "max-w-[672px]"],
    ["xl", "max-w-[1024px]"],
  ])("size=%s は Figma の幅（%s）になる", (size, expectedClass) => {
    testContainer.render(
      <Modal open>
        <ModalContent size={size}>
          <ModalTitle>タイトル</ModalTitle>
        </ModalContent>
      </Modal>
    );

    const content = screen.getByRole("dialog");

    expect(content).toHaveClass(expectedClass);
  });
});

describe("Modal のモーション", () => {
  beforeEach(() => {
    testContainer = new TestContainer();
    testContainer.setup();
  });

  afterEach(() => {
    testContainer.cleanup();
  });

  it("モーショントークンで開閉し、中身はパネルより遅れて出る", () => {
    testContainer.render(
      <Modal open>
        <ModalContent>
          <ModalTitle>タイトル</ModalTitle>
        </ModalContent>
      </Modal>
    );

    const content = screen.getByRole("dialog");

    [
      "data-[state=open]:animate-motion-pop-in",
      "data-[state=closed]:animate-motion-pop-out",
      "[--motion-pop-from-y:1]",
      "*:animate-motion-content-in",
    ].forEach(cls => expect(content).toHaveClass(cls));

    expect(content.className).not.toMatch(
      /\b(animate-in|animate-out|duration-\d+)\b/
    );
  });
});
