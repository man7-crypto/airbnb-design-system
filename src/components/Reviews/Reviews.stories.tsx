import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Reviews } from "./Reviews";

const meta = {
  title: "Components/Reviews",
  component: Reviews,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: { variant: "card" },
  argTypes: {
    variant: { control: "inline-radio", options: ["summary", "card"] },
    overallRating: { control: { type: "number", min: 0, max: 5, step: 0.01 } },
    totalReviews: { control: { type: "number", min: 0 } },
    reviewerName: { control: "text" },
    reviewDate: { control: "text" },
    comment: { control: "text" },
  },
} satisfies Meta<typeof Reviews>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Summary: Story = {
  args: {
    variant: "summary",
    overallRating: 4.9,
    totalReviews: 128,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-reviews")).toBeInTheDocument();
  },
};

export const Card: Story = {
  args: {
    variant: "card",
    reviewerName: "Alex",
    reviewDate: "March 2026",
    comment:
      "Absolutely stunning property! The ocean views are breathtaking and the villa is even better than the photos.",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-reviews")).toBeInTheDocument();
  },
};

export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 32, maxWidth: 480 }}>
      <Reviews variant="summary" overallRating={4.9} totalReviews={128} />
      <Reviews
        variant="card"
        reviewerName="Alex"
        reviewDate="March 2026"
        comment="Absolutely stunning property! The ocean views are breathtaking and the villa is even better than the photos."
      />
      <Reviews
        variant="card"
        reviewerName="Maria"
        reviewDate="February 2026"
        comment="Perfect getaway. The pool area is incredible and the beach access is unbeatable."
      />
      <Reviews
        variant="card"
        reviewerName="James"
        reviewDate="January 2026"
        comment="Beautiful villa with everything you need. The kitchen is well-equipped and the bedrooms are very comfortable."
      />
    </div>
  ),
};
