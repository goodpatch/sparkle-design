/**
 * @jest-environment jsdom
 */
import { describe, it, expect } from "vitest";

// 実行時の cwd に依存しないよう、このファイルからの相対 import で package.json を読む
import pkg from "../../package.json";

/**
 * package.json の `exports` に関する規約テスト
 * en: Contract tests for the `exports` field in package.json
 */
describe("package.json exports", () => {
  const exportsField = (pkg as { exports?: Record<string, unknown> }).exports;

  it("exposes ./package.json so consumers can read the installed version", () => {
    expect(exportsField?.["./package.json"]).toBe("./package.json");
  });

  it("keeps the package root entry point", () => {
    expect(exportsField?.["."]).toBeDefined();
  });
});
