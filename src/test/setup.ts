import { expect } from "vitest";
import * as matchers from "@testing-library/jest-dom/matchers";

expect.extend(matchers);

// この setup は node 環境のテスト（CSS の実コンパイル等）でも読まれるため、
// jsdom 固有の polyfill は window があるときだけ適用する
if (typeof window !== "undefined") {
  // jsdom環境でのReact 18対応
  Object.defineProperty(window, "IS_REACT_ACT_ENVIRONMENT", {
    writable: true,
    value: true,
  });

  global.ResizeObserver = class ResizeObserver {
    constructor(callback: ResizeObserverCallback) {
      this.callback = callback;
    }
    callback: ResizeObserverCallback;
    observe() {}
    unobserve() {}
    disconnect() {}
  };

  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => true,
    }),
  });
}
