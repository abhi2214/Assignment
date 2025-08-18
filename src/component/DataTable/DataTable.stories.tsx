import type { Meta, StoryObj } from "@storybook/react-webpack5";
import DataTable from "./DataTable";

interface User {
  id: number;
  name: string;
  email: string;
}

const meta: Meta<typeof DataTable<User>> = {
  title: "Components/DataTable",
  component: DataTable<User>,
};
export default meta;

type Story = StoryObj<typeof DataTable<User>>;

const sampleData: User[] = [
  { id: 1, name: "Abhishek", email: "abhi@example.com" },
  { id: 2, name: "Raj", email: "raj@example.com" },
];

const columns: { key: string; title: string; dataIndex: keyof User }[] = [
  { key: "1", title: "Name", dataIndex: "name" },
  { key: "2", title: "Email", dataIndex: "email" },
];

export const Default: Story = {
  args: {
    data: sampleData,
    columns,
    selectable: true,
  },
};
