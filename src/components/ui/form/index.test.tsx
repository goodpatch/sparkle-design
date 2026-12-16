/**
 * @jest-environment jsdom
 */

import React from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { screen } from "@testing-library/react";
import { useForm } from "react-hook-form";
import {
  TestContainer,
  EventHelpers,
  A11yHelpers,
  StyleHelpers,
} from "../../../test/helpers";
import { Input } from "../input";
import {
  Form,
  FormField,
  FormItem,
  FormHeader,
  FormControl,
  FormHelperMessage,
  FormErrorMessage,
  useFormField,
} from "./index";

let testContainer: TestContainer;

beforeEach(() => {
  testContainer = new TestContainer();
  testContainer.setup();
});

afterEach(() => {
  testContainer.cleanup();
});

/**
 * フォームを使ったテスト用コンポーネント
 * en: Test component with form
 */
function TestFormComponent({
  onSubmit,
  defaultValues = {},
}: {
  onSubmit?: (data: any) => void;
  defaultValues?: any;
}) {
  const form = useForm({
    defaultValues,
  });

  return (
    <Form {...(form as any)}>
      <form onSubmit={form.handleSubmit(onSubmit || (() => {}))}>
        <FormField
          control={form.control}
          name="testField"
          render={({ field }) => (
            <FormItem>
              <FormHeader label="テストフィールド" />
              <FormControl>
                <Input placeholder="プレースホルダー" {...field} />
              </FormControl>
              <FormHelperMessage>これはヘルプメッセージです</FormHelperMessage>
              <FormErrorMessage />
            </FormItem>
          )}
        />
        <button type="submit">送信</button>
      </form>
    </Form>
  );
}

/**
 * 必須フィールド付きフォームのテスト用コンポーネント
 * en: Test component with required field
 */
function RequiredFieldFormComponent() {
  const form = useForm<{ email: string }>({
    defaultValues: { email: "" },
  });

  return (
    <Form {...(form as any)}>
      <form>
        <FormField
          control={form.control}
          name="email"
          rules={{ required: "メールアドレスは必須です" }}
          render={({ field, fieldState }) => (
            <FormItem>
              <FormHeader label="メールアドレス" isRequired />
              <FormControl>
                <Input
                  type="email"
                  placeholder="email@example.com"
                  {...field}
                />
              </FormControl>
              <FormErrorMessage />
            </FormItem>
          )}
        />
      </form>
    </Form>
  );
}

/**
 * ヘルプテキスト付きフォームのテスト用コンポーネント
 * en: Test component with help text
 */
function HelpTextFormComponent() {
  const form = useForm<{ username: string }>({
    defaultValues: { username: "" },
  });

  return (
    <Form {...(form as any)}>
      <form>
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormHeader
                label="ユーザー名"
                helpText="4文字以上で入力してください"
              />
              <FormControl>
                <Input placeholder="username" {...field} />
              </FormControl>
            </FormItem>
          )}
        />
      </form>
    </Form>
  );
}

