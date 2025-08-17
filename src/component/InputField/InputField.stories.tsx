import type { Meta, StoryObj } from "@storybook/react";
import InputField from "./InputField"; // ✅ fixed path

const meta: Meta<typeof InputField> = {
  title: "Components/InputField",
  component: InputField,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof InputField>;

export const Default: Story = {
  args: {
    label: "Name",
    placeholder: "Enter your name",
    variant: "outlined",
  },
};

export const Filled: Story = {
  args: {
    label: "Email",
    placeholder: "Enter your email",
    variant: "filled",
  },
};

export const Ghost: Story = {
  args: {
    label: "Password",
    placeholder: "Enter your password",
    variant: "ghost",
    invalid: true,
    errorMessage: "This field is required",
  },
};
