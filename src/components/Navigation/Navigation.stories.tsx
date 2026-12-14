import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Navigation } from "./Navigation";

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: { description: { component: "Airbnb-style navigation bar with 3 variants: header (full top bar), compact (minimal bar), and expanded (hero search bar)." } },
  },
  args: {
    variant: "header",
    onLogoClick: fn(),
    onSearchClick: fn(),
    onHostClick: fn(),
    onGlobeClick: fn(),
    onProfileClick: fn(),
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["header", "compact", "expanded"] },
    locationText: { control: "text" },
    dateText: { control: "text" },
    guestText: { control: "text" },
    showNotificationDot: { control: "boolean" },
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Header: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-navigation-logo"));
    await expect(args.onLogoClick).toHaveBeenCalledTimes(1);
    await userEvent.click(canvas.getByTestId("ds-navigation-search"));
    await expect(args.onSearchClick).toHaveBeenCalledTimes(1);
    await userEvent.click(canvas.getByTestId("ds-navigation-host"));
    await expect(args.onHostClick).toHaveBeenCalledTimes(1);
    await userEvent.click(canvas.getByTestId("ds-navigation-globe"));
    await expect(args.onGlobeClick).toHaveBeenCalledTimes(1);
    await userEvent.click(canvas.getByTestId("ds-navigation-profile"));
    await expect(args.onProfileClick).toHaveBeenCalledTimes(1);
  },
};

export const Compact: Story = {
  args: { variant: "compact" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-navigation-logo"));
    await expect(args.onLogoClick).toHaveBeenCalledTimes(1);
    await userEvent.click(canvas.getByTestId("ds-navigation-host"));
    await expect(args.onHostClick).toHaveBeenCalledTimes(1);
    await userEvent.click(canvas.getByTestId("ds-navigation-globe"));
    await expect(args.onGlobeClick).toHaveBeenCalledTimes(1);
    await userEvent.click(canvas.getByTestId("ds-navigation-profile"));
    await expect(args.onProfileClick).toHaveBeenCalledTimes(1);
  },
};

export const Expanded: Story = {
  args: { variant: "expanded" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-navigation-search-btn"));
    await expect(args.onSearchClick).toHaveBeenCalledTimes(1);
  },
};

export const ExpandedCustomText: Story = {
  args: {
    variant: "expanded",
    locationText: "Seoul",
    dateText: "Dec 20–25",
    guestText: "2 guests",
  },
};

export const WithNotification: Story = {
  args: { showNotificationDot: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const dot = canvas.getByTestId("ds-navigation-notif");
    expect(dot).toBeTruthy();
  },
};

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
      <Navigation {...args} variant="header" />
      <Navigation {...args} variant="compact" />
      <div style={{ padding: "24px 0" }}>
        <Navigation {...args} variant="expanded" />
      </div>
    </div>
  ),
};
