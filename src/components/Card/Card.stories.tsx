import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Card } from "./Card";

const FIGMA_URL =
  "https://www.figma.com/design/SAMPLEKEY123/?node-id=0-5400";

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "A card displays information and actions on a single topic in a compact and visually appealing format. Supports 5 variants: listing, compact, room, reserve, and summary.",
      },
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["listing", "compact", "room", "reserve", "summary"],
    },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

/* ── Listing ── */

export const Listing: Story = {
  args: {
    variant: "listing",
    location: "Groveland, California",
    subtitle: "Yosemite National Park",
    dates: "Oct 23 – 28",
    pricePerNight: 289,
    rating: 4.91,
    imageCount: 5,
    onWishlistClick: fn(),
  },
  play: async ({ canvasElement, args: rawArgs }) => {
    const args = rawArgs as Record<string, unknown>;
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
    if (args.onWishlistClick) {
      const btn = canvas.getByRole("button", { name: /wishlist/i });
      await userEvent.click(btn);
      expect(args.onWishlistClick).toHaveBeenCalled();
    }
  },
};

export const ListingWithSuperhost: Story = {
  args: {
    variant: "listing",
    location: "Private room in San Francisco",
    subtitle: "Private Room & Balcony-Connected...",
    dates: "Oct 23 – 28",
    pricePerNight: 289,
    originalPrice: 289,
    total: 120,
    rating: 4.91,
    reviewCount: 484,
    isSuperhost: true,
    imageCount: 5,
    onWishlistClick: fn(),
  },
};

/* ── Compact ── */

export const Compact: Story = {
  args: {
    variant: "compact",
    title: "Private room in San Francisco",
    subtitle: "Private Room & Balcony-Connected...",
    dates: "Oct 23 – 28",
    pricePerNight: 289,
    originalPrice: 289,
    total: 120,
    rating: 4.91,
    reviewCount: 484,
    imageCount: 5,
    onWishlistClick: fn(),
    onClose: fn(),
  },
  play: async ({ canvasElement, args: rawArgs }) => {
    const args = rawArgs as Record<string, unknown>;
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
    if (args.onWishlistClick) {
      const btn = canvas.getByRole("button", { name: /wishlist/i });
      await userEvent.click(btn);
      expect(args.onWishlistClick).toHaveBeenCalled();
    }
    if (args.onClose) {
      const btn = canvas.getByRole("button", { name: /close/i });
      await userEvent.click(btn);
      expect(args.onClose).toHaveBeenCalled();
    }
  },
};

/* ── Room ── */

export const Room: Story = {
  args: {
    variant: "room",
    title: "Bedroom 2",
    description: "2 single beds",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
  },
};

export const RoomWithClose: Story = {
  args: {
    variant: "room",
    title: "Bedroom 2",
    description: "2 single beds",
    onClose: fn(),
  },
  play: async ({ canvasElement, args: rawArgs }) => {
    const args = rawArgs as Record<string, unknown>;
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
    if (args.onClose) {
      const btn = canvas.getByRole("button", { name: /close/i });
      await userEvent.click(btn);
      expect(args.onClose).toHaveBeenCalled();
    }
  },
};

/* ── Reserve ── */

export const Reserve: Story = {
  args: {
    variant: "reserve",
    pricePerNight: 440,
    originalPrice: 500,
    rating: 4.99,
    reviewCount: 337,
    checkIn: "2/6/2023",
    checkOut: "2/11/2023",
    guests: "1 guest",
    nightlyTotal: 500,
    nights: 5,
    longStayDiscount: 300,
    cleaningFee: 200,
    serviceFee: 0,
    totalBeforeTaxes: 2400,
    onReserve: fn(),
  },
  play: async ({ canvasElement, args: rawArgs }) => {
    const args = rawArgs as Record<string, unknown>;
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
    if (args.onReserve) {
      const btn = canvas.getByTestId("ds-button");
      await userEvent.click(btn);
      expect(args.onReserve).toHaveBeenCalled();
    }
  },
};

/* ── Summary ── */

export const Summary: Story = {
  args: {
    variant: "summary",
    category: "Entire cabin",
    title: "Glacier Pines Cabin (New Hot Tub Installed!)",
    rating: 4.66,
    reviewCount: 110,
    isSuperhost: true,
    nightlyTotal: 500,
    nights: 5,
    longStayDiscount: 2500,
    cleaningFee: 200,
    serviceFee: 0,
    total: 2400,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("ds-card")).toBeInTheDocument();
  },
};
