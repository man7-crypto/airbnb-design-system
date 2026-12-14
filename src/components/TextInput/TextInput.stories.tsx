import type { Meta, StoryObj } from "@storybook/react";
import { expect, within, fn } from "@storybook/test";
import { TextInput } from "./TextInput";

const meta = {
  title: "Components/TextInput",
  component: TextInput,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    label: "Email",
    placeholder: "Enter your email",
    helperText: "We'll never share your email.",
  },
} satisfies Meta<typeof TextInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Email",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-textinput")).toBeInTheDocument();
    await expect(canvas.getByRole("textbox", { name: "Email" })).toBeInTheDocument();
  },
};

export const Focused: Story = {
  args: {
    label: "Card number",
    placeholder: "1234 5678 9012 3456",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText("Card number");
    input.focus();
    await expect(input).toHaveFocus();
  },
};

export const Error: Story = {
  args: {
    label: "Email",
    placeholder: "Enter your email",
    errorMessage: "Please enter a valid email address.",
    value: "invalid-email",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText("Email");
    await expect(input).toHaveAttribute("aria-invalid", "true");
    await expect(
      canvas.getByText("Please enter a valid email address."),
    ).toBeInTheDocument();
  },
};

export const Disabled: Story = {
  args: {
    label: "Card number",
    placeholder: "1234 5678 9012 3456",
    disabled: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText("Card number");
    await expect(input).toBeDisabled();
  },
};

export const WithOnChange: Story = {
  args: {
    label: "Search",
    placeholder: "Type to search...",
    onChange: fn(),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText("Search");
    input.focus();
    await expect(input).toHaveFocus();
  },
};

/** All states side by side for visual comparison. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "grid", gap: 24 }}>
      <TextInput
        label="Default"
        placeholder="Enter text"
        helperText="Helper text"
      />
      <TextInput
        label="Error"
        placeholder="Enter text"
        errorMessage="Something went wrong"
        value="bad input"
      />
      <TextInput
        label="Disabled"
        placeholder="Cannot edit"
        disabled
      />
    </div>
  ),
};
