/**
 * @jest-environment jsdom
 */

import React from "react";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { TestContainer } from "@/test/helpers";
import { Tooltip, TooltipTrigger, TooltipContent } from "./index";

global.ResizeObserver = class {
  observe() {}
  unobserve() {}
  disconnect() {}
};

describe("Tooltip", () => {
  let testContainer: TestContainer;

  beforeEach(() => {
    testContainer = new TestContainer();
    testContainer.setup();
  });

  afterEach(() => {
    testContainer.cleanup();
  });

  it("renders TooltipTrigger and TooltipContent correctly", async () => {
    testContainer.render(
      <Tooltip>
        <TooltipTrigger>Hover me</TooltipTrigger>
        <TooltipContent side="top">Tooltip Content</TooltipContent>
      </Tooltip>
    );

    expect(screen.getByText("Hover me")).toBeInTheDocument();

    const trigger = screen.getByText("Hover me");
    await userEvent.hover(trigger);

    const tooltipContents = await screen.findAllByText("Tooltip Content");
    // 文字は tooltip-text に包まれているので、本体（tooltip-content）までさかのぼる
    const visibleTooltip = tooltipContents
      .map(text => text.closest('[data-slot="tooltip-content"]'))
      .find(content => content?.getAttribute("data-state") === "delayed-open");
    expect(visibleTooltip).toBeInTheDocument();
  });

  it("displays TooltipContent on hover", async () => {
    testContainer.render(
      <Tooltip>
        <TooltipTrigger>Hover me</TooltipTrigger>
        <TooltipContent>Tooltip Content</TooltipContent>
      </Tooltip>
    );

    const trigger = screen.getByText("Hover me");
    await userEvent.hover(trigger);

    const tooltipContents = await screen.findAllByText("Tooltip Content");
    // 文字は tooltip-text に包まれているので、本体（tooltip-content）までさかのぼる
    const visibleTooltip = tooltipContents
      .map(text => text.closest('[data-slot="tooltip-content"]'))
      .find(content => content?.getAttribute("data-state") === "delayed-open");
    expect(visibleTooltip).toBeVisible();
  });

  it("renders with default side when no side is provided", async () => {
    testContainer.render(
      <Tooltip>
        <TooltipTrigger>Hover me</TooltipTrigger>
        <TooltipContent>Tooltip Content</TooltipContent>
      </Tooltip>
    );

    const trigger = screen.getByText("Hover me");
    await userEvent.hover(trigger);

    const tooltipContents = await screen.findAllByText("Tooltip Content");
    // 文字は tooltip-text に包まれているので、本体（tooltip-content）までさかのぼる
    const visibleTooltip = tooltipContents
      .map(text => text.closest('[data-slot="tooltip-content"]'))
      .find(content => content?.getAttribute("data-state") === "delayed-open");
    expect(visibleTooltip).toHaveAttribute("data-side", "top");
  });

  it("applies the correct side to TooltipContent", async () => {
    testContainer.render(
      <Tooltip>
        <TooltipTrigger>Hover me</TooltipTrigger>
        <TooltipContent side="right">Tooltip Content</TooltipContent>
      </Tooltip>
    );

    const trigger = screen.getByText("Hover me");
    await userEvent.hover(trigger);

    const tooltipContents = await screen.findAllByText("Tooltip Content");
    // 文字は tooltip-text に包まれているので、本体（tooltip-content）までさかのぼる
    const visibleTooltip = tooltipContents
      .map(text => text.closest('[data-slot="tooltip-content"]'))
      .find(content => content?.getAttribute("data-state") === "delayed-open");
    expect(visibleTooltip).toHaveAttribute("data-side", "right");
  });

  it("applies Figma tokens to the content and arrow", async () => {
    // Figma: Tooltip 973:684（2026-10-01 取得）
    testContainer.render(
      <Tooltip>
        <TooltipTrigger>Token</TooltipTrigger>
        <TooltipContent side="top">Token Content</TooltipContent>
      </Tooltip>
    );
    await userEvent.hover(screen.getByText("Token"));
    await screen.findAllByText("Token Content");
    const content = document.querySelector(
      '[data-slot="tooltip-content"]'
    ) as HTMLElement;
    expect(content).toBeTruthy();
    ["bg-surface-inverse", "text-text-inverse", "rounded-notice"].forEach(cls =>
      expect(content.className).toContain(cls)
    );
    const arrow = content.querySelector("svg") as SVGElement;
    expect(arrow).toBeTruthy();
    const arrowClass = arrow.getAttribute("class") ?? "";
    ["bg-surface-inverse", "fill-surface-inverse"].forEach(cls =>
      expect(arrowClass).toContain(cls)
    );
  });

  it("animates with the Small motion tokens from the anchor side", async () => {
    testContainer.render(
      <Tooltip>
        <TooltipTrigger>Motion</TooltipTrigger>
        <TooltipContent side="top">Motion Content</TooltipContent>
      </Tooltip>
    );

    await userEvent.hover(screen.getByText("Motion"));
    await screen.findAllByText("Motion Content");
    const content = document.querySelector(
      '[data-slot="tooltip-content"]'
    ) as HTMLElement;

    [
      "animate-motion-pop-in-small",
      "data-[state=closed]:animate-motion-pop-out-small",
      "data-[side=top]:[--motion-pop-from-y:1]",
      "origin-(--radix-tooltip-content-transform-origin)",
    ].forEach(cls => expect(content.className).toContain(cls));
    expect(content.className).not.toMatch(
      /\b(animate-in|animate-out|duration-\d+)\b/
    );

    const text = content.querySelector(
      '[data-slot="tooltip-text"]'
    ) as HTMLElement;
    expect(text).toHaveTextContent("Motion Content");
    expect(text.className).toContain("animate-motion-content-in-tooltip");
  });
});
