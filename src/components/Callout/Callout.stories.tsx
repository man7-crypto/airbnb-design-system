import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Callout } from "./Callout";

const FIGMA_URL =
  "https://www.figma.com/design/3GZt1lLFS59ZtnYCFnRIcb/Airbnb-UI-Kit-26083723d?node-id=232-2608&m=dev";

const meta = {
  title: "Components/Callout",
  component: Callout,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
  },
  args: {
    variant: "highlight",
    title: "Rare find",
    description: "This place is usually booked 3 days in advance.",
  },
  argTypes: {
    variant: { control: "select", options: ["highlight", "info", "warning"] },
    title: { control: "text" },
    description: { control: "text" },
  },
} satisfies Meta<typeof Callout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Highlight: Story = {
  args: { variant: "highlight" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-callout")).toBeInTheDocument();
  },
};

export const Info: Story = {
  args: {
    variant: "info",
    title: "AirCover included",
    description: "Every booking includes free protection from Host cancellations.",
  },
};

export const Warning: Story = {
  args: {
    variant: "warning",
    title: "House rules",
    description: "No pets. No smoking. Quiet hours after 10 PM.",
  },
};

/** Every variant side by side, to compare with Figma. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 480 }}>
      <Callout
        variant="highlight"
        title="Rare find"
        description="This place is usually booked 3 days in advance."
      />
      <Callout
        variant="info"
        title="AirCover included"
        description="Every booking includes free protection from Host cancellations."
      />
      <Callout
        variant="warning"
        title="House rules"
        description="No pets. No smoking. Quiet hours after 10 PM."
      />
    </div>
  ),
};
