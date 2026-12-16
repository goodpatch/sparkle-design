/**
 * @jest-environment jsdom
 */
import React from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { TestContainer } from "../test/helpers";
import { useMergeRefs } from "./useMergeRefs";

let testContainer: TestContainer;

beforeEach(() => {
  testContainer = new TestContainer();
  testContainer.setup();
});

afterEach(() => {
  testContainer.cleanup();
});

describe("useMergeRefs", () => {
  it("複数の RefObject に同じ DOM ノードを書き込む / writes the same node to multiple ref objects", () => {
    const refA = React.createRef<HTMLDivElement>();
    const refB = React.createRef<HTMLDivElement>();
    const TestComp: React.FC = () => {
      const merged = useMergeRefs(refA, refB);
      return <div ref={merged} data-testid="target" />;
    };

    testContainer.render(<TestComp />);

    const node = testContainer.queryByTestId("target");
    expect(refA.current).toBe(node);
    expect(refB.current).toBe(node);
  });

  it("callback ref にも値を渡す / forwards the value to callback refs", () => {
    const callback = vi.fn();
    const refObj = React.createRef<HTMLDivElement>();
    const TestComp: React.FC = () => {
      const merged = useMergeRefs<HTMLDivElement>(callback, refObj);
      return <div ref={merged} data-testid="target" />;
    };

    testContainer.render(<TestComp />);

    const node = testContainer.queryByTestId("target");
    expect(callback).toHaveBeenCalledWith(node);
    expect(refObj.current).toBe(node);
  });

  it("undefined な ref は無視する / ignores undefined refs without throwing", () => {
    const refA = React.createRef<HTMLDivElement>();
    const TestComp: React.FC = () => {
      const merged = useMergeRefs<HTMLDivElement>(refA, undefined);
      return <div ref={merged} data-testid="target" />;
    };

    expect(() => testContainer.render(<TestComp />)).not.toThrow();
    expect(refA.current).toBeInstanceOf(HTMLDivElement);
  });
});
