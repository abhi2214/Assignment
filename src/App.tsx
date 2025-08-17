import { useState } from "react";
import InputField from "./component/InputField/InputField";
import DataTable from "./component/DataTable/DataTable";

interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}

function App() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [users, setUsers] = useState<User[]>([]);

  const handleChange = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.password) {
      alert("All fields are required!");
      return;
    }
    const newUser: User = {
      id: users.length + 1,
      name: form.name,
      email: form.email,
      password: form.password,
    };
    setUsers((prev) => [...prev, newUser]);
    setForm({ name: "", email: "", password: "" });
  };

  const columns: { key: string; title: string; dataIndex: keyof User }[] = [
    { key: "1", title: "Name", dataIndex: "name" },
    { key: "2", title: "Email", dataIndex: "email" },
    { key: "3", title: "Password", dataIndex: "password" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 flex flex-col items-center justify-center p-6">
      <div className="bg-white/20 backdrop-blur-lg shadow-xl rounded-2xl p-8 w-full max-w-4xl">
        <h1 className="text-3xl font-extrabold text-white mb-8 text-center drop-shadow-md">
          User Form with DataTable
        </h1>

        {/* Input Fields */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <InputField
            label="Name"
            placeholder="Enter your name"
            value={form.name}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              handleChange("name", e.target.value)
            }
            variant="outlined"
          />
          <InputField
            label="Email"
            placeholder="Enter your email"
            value={form.email}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              handleChange("email", e.target.value)
            }
            variant="filled"
          />
          <InputField
            label="Password"
            placeholder="Enter password"
            value={form.password}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              handleChange("password", e.target.value)
            }
            variant="outlined"
            invalid={!form.password && users.length > 0}
            errorMessage="Required field"
          />
        </div>

        <div className="text-center">
          <button
            onClick={handleSubmit}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-xl shadow-lg hover:scale-105 transition-transform duration-300"
          >
            ➕ Add User
          </button>
        </div>
      </div>

      {/* DataTable */}
      <div className="mt-10 w-full max-w-4xl bg-white/90 rounded-2xl shadow-lg p-6">
        <DataTable<User>
          data={users}
          columns={columns}
          selectable
          onRowSelect={(rows: User[]) => console.log("Selected rows:", rows)}
        />
      </div>
    </div>
  );
}

export default App;