describe("Form", () => {
  describe("Basic Rendering", () => {
    it("renders a basic form with FormField and FormItem", () => {
      testContainer.render(<TestFormComponent />);

      const form = testContainer.getContainer().querySelector("form");
      const input = testContainer.queryInput();

      expect(form).toBeTruthy();
      expect(input).toBeTruthy();
    });

    it("renders FormItem with correct data-slot attribute", () => {
      testContainer.render(<TestFormComponent />);

      const formItem = testContainer
        .getContainer()
        .querySelector('[data-slot="form-item"]');

      expect(formItem).toBeTruthy();
    });

    it("renders FormControl with correct data-slot attribute", () => {
      testContainer.render(<TestFormComponent />);

      const formControl = testContainer
        .getContainer()
        .querySelector('[data-slot="form-control"]');

      expect(formControl).toBeTruthy();
    });

    it("renders with specified placeholder", () => {
      testContainer.render(<TestFormComponent />);

      const input = testContainer.queryInput();

      expect(input.placeholder).toBe("プレースホルダー");
    });
  });

  describe("FormHeader", () => {
    it("renders label text correctly", () => {
      testContainer.render(<TestFormComponent />);

      const label = testContainer.getContainer().querySelector("label");

      expect(label?.textContent).toContain("テストフィールド");
    });

    it("renders required tag when isRequired is true", () => {
      testContainer.render(<RequiredFieldFormComponent />);

      const requiredTag = screen.getByText("必須");

      expect(requiredTag).toBeInTheDocument();
    });

    it("does not render required tag when isRequired is false", () => {
      testContainer.render(<TestFormComponent />);

      const container = testContainer.getContainer();
      const requiredTag = container.querySelector('[data-slot="tag"]');

      expect(requiredTag).toBeNull();
    });

    it("renders help text icon when helpText is provided", () => {
      testContainer.render(<HelpTextFormComponent />);

      const container = testContainer.getContainer();
      const helpTrigger = container.querySelector(".cursor-help");

      expect(helpTrigger).toBeTruthy();
    });

    it("does not render help text icon when helpText is not provided", () => {
      testContainer.render(<TestFormComponent />);

      const container = testContainer.getContainer();
      const tooltip = container.querySelector('[data-slot="tooltip"]');

      expect(tooltip).toBeNull();
    });
  });

  describe("FormHelperMessage", () => {
    it("renders helper message correctly", () => {
      testContainer.render(<TestFormComponent />);

      const helperMessage = testContainer
        .getContainer()
        .querySelector('[data-slot="form-description"]');

      expect(helperMessage?.textContent).toBe("これはヘルプメッセージです");
    });

    it("applies correct styling classes", () => {
      testContainer.render(<TestFormComponent />);

      const helperMessage = testContainer
        .getContainer()
        .querySelector('[data-slot="form-description"]');

      expect(helperMessage?.className).toContain("text-text-neutral-middle");
      expect(helperMessage?.className).toContain("character-2-regular-pro");
    });

    it("has correct id for aria-describedby association", () => {
      testContainer.render(<TestFormComponent />);

      const helperMessage = testContainer
        .getContainer()
        .querySelector('[data-slot="form-description"]');

      expect(helperMessage?.id).toBeTruthy();
      expect(helperMessage?.id).toMatch(/-form-item-description$/);
    });
  });

  describe("FormErrorMessage", () => {
    it("does not render error message when there is no error", () => {
      testContainer.render(<TestFormComponent />);

      const errorMessage = testContainer
        .getContainer()
        .querySelector('[data-slot="form-message"]');

      expect(errorMessage).toBeNull();
    });

    it("renders error message when validation fails", async () => {
      function ErrorFormComponent() {
        const form = useForm<{ email: string }>({
          defaultValues: { email: "" },
          mode: "onChange",
        });

        return (
          <Form {...(form as any)}>
            <form>
              <FormField
                control={form.control}
                name="email"
                rules={{ required: "メールアドレスは必須です" }}
                render={({ field }) => (
                  <FormItem>
                    <FormHeader label="メールアドレス" />
                    <FormControl>
                      <Input type="email" {...field} />
                    </FormControl>
                    <FormErrorMessage />
                  </FormItem>
                )}
              />
              <button
                type="button"
                onClick={() => form.trigger("email")}
                data-testid="validate-btn"
              >
                検証
              </button>
            </form>
          </Form>
        );
      }

      testContainer.render(<ErrorFormComponent />);

      const validateBtn = testContainer.queryByTestId("validate-btn");
      EventHelpers.click(validateBtn);

      await new Promise(resolve => setTimeout(resolve, 100));
      const errorMessage = testContainer
        .getContainer()
        .querySelector('[data-slot="form-message"]');

      expect(errorMessage?.textContent).toContain("メールアドレスは必須です");
    });

    it("applies error styling classes", async () => {
      function ErrorFormComponent() {
        const form = useForm<{ email: string }>({
          defaultValues: { email: "" },
          mode: "onChange",
        });

        React.useEffect(() => {
          form.trigger("email");
        }, [form]);

        return (
          <Form {...(form as any)}>
            <form>
              <FormField
                control={form.control}
                name="email"
                rules={{ required: "必須です" }}
                render={({ field }) => (
                  <FormItem>
                    <FormHeader label="メール" />
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormErrorMessage />
                  </FormItem>
                )}
              />
            </form>
          </Form>
        );
      }

      testContainer.render(<ErrorFormComponent />);

      await new Promise(resolve => setTimeout(resolve, 100));
      const errorMessage = testContainer
        .getContainer()
        .querySelector('[data-slot="form-message"]');

      if (errorMessage) {
        expect(errorMessage.className).toContain("text-text-negative-enabled");
        expect(errorMessage.className).toContain("character-1-regular-pro");
      }
    });

    it("renders error icon alongside message", async () => {
      function ErrorFormComponent() {
        const form = useForm<{ email: string }>({
          defaultValues: { email: "" },
          mode: "onChange",
        });

        React.useEffect(() => {
          form.trigger("email");
        }, [form]);

        return (
          <Form {...(form as any)}>
            <form>
              <FormField
                control={form.control}
                name="email"
                rules={{ required: "必須です" }}
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormErrorMessage />
                  </FormItem>
                )}
              />
            </form>
          </Form>
        );
      }

      testContainer.render(<ErrorFormComponent />);

      await new Promise(resolve => setTimeout(resolve, 100));
      const errorMessage = testContainer
        .getContainer()
        .querySelector('[data-slot="form-message"]');
      const errorIcon =
        errorMessage?.querySelector('[data-slot="icon"]') ||
        errorMessage?.querySelector('span[aria-hidden="true"]');

      expect(errorIcon).toBeTruthy();
    });
  });

  describe("Form Integration with react-hook-form", () => {
    it("handles form submission correctly", async () => {
      const handleSubmit = vi.fn();
      testContainer.render(
        <TestFormComponent
          onSubmit={handleSubmit}
          defaultValues={{ testField: "test value" }}
        />
      );

      const form = testContainer.getContainer().querySelector("form");
      const submitButton = testContainer.queryButton();

      EventHelpers.click(submitButton);

      await new Promise(resolve => setTimeout(resolve, 100));
      expect(handleSubmit).toHaveBeenCalledTimes(1);
    });

    it("updates field value correctly", () => {
      testContainer.render(<TestFormComponent />);

      const input = testContainer.queryInput();
      EventHelpers.change(input, "新しい値");

      expect(input.value).toBe("新しい値");
    });

    it("renders with default values", () => {
      testContainer.render(
        <TestFormComponent defaultValues={{ testField: "デフォルト値" }} />
      );

      const input = testContainer.queryInput();

      expect(input.value).toBe("デフォルト値");
    });
  });

  describe("Accessibility", () => {
    it("associates label with input via htmlFor and id", () => {
      testContainer.render(<TestFormComponent />);

      const label = testContainer.getContainer().querySelector("label");
      const formControl = testContainer
        .getContainer()
        .querySelector('[data-slot="form-control"]');

      expect(label?.getAttribute("for")).toBeTruthy();
      expect(formControl?.id).toBeTruthy();
      expect(label?.getAttribute("for")).toBe(formControl?.id);
    });

    it("uses aria-describedby to link helper message", () => {
      testContainer.render(<TestFormComponent />);

      const formControl = testContainer
        .getContainer()
        .querySelector('[data-slot="form-control"]');
      const helperMessage = testContainer
        .getContainer()
        .querySelector('[data-slot="form-description"]');

      const ariaDescribedBy = formControl?.getAttribute("aria-describedby");
      expect(ariaDescribedBy).toBeTruthy();
      expect(ariaDescribedBy).toContain(helperMessage?.id || "");
    });

    it("sets aria-invalid when field has error", async () => {
      function ErrorFormComponent() {
        const form = useForm<{ email: string }>({
          defaultValues: { email: "" },
          mode: "onChange",
        });

        React.useEffect(() => {
          form.trigger("email");
        }, [form]);

        return (
          <Form {...(form as any)}>
            <form>
              <FormField
                control={form.control}
                name="email"
                rules={{ required: "必須です" }}
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormErrorMessage />
                  </FormItem>
                )}
              />
            </form>
          </Form>
        );
      }

      testContainer.render(<ErrorFormComponent />);

      await new Promise(resolve => setTimeout(resolve, 100));
      const formControl = testContainer
        .getContainer()
        .querySelector('[data-slot="form-control"]');

      expect(formControl?.getAttribute("aria-invalid")).toBe("true");
    });

    it("includes error message id in aria-describedby when error exists", async () => {
      function ErrorFormComponent() {
        const form = useForm<{ email: string }>({
          defaultValues: { email: "" },
          mode: "onChange",
        });

        React.useEffect(() => {
          form.trigger("email");
        }, [form]);

        return (
          <Form {...(form as any)}>
            <form>
              <FormField
                control={form.control}
                name="email"
                rules={{ required: "必須です" }}
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormHelperMessage>ヘルプ</FormHelperMessage>
                    <FormErrorMessage />
                  </FormItem>
                )}
              />
            </form>
          </Form>
        );
      }

      testContainer.render(<ErrorFormComponent />);

      await new Promise(resolve => setTimeout(resolve, 100));
      const formControl = testContainer
        .getContainer()
        .querySelector('[data-slot="form-control"]');
      const errorMessage = testContainer
        .getContainer()
        .querySelector('[data-slot="form-message"]');

      const ariaDescribedBy = formControl?.getAttribute("aria-describedby");
      expect(ariaDescribedBy).toContain(errorMessage?.id || "");
    });

    it("renders label with data-error attribute when error exists", async () => {
      function ErrorFormComponent() {
        const form = useForm<{ email: string }>({
          defaultValues: { email: "" },
          mode: "onChange",
        });

        React.useEffect(() => {
          form.trigger("email");
        }, [form]);

        return (
          <Form {...(form as any)}>
            <form>
              <FormField
                control={form.control}
                name="email"
                rules={{ required: "必須です" }}
                render={({ field }) => (
                  <FormItem>
                    <FormHeader label="メール" />
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormErrorMessage />
                  </FormItem>
                )}
              />
            </form>
          </Form>
        );
      }

      testContainer.render(<ErrorFormComponent />);

      await new Promise(resolve => setTimeout(resolve, 100));
      const label = testContainer
        .getContainer()
        .querySelector('[data-slot="form-label"]');

      expect(label?.getAttribute("data-error")).toBe("true");
    });
  });

  describe("Edge Cases", () => {
    it("handles empty form submission", async () => {
      const handleSubmit = vi.fn();
      testContainer.render(<TestFormComponent onSubmit={handleSubmit} />);

      const submitButton = testContainer.queryButton();
      EventHelpers.click(submitButton);

      await new Promise(resolve => setTimeout(resolve, 100));
      expect(handleSubmit).toHaveBeenCalled();
    });

    it("handles multiple fields in a single form", () => {
      function MultiFieldForm() {
        const form = useForm<{
          field1: string;
          field2: string;
        }>({
          defaultValues: {
            field1: "",
            field2: "",
          },
        });

        return (
          <Form {...(form as any)}>
            <form>
              <FormField
                control={form.control}
                name="field1"
                render={({ field }) => (
                  <FormItem>
                    <FormHeader label="フィールド1" />
                    <FormControl>
                      <Input placeholder="field1" {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="field2"
                render={({ field }) => (
                  <FormItem>
                    <FormHeader label="フィールド2" />
                    <FormControl>
                      <Input placeholder="field2" {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
            </form>
          </Form>
        );
      }

      testContainer.render(<MultiFieldForm />);

      const inputs = testContainer.getContainer().querySelectorAll("input");

      expect(inputs.length).toBe(2);
      expect(inputs[0].placeholder).toBe("field1");
      expect(inputs[1].placeholder).toBe("field2");
    });

    it("handles custom error message through children prop", async () => {
      function CustomErrorForm() {
        const form = useForm<{ email: string }>({
          defaultValues: { email: "" },
        });

        return (
          <Form {...(form as any)}>
            <form>
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormErrorMessage>
                      カスタムエラーメッセージ
                    </FormErrorMessage>
                  </FormItem>
                )}
              />
            </form>
          </Form>
        );
      }

      testContainer.render(<CustomErrorForm />);

      const errorMessage = testContainer
        .getContainer()
        .querySelector('[data-slot="form-message"]');

      expect(errorMessage?.textContent).toContain("カスタムエラーメッセージ");
    });

    it("properly cleans up when unmounted", () => {
      testContainer.render(<TestFormComponent />);
      const input = testContainer.queryInput();
      expect(input).toBeTruthy();

      testContainer.cleanup();
      testContainer.setup();
      testContainer.render(<div>Empty</div>);

      const container = testContainer.getContainer();
      const form = container.querySelector("form");
      expect(form).toBeNull();
    });
  });

  describe("FormLabel id", () => {
    it("FormLabel に id を付与し、入力要素の名前は従来どおり label[for] で付く", () => {
      testContainer.render(<TestFormComponent />);

      const label = screen.getByText("テストフィールド").closest("label");
      const input = screen.getByRole("textbox", { name: "テストフィールド" });

      expect(label?.id).toBe(`${input.id}-label`);
      expect(label).toHaveAttribute("for", input.id);
    });
  });

  describe("FormLabel styling", () => {
    it("applies custom className to FormHeader", () => {
      function CustomClassForm() {
        const form = useForm<{ test: string }>({
          defaultValues: { test: "" },
        });

        return (
          <Form {...(form as any)}>
            <form>
              <FormField
                control={form.control}
                name="test"
                render={({ field }) => (
                  <FormItem>
                    <FormHeader
                      label="カスタム"
                      className="custom-header-class"
                    />
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
            </form>
          </Form>
        );
      }

      testContainer.render(<CustomClassForm />);

      const header = testContainer
        .getContainer()
        .querySelector(".custom-header-class");

      expect(header).toBeTruthy();
    });

    it("applies grid layout to FormItem", () => {
      testContainer.render(<TestFormComponent />);

      const formItem = testContainer
        .getContainer()
        .querySelector('[data-slot="form-item"]');

      expect(formItem?.className).toContain("grid");
    });

    it("FormItem の列トラックを親の幅に合わせるクラスを付与する", () => {
      testContainer.render(<TestFormComponent />);

      const formItem = testContainer
        .getContainer()
        .querySelector('[data-slot="form-item"]');

      expect(formItem).toHaveClass("grid-cols-[minmax(0,1fr)]");
    });

    it("className で列トラックの指定を上書きできる", () => {
      function OverrideColsForm() {
        const form = useForm<{ test: string }>({
          defaultValues: { test: "" },
        });

        return (
          <Form {...(form as any)}>
            <FormField
              control={form.control}
              name="test"
              render={({ field }) => (
                <FormItem className="grid-cols-2">
                  <FormHeader label="上書き" />
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                </FormItem>
              )}
            />
          </Form>
        );
      }

      testContainer.render(<OverrideColsForm />);

      const formItem = testContainer
        .getContainer()
        .querySelector('[data-slot="form-item"]');

      expect(formItem).toHaveClass("grid-cols-2");
      expect(formItem).not.toHaveClass("grid-cols-[minmax(0,1fr)]");
    });
  });
});
