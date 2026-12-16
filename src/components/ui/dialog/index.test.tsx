/**
 * @jest-environment jsdom
 */

import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { screen, fireEvent } from "@testing-library/react";
import React from "react";
import { TestContainer } from "@/test/helpers";
import { Button } from "../button";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogCancel,
  DialogAction,
} from "./index";

/**
 * テストヘルパー関数
 * en: Test helper functions
 */
let testContainer: TestContainer;

function setupDialog(ui?: React.ReactNode) {
  return testContainer.render(
    ui ?? (
      <Dialog>
        <DialogTrigger asChild>
          <Button>open</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>タイトル</DialogTitle>
            <DialogDescription>説明文</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogCancel>キャンセル</DialogCancel>
            <DialogAction>確定</DialogAction>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    )
  );
}

describe("Dialog", () => {
  beforeEach(() => {
    testContainer = new TestContainer();
    testContainer.setup();
  });

  afterEach(() => {
    testContainer.cleanup();
  });

  // Portal を利用するコンポーネントであり jsdom では制限があるため挙動を最小限スモークテスト

  it("opens and closes via trigger & cancel", async () => {
    setupDialog();

    fireEvent.click(screen.getByRole("button", { name: "open" }));
    const title = await screen.findByText("タイトル");

    expect(title).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "キャンセル" }));

    expect(screen.queryByText("タイトル")).toBeNull();
  });

  it("closes with Escape key", async () => {
    setupDialog(
      <Dialog>
        <DialogTrigger asChild>
          <Button>open</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Escタイトル</DialogTitle>
            <DialogDescription>Esc説明</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogCancel>キャンセル</DialogCancel>
            <DialogAction>確定</DialogAction>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );

    fireEvent.click(screen.getByRole("button", { name: "open" }));
    await screen.findByText("Escタイトル");
    fireEvent.keyDown(document, { key: "Escape" });

    expect(screen.queryByText("Escタイトル")).toBeNull();
  });

  it("wires aria-labelledby & aria-describedby", async () => {
    setupDialog(
      <Dialog>
        <DialogTrigger asChild>
          <Button>open</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>AAA</DialogTitle>
            <DialogDescription>BBB</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogCancel>キャンセル</DialogCancel>
            <DialogAction>確定</DialogAction>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );

    fireEvent.click(screen.getByRole("button", { name: "open" }));
    const title = await screen.findByText("AAA");
    const desc = screen.getByText("BBB");

    const content = title.closest("[data-slot=dialog-content]")!;
    expect(content.getAttribute("aria-labelledby")).toBe(title.id);
    expect(content.getAttribute("aria-describedby")).toBe(desc.id);
  });

  it("applies Figma panel tokens to DialogContent", async () => {
    // Figma: Dialog 14857:825（2026-10-01 取得）
    setupDialog();
    fireEvent.click(screen.getByRole("button", { name: "open" }));
    await screen.findByText("タイトル");
    const content = document.querySelector(
      '[data-slot="dialog-content"]'
    ) as HTMLElement;
    [
      "bg-surface-base-0",
      "rounded-modal",
      "border-border-neutral-low",
      "shadow-popout",
    ].forEach(cls => expect(content.className).toContain(cls));
  });

  it("animates DialogContent with the motion tokens", async () => {
    setupDialog();
    fireEvent.click(screen.getByRole("button", { name: "open" }));
    await screen.findByText("タイトル");
    const content = document.querySelector(
      '[data-slot="dialog-content"]'
    ) as HTMLElement;

    [
      "data-[state=open]:animate-motion-pop-in",
      "data-[state=closed]:animate-motion-pop-out",
      "[--motion-pop-from-y:1]",
      "*:animate-motion-content-in",
    ].forEach(cls => expect(content.className).toContain(cls));

    expect(content.className).not.toMatch(
      /\b(animate-in|animate-out|duration-\d+)\b/
    );
  });
});
